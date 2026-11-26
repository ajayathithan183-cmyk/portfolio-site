"use client";

// Playable walk-through of the Verify-Before-Apply loop for one case,
// plus the measured result chart (28 vs 4 wrong fixes over 288 runs).
import { useEffect, useRef, useState } from "react";

type StageKey = "trigger" | "diagnose" | "sandbox" | "verify" | "apply" | "human";
type StageState = "" | "on" | "bad" | "skip";
type Line = { t: string; cls?: "dim" | "ok" | "bad" };

const STAGES: { k: Exclude<StageKey, "human">; n: string; title: string; sub: string }[] = [
  { k: "trigger", n: "01", title: "dbt run fails", sub: "A model in the pipeline errors out" },
  { k: "diagnose", n: "02", title: "LLM diagnoses", sub: "Llama 4 Maverick reads the error and proposes a fix" },
  { k: "sandbox", n: "03", title: "Sandbox run", sub: "The fix runs on a copy, never on real tables" },
  { k: "verify", n: "04", title: "Verify", sub: "All five checks must pass" },
  { k: "apply", n: "05", title: "Apply", sub: "Only now does the fix reach the real tables" },
];
const CHECKS = ["dbt tests", "control totals", "history ranges", "2% replay", "schema"];
const EMPTY: Record<StageKey, StageState> = { trigger: "", diagnose: "", sandbox: "", verify: "", apply: "", human: "" };
const START: Line[] = [
  { t: "$ verify-before-apply --watch", cls: "dim" },
  { t: "Waiting for a failed run. Pick a fix above.", cls: "dim" },
];

