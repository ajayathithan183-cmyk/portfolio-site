"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects/", label: "Projects" },
  { href: "/blog/", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const k = max > 0 ? Math.min(scrollY / max, 1) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${k})`;
      setPct(Math.round(k * 100));
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const isOn = (href: string) =>
    href === "/" ? pathname === "/" : !href.startsWith("/#") && pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <nav className="nav" aria-label="Main">
      <div className="wrap">
        <Link className="mark" href="/">
          AJAY<span>.G</span>
        </Link>
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={isOn(l.href) ? "on" : undefined} aria-current={isOn(l.href) ? "page" : undefined}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <span className="loaded" aria-hidden="true">rows loaded {pct}%</span>
      </div>
      <div className="progress" ref={bar} />
    </nav>
  );
}
