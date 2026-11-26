"use client";

// Page-wide motion that works on plain markup:
//  .rv           slides into place when scrolled to (always visible)
//  [data-count]  counts up from 0 to its number when seen
//  [data-grow]   adds .grow (bar chart animation) when seen
//  .card         spotlight follows the pointer
//  .mag          buttons lean toward the pointer
import { usePathname } from "next/navigation";
import { useEffect } from "react";

function countUp(el: HTMLElement, reduce: boolean) {
  const to = parseFloat(el.dataset.count || "0");
  const dec = Number(el.dataset.dec || 0);
  const fmt = (v: number) => v.toLocaleString("en-IE", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  if (reduce) {
    el.textContent = fmt(to);
    return;
  }
  const t0 = performance.now();
  let done = false;
  const tick = (now: number) => {
    if (done) return;
    const k = Math.max(0, Math.min((now - t0) / 1400, 1));
    el.textContent = fmt(to * (1 - Math.pow(1 - k, 3)));
    if (k < 1) requestAnimationFrame(tick);
    else done = true;
  };
  requestAnimationFrame(tick);
  // If frames are paused (background tab), still land on the real number.
  setTimeout(() => {
    done = true;
    el.textContent = fmt(to);
  }, 1600);
}

export default function Effects() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];

    // reveal
    if (!reduce) {
      const vh = innerHeight;
      const rvs = Array.from(document.querySelectorAll<HTMLElement>(".rv"));
      rvs.forEach((el) => {
        if (el.getBoundingClientRect().top > vh) el.classList.add("pre");
      });
      const io = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.remove("pre");
              io.unobserve(e.target);
            }
          }),
        { threshold: 0.12 }
      );
      rvs.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    // count-ups
    const cio = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            countUp(e.target as HTMLElement, reduce);
            cio.unobserve(e.target);
          }
        }),
      { threshold: 0.6 }
    );
    document.querySelectorAll("[data-count]").forEach((el) => cio.observe(el));
    cleanups.push(() => cio.disconnect());

    // bar chart grow
    if (!reduce) {
      const gio = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("grow");
              gio.unobserve(e.target);
            }
          }),
        { threshold: 0.4 }
      );
      document.querySelectorAll("[data-grow]").forEach((el) => gio.observe(el));
      cleanups.push(() => gio.disconnect());
    }

    // spotlight cards
    const onMove = (e: PointerEvent) => {
      const c = (e.target as HTMLElement).closest<HTMLElement>(".card");
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${e.clientX - r.left}px`);
      c.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove);
    cleanups.push(() => document.removeEventListener("pointermove", onMove));

    // magnetic buttons
    if (!reduce && matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll<HTMLElement>(".mag").forEach((b) => {
        const mv = (e: PointerEvent) => {
          const r = b.getBoundingClientRect();
          b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
        };
        const lv = () => (b.style.transform = "");
        b.addEventListener("pointermove", mv);
        b.addEventListener("pointerleave", lv);
        cleanups.push(() => {
          b.removeEventListener("pointermove", mv);
          b.removeEventListener("pointerleave", lv);
        });
      });
    }

    return () => cleanups.forEach((f) => f());
  }, [pathname]);

  return null;
}
