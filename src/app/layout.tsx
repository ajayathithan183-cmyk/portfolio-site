import type { Metadata, Viewport } from "next";
import { Unbounded, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Effects from "@/components/Effects";
import { SITE_URL, profile } from "@/lib/site";

const display = Unbounded({ variable: "--font-display", subsets: ["latin"], weight: ["500", "700"] });
const body = IBM_Plex_Sans({ variable: "--font-body", subsets: ["latin"], weight: ["400", "500", "600"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profile.name} · Data Engineer in Dublin`,
    template: `%s · ${profile.name}`,
  },
  description: profile.description,
  keywords: ["data engineer", "Snowflake", "dbt", "ETL", "data quality", "LLM", "Dublin", "Ireland", "Teradata migration"],
  authors: [{ name: profile.name, url: SITE_URL }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: profile.name,
    title: `${profile.name} · Data Engineer in Dublin`,
    description: profile.description,
    locale: "en_IE",
  },
  twitter: {
    card: "summary",
    title: `${profile.name} · Data Engineer in Dublin`,
    description: profile.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0F17",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IE" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <div id="main">{children}</div>
        <Footer />
        <Effects />
      </body>
    </html>
  );
}
