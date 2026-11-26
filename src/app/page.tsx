import Link from "next/link";
import HeroStream from "@/components/HeroStream";
import Decode from "@/components/Decode";
import RepairLoop from "@/components/RepairLoop";
import MigrationGrid from "@/components/MigrationGrid";
import SkillsConsole from "@/components/SkillsConsole";
import Timeline, { type Entry } from "@/components/Timeline";
import CopyRow from "@/components/CopyRow";
import { SITE_URL, certs, profile } from "@/lib/site";
import { posts } from "@/lib/posts";

const path: Entry[] = [
  { when: "2026 to 2027", title: "MSc in Data Analytics, National College of Ireland", text: "Final year. Modules include data mining and machine learning, deep learning and generative AI, statistics, and data governance." },
  { when: "Oct 2026 to now", title: "Catering Assistant (part-time), Sodexo, Phonix Lounge, Dublin Airport", text: "Customer-facing role: manage the buffet and food service, look after customers and work the bar, alongside full-time MSc study." },
  { when: "Apr to Sept 2026", title: "Kitchen Porter (part-time), KSG, Phonix Lounge, Dublin Airport", text: "Kitchen porter in a busy airport lounge, alongside full-time study." },
  { when: "Mar 2026", title: "Event Steward, Tekken Security", text: "Stewarded the St Patrick's Day parade in Cork." },
  { when: "Jul 2022 to Nov 2025", title: "Data Warehouse / Snowflake Developer, Amdocs (client: AT&T)", text: "Migration, ETL and ELT pipelines, tuning and reporting across several projects at once. Owned estimation, design, build, testing and delivery for assigned work." },
  { when: "Jul 2021", title: "Intern, ACE Software Solutions", text: "Helped move a SaaS client management system from Classic VB to Python while keeping purchase, licence and support records accurate." },
  { when: "2018 to 2022", title: "B.Tech (Hons) Computer Science Engineering, SRM Institute of Science & Technology", text: "CGPA 8.43/10 (2.1 equivalent)." },
];

