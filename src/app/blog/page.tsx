import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes by Ajayathithan G on data engineering, data quality and using LLMs on real pipelines.",
  alternates: { canonical: "/blog/" },
};

export default function Blog() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <span className="kicker">Blog</span>
          <h1 className="h1" style={{ maxWidth: "18ch" }}>Notes from the pipeline.</h1>
          <p>Data engineering, data quality and what happens when you let an LLM near production data.</p>
        </div>
      </header>
      <main className="sec" style={{ paddingBlock: "3rem 5rem" }}>
        <div className="wrap post-grid">
          {posts.map((p) => (
            <Link className="card post-card rv" href={`/blog/${p.slug}/`} key={p.slug}>
              <span className="meta">{p.dateLabel} · {p.read}</span>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
