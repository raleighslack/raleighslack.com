import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { hasResume } from "@/lib/content";
import { siteUrl } from "@/lib/site";
import "./globals.css";

// TeX Gyre Heros, a free Helvetica clone, trimmed to Latin text and common symbols.
const heros = localFont({
  src: [
    { path: "../fonts/heros-regular.woff2", weight: "400" },
    { path: "../fonts/heros-bold.woff2", weight: "700" },
  ],
  variable: "--font-heros",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Raleigh Slack | Computer Engineering Student @ OSU",
    template: "%s | Raleigh Slack",
  },
  description:
    "Raleigh Slack is a computer engineering student at The Ohio State University who designs circuit boards and writes firmware. See projects and a blog.",
  // "./" means each page names its own address as the main one.
  alternates: { canonical: "./" },
  // Link previews on LinkedIn, in messages and so on. Titles come from each page.
  openGraph: {
    type: "website",
    siteName: "Raleigh Slack",
    url: "./",
    images: {
      url: "https://res.cloudinary.com/dpzlzuysq/image/upload/c_fill,w_1200,h_630,q_auto,f_jpg/v1798237531/aeoexmfpnjdtbskmlesu.jpg",
      width: 1200,
      height: 630,
      alt: "RaraTC, a circuit board designed by Raleigh Slack",
    },
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#121212" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={heros.variable}>
      <body className="mx-auto max-w-[47rem] px-5 pb-10 font-sans">
        <a
          href="#main"
          className="absolute -left-[999px] z-10 bg-surface px-4 py-2 focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <header className="flex flex-wrap items-baseline justify-between pt-5 sm:pt-7">
          <Link
            href="/"
            className="text-[2rem] leading-tight font-bold tracking-[-0.025em] no-underline"
          >
            Raleigh Slack
          </Link>
          <nav aria-label="Main" className="-mx-2.5 flex *:p-2.5">
            <Link href="/#projects">Projects</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/about">About</Link>
            {hasResume() && <a href="/resume.pdf">Résumé</a>}
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="flex flex-wrap gap-x-6 border-t border-line pt-3 *:py-2">
          <a href="https://github.com/raleighslack">GitHub</a>
          <a href="https://www.linkedin.com/in/raleighslack/">LinkedIn</a>
          <a href="mailto:raleighslack@gmail.com">Email</a>
        </footer>
      </body>
    </html>
  );
}
