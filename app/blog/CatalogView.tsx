import Link from "next/link";
import { GuidePair, WorkshopFeature } from "./BalancedCatalog";
import { CatalogPagination } from "./CatalogPagination";
import { CoverArt } from "./CoverArt";
import { SearchableCatalog } from "./SearchableCatalog";
import type { Catalog } from "./catalog";
import { CatalogSchema } from "./seo";
import type { Story } from "./stories";
import s from "./journal.module.css";
import c from "./catalog.module.css";

function ReadingList({ stories }: { stories: Story[] }) {
  if (!stories.length) return null;
  return <div className={c.list}>
    {stories.map(({ id, href, headline, cover, topic, minutes }) => (
      <article key={id}>
        <Link href={href} className={c.row} aria-label={headline.join(" ")}>
          <div className={c.art}><CoverArt id={id} data={cover} /></div>
          <div>
            <p className={s.kicker}>{topic}</p>
            <h2>{headline[0]} <em>{headline[1]}</em></h2>
            <p className={c.time}>{minutes} min read</p>
          </div>
          <span className={s.linkChevron} aria-hidden="true">›</span>
        </Link>
      </article>
    ))}
  </div>;
}

function FrontPage({ feature, pair, rest }: Catalog) {
  const { email, draft } = pair ?? {};
  return <>
    {feature && <WorkshopFeature href={feature.href} headline={feature.headline}
      label={feature.topic + " · Engineering"}
      description="Our dashboard showed a median request time of 250 ms. What does that tell you about the wait for text?" />}
    {email && draft && <GuidePair
      bubble={{
        href: email.href, headline: email.headline,
        description: "Start with the reply you want and work back to the detail your reader needs.",
        label: "AN EMAIL IN THREE BREATHS", quote: <>Could you check<br />it by noon?</>,
        caption: "One clear request.",
      }}
      wave={{
        href: draft.href, headline: draft.headline,
        description: "Turn a blank page into three questions. Answer them out loud.",
        caption: "Ask. Speak. Edit.",
      }}
    />}
    <ReadingList stories={rest} />
  </>;
}

export function CatalogView({ catalog }: { catalog: Catalog }) {
  const { page, pages, ordered } = catalog;
  return <>
    {ordered.length > 0 && <link rel="alternate" type="text/markdown" href="/blog/index.md" />}
    <CatalogSchema catalog={catalog} />
    <SearchableCatalog pageLabel={page > 1 ? `Page ${page} of ${pages}` : undefined}>
      {!ordered.length ? <p>New guides and stories are on their way.</p>
        : page === 1 ? <FrontPage {...catalog} /> : <ReadingList stories={ordered} />}
      <CatalogPagination page={page} pages={pages} />
    </SearchableCatalog>
  </>;
}
