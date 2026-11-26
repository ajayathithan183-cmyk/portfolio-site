"use client";

import { useRef, useState } from "react";

export default function CopyRow({ label, value }: { label: string; value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [note, setNote] = useState("");

  function copy() {
    const select = () => {
      const r = document.createRange();
      r.selectNodeContents(ref.current!);
      const s = getSelection()!;
      s.removeAllRanges();
      s.addRange(r);
      setNote("Selected, press Cmd+C");
    };
    try {
      navigator.clipboard.writeText(value).then(() => {
        setNote("Copied");
        setTimeout(() => setNote(""), 2000);
      }, select);
    } catch {
      select();
    }
  }

  return (
    <div className="crow rv">
      <span className="lbl">{label}</span>
      <span className="val" ref={ref}>{value}</span>
      <button className="btn ghost" type="button" onClick={copy}>Copy</button>
      <span className="copied" aria-live="polite">{note}</span>
    </div>
  );
}
