"use client";

// Text that resolves from random glyphs into its real value on load.
import { useEffect, useRef } from "react";

export default function Decode({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const glyphs = "01ABCDEF#%$@<>/\\=+*";
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const k = Math.max(0, Math.min((now - t0) / 1100, 1));
      let out = "";
      for (let i = 0; i < text.length; i++) {
        const c = text[i];
        out += c === " " || c === "·" || i / text.length < k ? c : glyphs[(Math.random() * glyphs.length) | 0];
      }
      el.textContent = out;
      if (k < 1) raf = requestAnimationFrame(tick);
      else el.textContent = text;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text]);

  return (
    <p ref={ref} className={className}>
      {text}
    </p>
  );
}
