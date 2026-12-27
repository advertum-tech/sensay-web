import Image from "next/image";
import Link from "next/link";
import DownloadButton from "./DownloadButton";
import type { Article } from "./content";
import styles from "./blog.module.css";

export function LegacyArticle({ article, articles }: { article: Article; articles: Article[] }) {
  const { slug } = article;
  const related = articles.filter(a => a.slug !== slug).slice(0,3);
  const long = article.sections.reduce((n,s)=>n+s.paragraphs.join(" ").split(/\s+/).length,0) > 700;
  return <main id="content" className={styles.article}>
    <Link className={styles.back} href="/blog">‹ All stories</Link>
    <article><header className={styles.articleHeading}><h1>{article.title}</h1><p>{article.description}</p></header>
      {long && <nav className={styles.toc} aria-label="On this page"><strong>On this page</strong>{article.sections.map(s=><a key={s.id} href={`#${s.id}`}>{s.title}</a>)}</nav>}
      {article.image && <figure className={styles.figure}><Image unoptimized src={article.image.src} alt={article.image.alt} width="1280" height="960" /><figcaption>{article.image.caption}</figcaption></figure>}
      <div className={styles.prose}>{article.sections.map(section => <section id={section.id} key={section.id}><h2>{section.title}</h2>{section.paragraphs.map((p,i)=><p key={i}>{p}</p>)}</section>)}</div>
    </article>
    <aside className={styles.cta}><p className={styles.eyebrow}>Put your voice to work</p><h2>Your next draft starts<br />with a thought.</h2><p>Try Sensay for macOS, Windows, or Linux. Free for a limited time.</p><DownloadButton location="article_picker" /></aside>
    {!!related.length && <aside className={styles.related}><h2>Keep reading</h2>{related.map(a=><Link key={a.slug} href={`/blog/${a.slug}`}>{a.title} <span aria-hidden="true">›</span></Link>)}</aside>}
  </main>;
}
