import type { Metadata } from "next";
import Link from "next/link";
import { JournalShell } from "@/app/blog/JournalShell";
import { en } from "@/app/locales/en";
import { preview } from "@/app/blog/content";
import { origin, productPages } from "@/app/_agents/product";
import s from "./product.module.css";

type Page = typeof productPages[number];
export function productMetadata({ title, description, path }: Page): Metadata {
  const url = origin + path;
  const images = [en.metadata.ogImage];
  return {
    title: title + " | Sensay", description,
    alternates: { canonical: url },
    robots: preview ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: { type: "website", siteName: "Sensay", url, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function ProductPage({ page, children }: { page: Page; children: React.ReactNode }) {
  return <JournalShell>
    <main className={s.main} id="content">
      <link rel="alternate" type="text/markdown" href={page.path + ".md"} />
      <header className={s.intro}>
        <div>
          <p className={s.label}>Product facts</p>
          <h1>What is <em>Sensay?</em></h1>
        </div>
        <p>{page.description}</p>
      </header>
      {children}
      <nav className={s.links} aria-label="More about Sensay">
        <Link href="/blog">‹ Guides &amp; Stories</Link>
        <Link href="/download">Download Sensay ›</Link>
      </nav>
    </main>
  </JournalShell>;
}
