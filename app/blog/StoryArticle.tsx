import Image from "next/image";
import Link from "next/link";
import { FiChevronUp, FiDownload } from "react-icons/fi";
import DownloadButton from "./DownloadButton";
import { CopyText } from "./CopyText";
import { Figure } from "./_figures/Figure";
import { CoverArt } from "./CoverArt";
import { CopyLink } from "./CopyLink";
import type { Story } from "./stories";
import s from "./journal.module.css";
import g from "./guide.module.css";
import p from "./stories.module.css";

type Props = {
  story: Story;
  list: Story[];
  root?: string;
  children?: React.ReactNode;
};

export function StoryArticle({ story, list, root = "/blog", children }: Props) {
  const { id, edition, chapters, headline, cover, cta } = story;
  const related = story.related
    .map(key => list.find(item => item.id === key && key !== id))
    .filter(item => item !== undefined);
  const balanced = edition === "balanced";
  return (
    <main id="content" className={`${s.article} ${g.guide} ${p.reader} ${balanced ? s.balancedArticle : ""}`}
      data-edition={edition} data-id={id} data-cover-type={cover.type}>
      <div className={`${g.toolbar} ${p.toolbar}`}>
        <Link href={root}>‹ {children ? "Stories" : "All stories"}</Link>
        {children}
      </div>
      <article>
        <div className={g.cover}>
          <header className={g.heading}>
            <div>
              <p className={s.kicker}><span className={s.dot} /> {story.topic}</p>
              <h1>{headline[0]} <em>{headline[1]}</em></h1>
            </div>
            <div className={g.summary}>
              <p id="answer" className={s.dek}>{story.summary}</p>
              <div className={s.byline}>
                <span>Sensay team</span>
                {story.publishedAt && <time dateTime={story.publishedAt}>
                  {new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(story.publishedAt))}
                </time>}
                <span>{story.minutes} min read</span>
              </div>
            </div>
          </header>
          {story.openingFigure && <Figure data={story.openingFigure} number={1} edition={edition} cover />}
        </div>
        <div className={g.reading}>
          <nav className={g.contents} aria-label="Contents">
            <div className={g.label}>In this article</div>
            {chapters.map(({ label }, i) => <a key={label} href={`#part-${i+1}`}><span>0{i+1}</span> {label}</a>)}
          </nav>
          <div className={s.prose}>
            <p className={s.lead}>{story.lead}</p>
            {chapters.map(({ label, title, body }, i) => (
              <section key={label} id={`part-${i+1}`}>
                <span className={s.chapter}>0{i+1} / {label}</span>
                <h2>{title}</h2>
                {body.map((block, j) => {
                  if (typeof block === "string") return <p key={j}>{block}</p>;
                  if ("quote" in block) return <blockquote key={j} className={p.quote}>{block.quote}</blockquote>;
                  if ("figure" in block) return <Figure key={j} data={block.figure} edition={edition}
                    number={story.types.indexOf(block.figure.type) + 1} />;
                  if ("image" in block) return (
                    <figure className={p.source} key={j}>
                      <a href={block.image} target="_blank" rel="noopener noreferrer">
                        <Image unoptimized width={1280} height={604} src={block.image} alt={block.alt} />
                      </a>
                      <figcaption>{block.caption}</figcaption>
                    </figure>
                  );
                  if ("intro" in block) {
                    const target = "storyId" in block ? list.find(item => item.id === block.storyId) : undefined;
                    const phrase = "link" in block ? <a href={block.link}>{block.label}</a>
                      : target ? <Link href={target.href}>{block.label}</Link> : block.label;
                    return <p className={p.reference} key={j}>{block.intro} {phrase}{block.outro ?? "."}</p>;
                  }
                  return (
                    <div className={g.template} key={j}>
                      <div className={g.templateTop}>
                        <span className={g.label}>{block.label}</span>
                        <CopyText value={block.template} />
                      </div>
                      <blockquote>{block.template}</blockquote>
                    </div>
                  );
                })}
              </section>
            ))}
            {story.dataset && <aside id="measurements" className={p.dataset}>
              <h2>{story.dataset.title}</h2>
              <p>{story.dataset.scope}</p>
              <a href={`/blog/${story.slug}/measurements.csv`} download>Download the readings (CSV)</a>
            </aside>}
            <div className={p.actions} id="end">
              <CopyLink key={id} />
              <a href="#content">Back to top <FiChevronUp aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </article>
      <aside className={p.closing} aria-label="Try Sensay">
        <div>
          <h2>{cta[0]} <em>{cta[1]}</em></h2>
          <p>{cta[2]}</p>
        </div>
        <div className={p.install}>
          <DownloadButton withDownloadPage location="article_picker"><FiDownload aria-hidden="true" /> Download Sensay</DownloadButton>
          <span>macOS · Windows · Linux</span>
        </div>
      </aside>
      <nav className={p.related} aria-label="Related reading">
        <div>
          {related.length > 0 && <h2 className={s.kicker}>Keep reading</h2>}
          <Link href={root}>All stories <span aria-hidden="true">›</span></Link>
        </div>
        {related.length > 0 && <ul>
          {related.map(item => (
            <li key={item.id}>
              <Link href={item.href}>
                <div className={p.art}><CoverArt id={item.id} data={item.cover} /></div>
                <div>{item.headline[0]} <em>{item.headline[1]}</em></div>
              </Link>
            </li>
          ))}
        </ul>}
      </nav>
    </main>
  );
}
