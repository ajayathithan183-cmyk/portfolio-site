"use client";

// 1,000 squares, one per migrated table. When scrolled into view (or
// clicked) they flip from Teradata amber to Snowflake blue in random order.
import { useEffect, useRef, useState } from "react";

const N = 1000;

export default function MigrationGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("1,000 / 1,000 tables on Snowflake");
  const raf = useRef(0);

  function migrate() {
    const box = ref.current;
    if (!box || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(raf.current);
    const cells = box.children;
    for (let i = 0; i < N; i++) cells[i].classList.add("t");
    const order = Array.from({ length: N }, (_, i) => i);
    for (let k = N - 1; k > 0; k--) {
      const r = (Math.random() * (k + 1)) | 0;
      [order[k], order[r]] = [order[r], order[k]];
    }
    let done = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const target = Math.min(N, Math.round(N * Math.max(0, Math.min((now - t0) / 2600, 1))));
      while (done < target) cells[order[done++]].classList.remove("t");
      setLabel(done < N ? `${done.toLocaleString("en-IE")} / 1,000 tables on Snowflake` : "1,000+ tables on Snowflake. Click the grid to run it again.");
      if (done < N) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        if (es[0].isIntersecting) {
          migrate();
          io.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    if (ref.current) io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div className="card rv">
      <div className="mig-top">
        <span className="td">■ Teradata</span>
        <span className="sf">■ Snowflake</span>
      </div>
      <div
        className="cells"
        ref={ref}
        role="button"
        tabIndex={0}
        aria-label="Grid of 1,000 squares, one per migrated table. Press to replay the migration."
        onClick={migrate}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), migrate())}
      >
        {Array.from({ length: N }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <div className="mig-count" aria-live="polite">{label}</div>
    </div>
  );
}
