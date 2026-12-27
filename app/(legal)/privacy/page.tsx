import Link from "next/link";
import { CONSENT_TTL_DAYS } from "@/app/consent/consent";
import CookieSettingsButton from "@/app/consent/CookieSettingsButton";
import { company, Email, legalMetadata, LegalPage, type LegalSection } from "../legal";

export const metadata = legalMetadata("/privacy", "What happens to your voice and text when you use Sensay, in plain words.");

const sections: LegalSection[] = [
  { id: "path", title: "The path of one dictation", body: <>
    <h3>1. You speak</h3>
    <p>Sensay records while you dictate and saves the recording on your computer.</p>
    <h3>2. The recording goes to our server</h3>
    <p>It travels over an encrypted connection, together with the App ID of your computer.</p>
    <h3>3. A speech model turns it into text</h3>
    <p>We do not store the recording or the text of an ordinary dictation, and we never use them to train speech models. Our database stores a record of the request: App ID, IP address, time, length, word count and technical data.</p>
    <h3>4. The text comes back</h3>
    <p>Sensay puts it where your cursor is and keeps it in History on your computer.</p>
  </> },
  { id: "keep", title: "What is kept", body: <ul>
    <li>On your computer: texts until you delete them, and recordings. On macOS and Linux, recordings of finished dictations are due for deletion after 7 days.</li>
    <li>On our server: request records, and reports of mistakes that you choose to send. A report includes the recording and the text.</li>
    <li>Request records, with the IP address and App ID, have a storage period of 30 days. The same period applies to mistake reports. Automatic deletion is still being built. Until it works, data can stay longer, and we delete yours when you ask.</li>
  </ul> },
  { id: "choose", title: "What you can choose", body: <ul>
    <li>Delete any entry in History, with its recording.</li>
    <li>On macOS and Linux, use your own speech server. Dictations then do not go to ours.</li>
    <li>Ask us for a copy of your data, or to delete it. See <Link href="/data-controls">Data Controls</Link>.</li>
  </ul> },
  { id: "website", title: "This website", body: <>
    <p>If you accept analytics cookies, two services, PostHog (EU cloud) and Google Analytics, show us how people use this website: which pages they open, what they click and which download they choose. If you reject, or do not answer, neither runs.</p>
    <p>Google Analytics sets two cookies, <code>_ga</code> and <code>_ga_&lt;id&gt;</code>, each kept for up to 2 years. The <Link href="/cookie-policy">Cookie Policy</Link> has the full list. Your choice is kept for {CONSENT_TTL_DAYS} days, and you can change it at any time in <CookieSettingsButton className="cursor-pointer underline underline-offset-4 hover:text-[#a52e19]" />.</p>
  </> },
  { id: "who", title: "Who we are", body: <>
    <p>Sensay is made by {company.name}, registry code {company.code}, {company.address}. Write to <Email />.</p>
    <p>This page is a summary. The <Link href="/privacy-policy">Privacy Policy</Link> has the details.</p>
  </> },
];

export default function Privacy() {
  return <LegalPage path="/privacy" sections={sections}
    intro="What happens to your voice and text when you use Sensay, in plain words." />;
}
