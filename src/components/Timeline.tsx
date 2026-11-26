"use client";

// Vertical timeline whose line fills in as you scroll past it.
import { useEffect, useRef } from "react";

export type Entry = { when: string; title: string; text: string };

export default function Timeline({ items }: { items: Entry[] }) {
  const box = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => {
      const r = box.current!.getBoundingClientRect();
      const t = (innerHeight * 0.75 - r.top) / r.height;
      fill.current!.style.transform = `scaleY(${Math.max(0, Math.min(1, t))})`;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="tl" ref={box}>
      <div className="tl-fill" ref={fill} />
      {items.map((e) => (
        <div className="job rv" key={e.when + e.title}>
          <div className="when">{e.when}</div>
          <div>
            <h3>{e.title}</h3>
            <p>{e.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
