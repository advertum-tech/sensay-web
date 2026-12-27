import Link from "next/link";
import { CONSENT_TTL_DAYS } from "@/app/consent/consent";
import CookieSettingsButton from "@/app/consent/CookieSettingsButton";
import { company, Email, legalMetadata, LegalPage, Table, type LegalSection } from "../legal";

export const metadata = legalMetadata("/cookie-policy", "The cookies and browser storage the Sensay website uses, and how to change your choice.");

const sections: LegalSection[] = [
  { id: "what", title: "What this covers", body: <p>Cookies are small files a website keeps in your browser. This website also uses browser storage, which works in a similar way. This policy covers both on sensay.app. The Sensay apps do not use cookies.</p> },
  { id: "choice", title: "Your choice", body: <>
    <p>Analytics cookies are off unless you accept them. If you reject them, or do not answer, PostHog and Google Analytics do not run.</p>
    <p>We keep your choice for {CONSENT_TTL_DAYS} days and then ask again. You can change it at any time. When you withdraw consent, analytics stops and the website deletes the analytics cookies and storage it set.</p>
    <p><CookieSettingsButton className="cursor-pointer underline underline-offset-4 hover:text-[#a52e19]">Open cookie settings</CookieSettingsButton></p>
  </> },
  { id: "necessary", title: "Necessary storage", body: <>
    <p>This entry remembers your choice, so it does not need consent.</p>
    <Table head={["Name", "Type", "Purpose", "Kept for"]} rows={[
      [<code key="n">sensay_consent</code>, "Local storage", "Your answer to the cookie question, its version and date", `${CONSENT_TTL_DAYS} days`],
    ]} />
  </> },
  { id: "analytics", title: "Analytics, only with your consent", body: <>
    <p>In the names below, a part in angle brackets stands for an ID.</p>
    <Table head={["Name", "Provider", "Type and purpose", "Kept for"]} rows={[
      [<code key="n">_ga</code>, "Google Analytics", "Cookie. Tells visitors apart", "Up to 2 years"],
      [<code key="n">_ga_&lt;id&gt;</code>, "Google Analytics", "Cookie. Keeps the state of a visit", "Up to 2 years"],
      [<code key="n">ph_&lt;id&gt;_posthog</code>, "PostHog", "Cookie and local storage. Tells visitors and visits apart", "Cookie: 1 year. Local storage: until deleted"],
      [<><code>ph_&lt;id&gt;_window_id</code>, <code>ph_&lt;id&gt;_primary_window_exists</code></>, "PostHog", "Session storage. Tells browser tabs apart", "Until you close the tab"],
    ]} />
    <p>We use no advertising cookies. Google signals and ad personalisation are switched off on this website. Google explains how it uses this data at <a href="https://business.safety.google/privacy/" rel="noopener noreferrer" target="_blank">business.safety.google/privacy</a>.</p>
  </> },
  { id: "browser", title: "Browser settings", body: <p>You can also delete or block cookies in your browser. If you delete the stored choice, the website asks you again.</p> },
  { id: "contact", title: "Contact and changes", body: <>
    <p>This website is run by {company.name}. Write to <Email /> with questions. The <Link href="/privacy-policy">Privacy Policy</Link> covers the rest of our data processing.</p>
    <p>If we add a new purpose or analytics provider, we will ask for your choice again.</p>
  </> },
];

export default function CookiePolicy() {
  return <LegalPage path="/cookie-policy" sections={sections}
    intro="What this website keeps in your browser, and how to change your choice." />;
}
