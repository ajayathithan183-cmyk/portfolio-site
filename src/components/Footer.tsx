import Link from "next/link";
import { profile } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <span>
          {profile.name} · {profile.location}
        </span>
        <nav aria-label="Footer">
          <Link href="/">Home</Link>
          <Link href="/projects/">Projects</Link>
          <Link href="/blog/">Blog</Link>
          <a href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </nav>
      </div>
    </footer>
  );
}