const wins = [
  ["Cross-database comparison tool", "Checks that source and target data match, replacing manual reconciliation during development and testing."],
  ["Automation", "About 80% of recurring reports and 90% of data pipelines automated, with file splitting, AzCopy transfers and alerting."],
  ["Root cause, found in time", "Traced a critical pipeline failure and deployed the fix before it reached the business. AT&T sent formal appreciation."],
  ["Data issues in big tables", "Found and fixed problems in large Snowflake tables loaded through Oracle GoldenGate, Informatica and Kafka."],
  ["Dashboards for the business", "Gathered requirements from AT&T stakeholders and built reports on telecom usage and FirstNet user data used for planning."],
  ["Mentoring", "Coached junior colleagues on SQL, Snowflake and ETL, and ran onboarding sessions for new graduate hires."],
];

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.short,
  jobTitle: profile.role,
  url: SITE_URL,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  sameAs: [profile.linkedin],
  address: { "@type": "PostalAddress", addressLocality: "Dublin", addressCountry: "IE" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "National College of Ireland" },
    { "@type": "CollegeOrUniversity", name: "SRM Institute of Science and Technology" },
  ],
  knowsAbout: ["Snowflake", "dbt", "SQL", "Python", "ETL", "Data quality", "Large language models"],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />

      <header className="hero" id="top">
        <HeroStream />
        <div className="hero-shade" />
        <div className="wrap hero-in">
          <Decode className="eyebrow" text="AJAYATHITHAN G · DATA ENGINEER · DUBLIN" />
          <h1 className="h1">
            I move data to the cloud and make sure <span className="hl">the numbers still add up.</span>
          </h1>
          <p className="lede">
            Three years at Amdocs on AT&amp;T&apos;s data warehouse, including a 1,000+ table move from Teradata to
            Snowflake. Now in the final year of an MSc in Data Analytics at the National College of Ireland, testing when
            an LLM&apos;s fix to a broken pipeline is safe to apply.
          </p>
          <div className="cta">
            <a className="btn primary mag" href="#loop">Run my research loop</a>
            <Link className="btn ghost mag" href="/projects/">See projects</Link>
          </div>
          <dl className="hero-stats">
            <div><dt><span data-count="1000">1,000</span>+</dt><dd>tables migrated to Snowflake</dd></div>
            <div><dt><span data-count="11.2" data-dec="1">11.2</span>M</dt><dd>rows in my test pipeline</dd></div>
            <div><dt><span data-count="28">28</span> → <span data-count="4">4</span></dt><dd>wrong fixes applied, before and after checks</dd></div>
            <div><dt>US$<span data-count="0.29" data-dec="2">0.29</span></dt><dd>total LLM API cost</dd></div>
          </dl>
          <p className="hint">Move your cursor over the stream →</p>
        </div>
        <div className="legend">
          <span><i className="dot ice" />fix passes the checks</span>
          <span><i className="dot amber" />wrong fix, stopped at the gate</span>
        </div>
      </header>

      <main>
        <section className="sec" id="loop">
          <div className="wrap">
            <div className="sec-head rv">
              <span className="kicker">MSc research practicum · 2026</span>
              <h2 className="h2">Verify-Before-Apply</h2>
              <p>
                An LLM can read a failed pipeline run and suggest a fix in seconds. The hard part is knowing which fixes
                are right. I built an 18-model dbt pipeline on DuckDB over NYC Yellow Taxi (11.2M rows) and Dublinbikes
                (475K rows) data, injected 32 faults, and had Llama 4 Maverick diagnose each one. No fix touches the real
                tables until it passes five checks in a sandbox. Try it below.
              </p>
            </div>
            <RepairLoop />
            <p className="after rv">
              The smaller model never applied a wrong fix, but it solved only 4 of the 23 faults that could be repaired.
              The work builds on IBM&apos;s SIGMOD 2026 research on root-cause analysis for ETL failures.{" "}
              <Link className="more" href="/blog/letting-an-llm-fix-a-data-pipeline/">Read the full write-up →</Link>
            </p>
          </div>
        </section>

        <section className="sec" id="amdocs">
          <div className="wrap">
            <div className="sec-head rv">
              <span className="kicker">Amdocs · client AT&amp;T · Jul 2022 to Nov 2025</span>
              <h2 className="h2">Teradata to Snowflake, one table at a time</h2>
              <p>
                As a Data Warehouse / Snowflake Developer I worked on moving more than 1,000 tables and billions of
                records to Snowflake: schema conversion, data validation and performance tuning. After the move I
                stabilised the migrated loads and reworked old processes to run well on cloud infrastructure.
              </p>
            </div>
            <div className="mig">
              <MigrationGrid />
              <dl className="figures rv">
                <div><dt><span data-count="1000">1,000</span>+</dt><dd>tables migrated</dd></div>
                <div><dt><span data-count="60">60</span>%</dt><dd>shorter runtime on tuned ETL jobs and queries (up to)</dd></div>
                <div><dt>~<span data-count="30">30</span>%</dt><dd>less Snowflake credit use</dd></div>
                <div><dt><span data-count="50">50</span>+ h</dt><dd>of manual work saved each week</dd></div>
              </dl>
            </div>
            <ul className="wins">
              {wins.map(([t, d]) => (
                <li className="rv" key={t}><b>{t}</b>{d}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sec" id="path">
          <div className="wrap">
            <div className="sec-head rv">
              <span className="kicker">Path</span>
              <h2 className="h2">Where I&apos;ve worked and studied</h2>
            </div>
            <Timeline items={path} />
          </div>
        </section>

        <section className="sec" id="skills">
          <div className="wrap">
            <div className="sec-head rv">
              <span className="kicker">Skills</span>
              <h2 className="h2">Query my skills</h2>
              <p>Pick a domain and the console runs the query.</p>
            </div>
            <SkillsConsole />
            <div className="creds">
              {certs.map((c) => (
                <div className="card cred rv" key={c.name}>
                  <span className="when">{c.when}</span>
                  <b>{c.name}</b>
                  <small>{c.note}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="writing">
          <div className="wrap">
            <div className="sec-head rv">
              <span className="kicker">Blog</span>
              <h2 className="h2">Latest writing</h2>
            </div>
            <div className="post-grid">
              {posts.map((p) => (
                <Link className="card post-card rv" href={`/blog/${p.slug}/`} key={p.slug}>
                  <span className="meta">{p.dateLabel} · {p.read}</span>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="contact">
          <div className="wrap contact">
            <span className="kicker rv">Contact</span>
            <p className="big rv">Let&apos;s talk about your data.</p>
            <p className="rv" style={{ color: "var(--soft)", maxWidth: "60ch" }}>
              Hiring for data engineering or analytics engineering in Ireland? I can work full-time from January 2027 on
              Stamp 1G, with no sponsorship needed.
            </p>
            <div className="rows-c">
              <CopyRow label="Email" value={profile.email} />
              <CopyRow label="Phone" value={profile.phone} />
              <div className="crow rv">
                <span className="lbl">LinkedIn</span>
                <a className="val" href={profile.linkedin} target="_blank" rel="noopener">{profile.linkedinLabel}</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
