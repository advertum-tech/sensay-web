import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import s from "./journal.module.css";

export function BalancedCatalog({ children, search, pageLabel }: {
  children: ReactNode; search?: ReactNode; pageLabel?: string;
}) {
  return <main id="content" className={s.balancedCatalog}>
    <header className={s.balancedIntro}>
      <p className={s.balancedOverline}>THE SENSAY JOURNAL{pageLabel && <span className="tracking-normal uppercase"> · {pageLabel}</span>}</p>
      <h1>Guides <span>&amp; Stories</span></h1>
      <div className={s.balancedDescription}>
        <p>Practical guides to voice typing and stories from the Sensay team.</p>
        {search}
      </div>
    </header>
    <section aria-label="Articles" className={s.balancedStories}>{children}</section>
  </main>;
}

function ReadLink({ children }: { children: ReactNode }) {
  return <span className={s.storyLink}>
    {children} <span className={s.linkChevron} aria-hidden="true">›</span>
  </span>;
}

type Card = { href: string; headline: [string, string]; description: string };

export function WorkshopFeature({ href, headline, description, label }: Card & { label: string }) {
  return <article className={s.balancedFeature}>
    <Link href={href} className={s.balancedFeatureLink} aria-label={headline.join(" ")}>
      <div className={s.balancedPhoto}>
        <Image unoptimized preload src="/blog/gpu-rig.jpg" width={1280} height={960}
          alt="The Sensay GPU rig supported by two office chairs." />
        <span className={s.balancedPhotoNote}>From our workshop,<br />with love (and cables).</span>
      </div>
      <div className={s.balancedFeatureCopy}>
        <p className={s.kicker}><span className={s.dot} /> {label}</p>
        <h2>{headline[0]}<br /><em>{headline[1]}</em></h2>
        <p>{description}</p>
        <ReadLink>Read the story</ReadLink>
      </div>
    </Link>
  </article>;
}

function GuideCard({ card, children }: { card: Card; children: ReactNode }) {
  return <article className={s.balancedCard}>
    <Link href={card.href} aria-label={card.headline.join(" ")}>
      {children}
      <div className={s.balancedCopy}>
        <p className={s.kicker}>Practical guide</p>
        <h2>{card.headline.join(" ")}</h2>
        <p>{card.description}</p>
        <ReadLink>Read the guide</ReadLink>
      </div>
    </Link>
  </article>;
}

type PairProps = {
  bubble: Card & { label: string; quote: ReactNode; caption: string };
  wave: Card & { caption: string };
};

export function GuidePair({ bubble, wave }: PairProps) {
  return <div className={s.balancedGrid}>
    <GuideCard card={bubble}>
      <div className={s.balancedPrompt} aria-hidden="true">
        <span className={s.balancedVisualLabel}>{bubble.label}</span>
        <span className={s.balancedBubble}>“{bubble.quote}”</span>
        <span className={s.balancedPromptFooter}>{bubble.caption}</span>
      </div>
    </GuideCard>
    <GuideCard card={wave}>
      <div className={s.balancedVoice} aria-hidden="true">
        <span className={s.balancedVisualLabel}>LESS KEYBOARD. MORE YOU.</span>
        <div className={s.wave}>
          {[22,40,68,48,88,60,36,72,100,58,32,64,42,20].map((height,i) =>
            <i key={i} style={{height: height + "%"}} />)}
        </div>
        <span className={s.balancedVoiceFooter}>{wave.caption}</span>
      </div>
    </GuideCard>
  </div>;
}
