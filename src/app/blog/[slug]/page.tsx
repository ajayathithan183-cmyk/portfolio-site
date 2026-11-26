import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/lib/posts";
import { SITE_URL, profile } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      url: `${SITE_URL}/blog/${post.slug}/`,
      publishedTime: post.date,
      authors: [profile.name],
      tags: post.tags,
    },
  };
}

export default async function PostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    author: { "@type": "Person", name: profile.name, url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}/`,
    keywords: post.tags.join(", "),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <header className="page-head">
        <div className="wrap" style={{ maxWidth: 760 }}>
          <Link className="back" href="/blog/">← All posts</Link>
          <h1 className="h1" style={{ fontSize: "clamp(1.7rem, 4vw, 2.8rem)", maxWidth: "none" }}>{post.title}</h1>
          <span className="meta">{profile.name} · {post.dateLabel} · {post.read}</span>
          <ul className="tags">{post.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </header>
      <main className="wrap">
        <article className="article prose">{post.body}</article>
      </main>
    </>
  );
}
