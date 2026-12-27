import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { origin } from "@/app/_agents/product";
import { preview } from "@/app/blog/content";
import { JournalShell } from "@/app/blog/JournalShell";
import { CONSENT_REQUIRED } from "@/app/consent/consent";
import product from "../(product)/product.module.css";
import s from "./legal.module.css";

export const company = {
  name: "Advertum Tech OÜ",
  code: "16351919",
  address: "Narva mnt 5, 10117 Tallinn, Estonia",
  email: "hello@advertum.com",
} as const;

export const legalPages = [
  { path: "/privacy", title: "Privacy at Sensay" },
  { path: "/privacy-policy", title: "Privacy Policy" },
  { path: "/terms-of-service", title: "Terms of Service" },
  { path: "/cookie-policy", title: "Cookie Policy" },
  { path: "/data-controls", title: "Data Controls" },
  { path: "/subprocessors", title: "Subprocessors" },
] as const;

// Change the date with every change of the texts.
export const lastUpdated = "27 December 2026";

export type LegalPath = (typeof legalPages)[number]["path"];

const pageAt = (path: LegalPath) => legalPages.find(page => page.path === path)!;

export function legalMetadata(path: LegalPath, description: string): Metadata {
  return {
    title: `${pageAt(path).title} | Sensay`,
    description,
    alternates: { canonical: origin + path },
    robots: preview ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export function Email() {
  return <a href={`mailto:${company.email}`}>{company.email}</a>;
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return <div className={s.table} tabIndex={0} role="region" aria-label={head.join(", ")}>
    <table>
      <thead><tr>{head.map(cell => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
      <tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody>
    </table>
  </div>;
}

export type LegalSection = { id: string; title: string; body: ReactNode };

export function LegalPage({ path, intro, sections }: { path: LegalPath; intro: ReactNode; sections: LegalSection[] }) {
  // sensayapp.ru is built from the same code and has no such pages.
  if (!CONSENT_REQUIRED) notFound();
  return <JournalShell>
    <main className={product.main} id="content">
      <header className={product.intro}>
        <div>
          <p className={product.label}>Last updated {lastUpdated}</p>
          <h1>{pageAt(path).title}</h1>
        </div>
        <p>{intro}</p>
      </header>
      <div className={s.layout}>
        <nav className={s.toc} aria-label="On this page">
          <ol>{sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ol>
        </nav>
        <div>
          {sections.map(section => <section key={section.id} id={section.id} className={s.section}>
            <h2>{section.title}</h2>
            {section.body}
          </section>)}
          <section className={s.section} aria-label="Other legal pages">
            <ul>{legalPages.filter(page => page.path !== path).map(page =>
              <li key={page.path}><Link href={page.path}>{page.title}</Link></li>)}</ul>
          </section>
        </div>
      </div>
    </main>
  </JournalShell>;
}
