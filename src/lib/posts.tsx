import type { ReactNode } from "react";

export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string; // ISO
  dateLabel: string;
  read: string;
  tags: string[];
  body: ReactNode;
};

export const posts: Post[] = [
  {
    slug: "letting-an-llm-fix-a-data-pipeline",
    title: "What 288 runs taught me about letting an LLM fix a data pipeline",
    summary:
      "An LLM can propose a fix for a broken dbt model in seconds. My MSc practicum tested what happens when you let those fixes through, with and without checks.",
    date: "2026-11-26",
    dateLabel: "November 2026",
    read: "6 min read",
    tags: ["LLM", "dbt", "Data quality", "MSc research"],
    body: (
      <>
        <p>
          At Amdocs a big part of my job was finding out why a data pipeline broke and fixing it before the business
          noticed. So when LLMs got good enough to read a dbt error and suggest a fix, my first question was a practical
          one: would I trust that fix on a production table?
        </p>
        <p>
          IBM&apos;s SIGMOD 2026 paper by Vijaykeerthy et al. uses Llama 4 Maverick to find the root cause of ETL
          failures and recommend a fix. It stops at recommending. Applying the fix automatically is listed as future
          work. My MSc practicum at the National College of Ireland picks up from there.
        </p>

        <h2>The setup</h2>
        <p>
          I built an 18-model dbt pipeline on DuckDB over two public datasets: NYC Yellow Taxi trips for January to
          March 2025 (11.2M rows) and Dublinbikes for January to March 2022 (475K rows). Then I broke it on purpose: 32
          injected faults of 8 types, 4 of each, all in month 3. Of those, 23 should be repaired, 3 should go to a
          person, and 6 need no change at all.
        </p>
        <p>The rule I tested is simple. A fix only reaches the real tables after it passes five checks in a sandbox:</p>
        <ul>
          <li>the pipeline&apos;s own dbt tests</li>
          <li>monthly control totals</li>
          <li>history ranges, so values stay inside what earlier months looked like</li>
          <li>a 2% replay sample</li>
          <li>a schema check</li>
        </ul>
        <p>
          If a fix fails, the LLM gets another try, up to three. After that the case goes to a person through a Streamlit
          review screen.
        </p>

        <h2>The results</h2>
        <p>
          Over 288 runs with Llama 4 Maverick, checking cut the number of wrong fixes that reached the real tables from
          28 to 4. McNemar&apos;s test gives p &lt; 0.0001. The whole experiment cost US$0.29 in API calls.
        </p>
        <div className="tbl">
          <table>
            <thead>
              <tr><th>Set-up</th><th>Wrong fixes applied</th><th>Runs ending with correct data</th></tr>
            </thead>
            <tbody>
              <tr><td>Apply the LLM&apos;s fix straight away</td><td>28</td><td>52.2%</td></tr>
              <tr><td>Verify before apply</td><td>4</td><td>58.0%</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          I also tried a much smaller model, Qwen2.5-Coder 7B. With checks it applied no wrong fixes at all (15 without
          them). But it only solved 4 of the 23 faults that could be repaired. A safe model that rarely fixes anything
          isn&apos;t much use, so model choice still matters.
        </p>

        <h2>Where it breaks</h2>
        <p>
          The checks catch fixes that change the shape or the totals of the data. They miss wrong values that keep the
          totals looking normal: tips set to zero, or payment labels swapped with each other. Totals and row counts
          don&apos;t move, so nothing fires.
        </p>
        <p>
          To see how far the method generalises, I ran it on 69 new scenarios it had never seen (621 runs). Checking
          still cut wrong fixes from 78 to 23, but runs ending with correct data fell to 23.3%, far below the 58% on the
          original set. So I added distribution checks. In a re-check of the fixes that were applied, they blocked 15 of
          the 23 wrong fixes that got through with checks, 72 of the 78 that got through without, and none of the 41
          correct ones.
        </p>
        <blockquote>
          On 178 deliberately generated wrong fixes, dbt tests alone caught 7%. The first set of checks caught 54%. With
          distribution checks it was 97%.
        </blockquote>

        <h2>What I&apos;d tell a data team</h2>
        <p>
          Your dbt tests are not a safety net for automated fixes. They were written to catch the failures you expected,
          and an LLM&apos;s wrong fix is usually a failure you didn&apos;t expect. If you want an agent to repair
          pipelines, give it a sandbox and a set of business checks it can&apos;t skip, and keep a person in the loop for
          the cases it can&apos;t settle.
        </p>
      </>
    ),
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
