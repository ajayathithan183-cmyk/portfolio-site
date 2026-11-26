import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Data engineering projects by Ajayathithan G: an LLM repair loop for dbt pipelines, a 1,000+ table Teradata-to-Snowflake migration, a cross-database comparison tool and pipeline automation at Amdocs.",
  alternates: { canonical: "/projects/" },
};

type Project = {
  name: string;
  when: string;
  where: string;
  bigN: string;
  bigL: string;
  intro: string;
  how: string;
  result: string;
  stack: string[];
  link?: { href: string; label: string };
};

const projects: Project[] = [
  {
    name: "Verify-Before-Apply: LLM-assisted self-healing ETL",
    when: "2026",
    where: "MSc research practicum · National College of Ireland",
    bigN: "28 → 4",
    bigL: "wrong fixes applied over 288 runs, without and with checks",
    intro:
      "An LLM (Llama 4 Maverick via API) diagnoses failures in an 18-model dbt pipeline and proposes fixes. Each fix runs in a sandbox and is applied only if it passes dbt tests, monthly control totals, history ranges, a 2% replay sample and a schema check. After 3 failed attempts the case goes to a person through a Streamlit review screen.",
    how: "Built on DuckDB over NYC Yellow Taxi (11.2M rows) and Dublinbikes (475K rows) data, with 32 injected faults of 8 types. Compared verify-before-apply against applying the LLM's fix straight away, and repeated it with a smaller model (Qwen2.5-Coder 7B).",
    result:
      "Checking cut wrong fixes applied from 28 to 4 (McNemar's test, p < 0.0001) for US$0.29 in API cost. The smaller model applied no wrong fixes but solved only 4 of 23 repairable faults. Builds on IBM's SIGMOD 2026 research on root-cause analysis for ETL failures.",
    stack: ["Python", "dbt", "DuckDB", "Llama 4 Maverick", "Qwen2.5-Coder", "Streamlit", "McNemar's test"],
    link: { href: "/blog/letting-an-llm-fix-a-data-pipeline/", label: "Read the write-up →" },
  },
  {
    name: "Teradata to Snowflake migration for AT&T",
    when: "2022 to 2025",
    where: "Amdocs · Data Warehouse / Snowflake Developer",
    bigN: "1,000+",
    bigL: "tables and billions of records moved to Snowflake",
    intro:
      "Migration of AT&T's enterprise data warehouse workloads from Teradata to Snowflake, covering schema conversion, data validation and performance tuning.",
    how: "Led the migration of critical workloads and kept DBA, Grid, Deployment and business teams informed of impact and risk. After cut-over, stabilised the migrated tables and loads and reworked processes to run efficiently on cloud infrastructure.",
    result: "Tuned long-running ETL jobs and SQL queries, cutting runtime by up to 60% and Snowflake credit use by about 30%.",
    stack: ["Snowflake", "Teradata", "SQL", "Stored procedures", "Performance tuning"],
  },
  {
    name: "Cross-database comparison tool",
    when: "2022 to 2025",
    where: "Amdocs",
    bigN: "src ⇄ tgt",
    bigL: "automatic source-to-target reconciliation",
    intro: "A tool that checks data consistency between source and target databases automatically.",
    how: "Used during development and testing of migrated and new pipelines, so data mismatches showed up before release instead of being found by hand.",
    result: "Replaced manual reconciliation during development and testing.",
    stack: ["SQL", "Snowflake", "Teradata", "Shell scripting"],
  },
  {
    name: "Ingestion and monitoring automation",
    when: "2022 to 2025",
    where: "Amdocs",
    bigN: "50+ h",
    bigL: "of manual work saved each week",
    intro:
      "Improved legacy shell-script wrappers and automated ingestion and monitoring, including file splitting, AzCopy-based transfers and alerting.",
    how: "Wrote Snowflake SQL scripts and stored procedures for extraction and transformation, with outputs sent through SFTP, Data Router, Connect:Direct and cloud storage. Built ETL processes to onboard new source systems and scheduled them in IBM TWS.",
    result: "Automated about 80% of recurring reports and 90% of data pipelines.",
    stack: ["Shell scripting", "AzCopy", "Microsoft Azure", "IBM TWS", "Snowflake", "SFTP"],
  },
  {
    name: "This website",
    when: "2026",
    where: "Personal project",
    bigN: "3",
    bigL: "interactive demos built from real work",
    intro:
      "A static Next.js site with a canvas data stream, a playable repair loop, a 1,000-table migration grid and a SQL skills console.",
    how: "Built with Claude Code, Next.js, TypeScript and Tailwind CSS, exported as plain HTML and hosted on Netlify. Every figure on the site comes from my CV or my practicum results.",
    result: "A portfolio that shows the work instead of listing it.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Canvas", "Netlify"],
  },
];

export default function Projects() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <span className="kicker">Projects</span>
          <h1 className="h1" style={{ maxWidth: "18ch" }}>Pipelines, migrations and a repair loop.</h1>
          <p>What I built, how it works and what changed because of it.</p>
        </div>
      </header>
      <main className="sec" style={{ paddingBlock: "3rem 5rem" }}>
        <div className="wrap">
          {projects.map((p) => (
            <article className="card proj rv" key={p.name}>
              <div className="side">
                <span className="meta">{p.when}</span>
                <span className="big-n">{p.bigN}</span>
                <span className="big-l">{p.bigL}</span>
              </div>
              <div className="body">
                <div>
                  <h2>{p.name}</h2>
                  <span className="meta">{p.where}</span>
                </div>
                <p>{p.intro}</p>
                <dl>
                  <div><dt>How</dt><dd>{p.how}</dd></div>
                  <div><dt>Result</dt><dd>{p.result}</dd></div>
                </dl>
                <ul className="tags">
                  {p.stack.map((s) => <li key={s}>{s}</li>)}
                </ul>
                {p.link && <Link className="more" href={p.link.href}>{p.link.label}</Link>}
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
