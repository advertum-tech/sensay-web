import LandingHeader from "@/app/landing/components/LandingHeader";
import LandingFooter from "@/app/landing/components/LandingFooter";
import { showBlogLink } from "./stories";
import s from "./journal.module.css";

export function JournalShell({ children }: { children: React.ReactNode }) {
  return <div lang="en" className={`${s.shell} ${s.siteShell}`} data-typography="C" data-layout="catalog">
    {showBlogLink && <link rel="describedby" type="text/plain" href="/llms.txt" />}
    <a className={s.skip} href="#content">Skip to content</a>
    <LandingHeader page="journal" />
    {children}
    <LandingFooter />
  </div>;
}
