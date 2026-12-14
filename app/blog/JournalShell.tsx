import Image from "next/image";
import Link from "next/link";
import DownloadButton from "./DownloadButton";
import { showBlogLink } from "./stories";
import s from "./journal.module.css";

function StoriesLink({ className }: { className?: string }) {
  return <Link className={className} href="/blog">
    Guides &amp; Stories <span className={s.linkChevron} aria-hidden="true">›</span>
  </Link>;
}

export function JournalShell({ children }: { children: React.ReactNode }) {
  return <div lang="en" className={s.shell} data-typography="C" data-layout="catalog">
    {showBlogLink && <link rel="describedby" type="text/plain" href="/llms.txt" />}
    <a className={s.skip} href="#content">Skip to content</a>
    <header className={s.header}>
      <Link href="/" className={s.logo} aria-label="Sensay home"><Image unoptimized src="/icon.svg" width={36} height={36} alt="" /><span>Sensay</span></Link>
      <StoriesLink className={s.headerLink} />
      <DownloadButton withDownloadPage={showBlogLink} />
    </header>
    {children}
    <footer className={s.footer}>
      <div className={s.footerBottom}>
        <Link href="/">Sensay — voice dictation AI</Link>
        <nav aria-label="Explore Sensay" className={s.footerNav}>
          <StoriesLink />
          {showBlogLink && <>
            <Link href="/facts">Product facts</Link>
            <Link href="/download">Downloads</Link>
          </>}
        </nav>
        <span>Developed by Advertum</span>
      </div>
    </footer>
  </div>;
}