export default function RepairLoop() {
  const [checksOn, setChecksOn] = useState(true);
  const [busy, setBusy] = useState(false);
  const [stages, setStages] = useState(EMPTY);
  const [chips, setChips] = useState<("" | "ok" | "no")[]>(CHECKS.map(() => ""));
  const [lines, setLines] = useState<Line[]>(START);
  const runId = useRef(0);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);
  useEffect(() => () => void runId.current++, []);

  async function run(correct: boolean) {
    const id = ++runId.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sleep = (ms: number) =>
      new Promise<void>((res, rej) => setTimeout(() => (id === runId.current ? res() : rej(new Error("cancelled"))), reduce ? Math.min(ms, 120) : ms));
    const log = (t: string, cls?: Line["cls"]) => setLines((ls) => [...ls, { t, cls }]);
    const only = (k: StageKey | null, s: StageState = "on") =>
      setStages((cur) => {
        const next = { ...cur };
        (Object.keys(next) as StageKey[]).forEach((x) => { if (next[x] === "on" || next[x] === "bad") next[x] = ""; });
        if (k) next[k] = s;
        return next;
      });

    const on = checksOn;
    setBusy(true);
    setStages(EMPTY);
    setChips(CHECKS.map(() => ""));
    setLines([]);
    try {
      log("$ dbt run", "dim"); await sleep(450);
      only("trigger", "bad"); log("✗ 1 model failed. Repair loop started.", "bad"); await sleep(800);
      const attempts = on && !correct ? 3 : 1;
      for (let a = 1; a <= attempts; a++) {
        only("diagnose"); log(`→ attempt ${a}: LLM reads the error and proposes a fix`); await sleep(850);
        only("sandbox"); log("→ running the fix on a sandbox copy"); await sleep(750);
        if (!on) {
          only(null);
          setStages((s) => ({ ...s, verify: "skip" }));
          log("… checks switched off, skipping verify", "dim"); await sleep(600);
          break;
        }
        only("verify");
        setChips(CHECKS.map(() => ""));
        const failAt = correct ? -1 : (a + 1) % CHECKS.length;
        for (let i = 0; i < CHECKS.length; i++) {
          await sleep(320);
          if (i === failAt) {
            setChips((c) => c.map((v, j) => (j === i ? "no" : v)));
            only("verify", "bad");
            log(`✗ ${CHECKS[i]} failed. Fix rejected.`, "bad");
            break;
          }
          setChips((c) => c.map((v, j) => (j === i ? "ok" : v)));
        }
        await sleep(500);
        if (correct) { log("✓ all five checks passed", "ok"); break; }
      }
      if (on && !correct) {
        only("human", "bad");
        log("⚑ 3 failed attempts. Sent to a person in the Streamlit review screen.", "bad");
        log("Real tables untouched.", "ok");
      } else if (correct) {
        only("apply"); log("✓ fix applied to the real tables", "ok");
      } else {
        only("apply", "bad"); log("✗ wrong fix applied to the real tables", "bad");
        log("This is what checking prevents: 28 wrong fixes without it, 4 with it.", "dim");
      }
    } catch {
      return;
    }
    setBusy(false);
  }

  return (
    <>
      <div className="loop-grid">
        <div className="card rv">
          <ol className="stages">
            {STAGES.map((s) => (
              <li key={s.k} className={`st ${stages[s.k]}`}>
                <span className="n">{s.n}</span>
                <div>
                  <b>{s.title}</b>
                  <small>{s.sub}</small>
                  {s.k === "verify" && (
                    <ul className="chips" aria-label="The five checks">
                      {CHECKS.map((c, i) => (
                        <li key={c} className={chips[i]}>{c}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <div className={`st human ${stages.human}`}>
            <span className="n">↳</span>
            <div>
              <b>Human review</b>
              <small>After 3 failed attempts, a person decides in a Streamlit review screen</small>
            </div>
          </div>
        </div>

        <div className="panel rv">
          <label className="switch" htmlFor="checks">
            <input type="checkbox" id="checks" checked={checksOn} disabled={busy} onChange={(e) => setChecksOn(e.target.checked)} />
            <span className="tr" />
            <span>Verification checks</span>
            <b className={checksOn ? "" : "off"}>{checksOn ? "ON" : "OFF"}</b>
          </label>
          <div className="btns">
            <button className="btn primary mag" type="button" disabled={busy} onClick={() => run(true)}>Run a correct fix</button>
            <button className="btn ghost mag" type="button" disabled={busy} onClick={() => run(false)}>Run a wrong fix</button>
          </div>
          <div className="console" ref={logRef} aria-live="polite">
            {lines.map((l, i) => (
              <div key={i} className={`ln ${l.cls ?? ""}`}>{l.t}</div>
            ))}
            <div className="ln caret" />
          </div>
          <p className="note">This plays out one case so you can see the flow. The numbers below are the measured results.</p>
        </div>
      </div>

      <div className="card result rv" data-grow>
        <div className="result-top">
          <span className="kicker">Wrong fixes applied · 288 runs</span>
          <span className="meta">McNemar&apos;s test, p &lt; 0.0001</span>
        </div>
        <div className="bars">
          <div className={`bar-row ${checksOn ? "fade" : ""}`}>
            <span className="k">Without checks</span>
            <div className="track"><div className="fill bad" style={{ width: `${(28 / 30) * 100}%` }}>28</div></div>
          </div>
          <div className={`bar-row ${checksOn ? "" : "fade"}`}>
            <span className="k">With checks</span>
            <div className="track"><div className="fill good" style={{ width: `${(4 / 30) * 100}%` }}>4</div></div>
          </div>
        </div>
        <div className="axis" aria-hidden="true">
          <span />
          <div>{[0, 5, 10, 15, 20, 25, 30].map((n) => <span key={n}>{n}</span>)}</div>
        </div>
        <dl className="stats">
          <div><dt>Injected faults</dt><dd>32</dd></div>
          <div><dt>Runs</dt><dd>288</dd></div>
          <div><dt>Total API cost</dt><dd>US$0.29</dd></div>
          <div><dt>Smaller model (Qwen2.5-Coder 7B)</dt><dd>0 wrong fixes, 4 of 23 solved</dd></div>
        </dl>
      </div>
    </>
  );
}
