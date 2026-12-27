import Link from "next/link";
import CookieSettingsButton from "@/app/consent/CookieSettingsButton";
import { Email, legalMetadata, LegalPage, Table, type LegalSection } from "../legal";

export const metadata = legalMetadata("/data-controls", "Where Sensay keeps your data and how to delete it.");

const sections: LegalSection[] = [
  { id: "where", title: "Where your data is", body: <Table head={["Data", "Where", "How to delete it"]} rows={[
    ["Texts and recordings in History", "Your computer", "Delete the entry in History"],
    ["App logs, which can contain dictated text", "Your computer", "Linux: the system journal removes them by its own rules. macOS: the system log does the same"],
    ["Ordinary dictations", "Pass through our server, which does not store the recording or the text", "Nothing to delete"],
    ["Request records: App ID, IP address, time, word count and technical data", "Our server", "Ask us by email"],
    ["Mistake reports: recording and text", "Our server", "Ask us by email"],
    ["App events", "PostHog", "Ask us by email"],
    ["Website analytics", "Your browser, PostHog and Google Analytics", "Withdraw consent in Cookie settings; ask us about data already collected"],
  ]} /> },
  { id: "history", title: "Delete dictations on your computer", body: <>
    <p>Open History and delete an entry. Its recording is deleted with it.</p>
    <p>On macOS and Linux, recordings of finished dictations are also removed automatically once they are more than 7 days old, when the app starts or when you open History. The texts stay until you delete them. Failed and empty dictations keep their recordings so that you can try again.</p>
  </> },
  { id: "local", title: "Use your own speech server", body: <>
    <p>On macOS and Linux, choose Local in Settings and enter the address of your speech server. Your dictations then go there and not to our servers.</p>
    <p>If you report a mistake from History on macOS, that recording and text still come to us.</p>
  </> },
  { id: "reports", title: "Mistake reports", body: <p>We receive a recording for review only when you press “Report a mistake in the text” in the macOS app. To delete a report, write to us.</p> },
  { id: "analytics", title: "Analytics", body: <>
    <p>On the website, you decide in <CookieSettingsButton className="cursor-pointer underline underline-offset-4 hover:text-[#a52e19]" />.</p>
    <p>The macOS app sends events about setup. Settings has no switch for them yet. To turn them off, run <code>defaults write com.advertumtech.sensay analytics off</code> in Terminal. Our server still records an event for each dictation; write to us if you object to it.</p>
  </> },
  { id: "request", title: "Get or delete data on our server", body: <>
    <p>Sensay has no accounts. We find your data by your App ID.</p>
    <ul>
      <li>Open the About window in Sensay and copy the App ID.</li>
      <li>Send it to <Email /> and say whether you want a copy of your data or want it deleted.</li>
      <li>If we cannot be sure that the App ID is yours, we will ask for one more detail, such as the approximate time of a recent dictation.</li>
    </ul>
    <p>We answer within one month. Deletion covers our database, stored reports and the matching events in PostHog.</p>
    <p>If you use Sensay again after deletion, new records are created under the same App ID.</p>
  </> },
  { id: "training", title: "Training of speech models", body: <p>We do not use your recordings or texts to train speech models. This includes the recordings in mistake reports.</p> },
  { id: "more", title: "More", body: <p>The <Link href="/privacy-policy">Privacy Policy</Link> lists purposes, periods and all your rights.</p> },
];

export default function DataControls() {
  return <LegalPage path="/data-controls" sections={sections}
    intro="Where Sensay keeps your data, what you can switch off, and how to delete it." />;
}
