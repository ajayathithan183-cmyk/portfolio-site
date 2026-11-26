"use client";

// A fake SQL console: pick a domain, it types the query and returns rows.
import { useEffect, useRef, useState } from "react";
import { skills } from "@/lib/site";

const domains = Object.keys(skills);

function Highlighted({ q }: { q: string }) {
  const parts = q.split(/('[^']*'?|\bSELECT\b|\bFROM\b|\bWHERE\b|\bORDER BY\b)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("'") ? <span key={i} className="str">{p}</span>
        : /^(SELECT|FROM|WHERE|ORDER BY)$/.test(p) ? <span key={i} className="kw">{p}</span>
        : <span key={i}>{p}</span>
      )}
    </>
  );
}

export default function SkillsConsole() {
  const [domain, setDomain] = useState(domains[0]);
  const [typed, setTyped] = useState<number | null>(null);
  const [animRows, setAnimRows] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const query = `SELECT skill FROM ajay.skills WHERE domain = '${domain}' ORDER BY relevance;`;

  function pick(d: string) {
    clearInterval(timer.current);
    setDomain(d);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(null);
      return;
    }
    const full = `SELECT skill FROM ajay.skills WHERE domain = '${d}' ORDER BY relevance;`;
    let n = 0;
    setAnimRows(true);
    setTyped(0);
    timer.current = setInterval(() => {
      n += 2;
      if (n >= full.length) {
        clearInterval(timer.current);
        setTyped(null);
      } else setTyped(n);
    }, 22);
  }
  useEffect(() => () => clearInterval(timer.current), []);

  const rows = skills[domain];
  const typing = typed !== null;

  return (
    <div className="term rv">
      <div className="term-bar"><i /><i /><i /><span>ajay@dublin: ~/skills.sql</span></div>
      <div className="tabs" role="tablist" aria-label="Skill domains">
        {domains.map((d) => (
          <button key={d} type="button" role="tab" className="tab" aria-selected={d === domain} onClick={() => pick(d)}>
            {d}
          </button>
        ))}
      </div>
      <div className="term-body" role="tabpanel">
        <div className="q">
          <Highlighted q={typing ? query.slice(0, typed) : query} />
          {typing && <span className="caret" />}
        </div>
        {!typing && (
          <>
            <table className="res">
              <thead><tr><th>#</th><th>skill</th></tr></thead>
              <tbody>
                {rows.map((s, i) => (
                  <tr key={domain + s} className={animRows ? "in" : undefined} style={animRows ? { animationDelay: `${i * 70}ms` } : undefined}>
                    <td>{i + 1}</td><td>{s}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="rows">({rows.length} rows)</div>
          </>
        )}
      </div>
    </div>
  );
}
