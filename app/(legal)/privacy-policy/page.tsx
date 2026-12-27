import Link from "next/link";
import { company, Email, legalMetadata, LegalPage, Table, type LegalSection } from "../legal";

export const metadata = legalMetadata("/privacy-policy", "What personal data Sensay processes, why, for how long, and what rights you have.");

const sections: LegalSection[] = [
  { id: "who", title: "Who is responsible", body: <>
    <p>{company.name} (“we”), registry code {company.code}, {company.address}, is the controller of the personal data described here.</p>
    <p>For any question or request about your data, write to <Email />.</p>
    <p>This policy covers the website sensay.app and the Sensay apps for macOS, Windows and Linux.</p>
  </> },
  { id: "data", title: "What we process", body: <>
    <h3>Dictation through our service</h3>
    <p>When you dictate, the app sends the recording to our server. The server passes it to a speech model and returns the text to your computer. Neither our database nor the speech servers store the recording or the text of a dictation. The speech servers record only the number of characters.</p>
    <p>For each request we record the App ID, IP address, date and time, app version, operating system and processor type, the speech model, the size and length of the audio, a fingerprint of the audio file, the number of words, the processing time, the result and a request number.</p>
    <h3>App ID</h3>
    <p>The App ID is a number the app derives from an identifier of your computer. We do not receive the original identifier. The App ID stays the same after you reinstall the app, so it is personal data even though it does not contain your name. You can see it in the About window.</p>
    <h3>Mistake reports</h3>
    <p>In the macOS app you can report a mistake in a text from History. The report sends us the recording, the text, your App ID, IP address, app version and operating system, and we store them. This also happens when you use the Local setting.</p>
    <h3>Usage of the app</h3>
    <p>The macOS app sends events about setup: first launch, permission results and the end of onboarding. Our server sends an event for each dictation with its result, speech model, word count and audio length. The events carry the App ID, app version, operating system and processor type. They do not carry the recording or the text. The Windows app does not send analytics events of its own.</p>
    <h3>Website</h3>
    <p>If you accept analytics cookies, PostHog and Google Analytics receive data about your visit: pages, clicks, the download you choose, and technical data about your browser. Without your consent they do not run. The host of the website processes technical request data, such as IP addresses, to deliver the pages.</p>
    <h3>Messages</h3>
    <p>If you write to us, we receive your email address and what you send.</p>
  </> },
  { id: "device", title: "What stays on your computer", body: <>
    <p>The app keeps a history of your texts and recordings on your computer. On macOS and Linux, the recording of a finished dictation is due for deletion after 7 days; the app removes it at a later launch or when you open History. Recordings of failed or empty dictations, and all texts, stay until you delete them.</p>
    <p>The macOS and Linux apps also write dictated text to a log on your computer. The macOS log can include the beginning of what was on your clipboard. We do not receive these logs unless you send them to us.</p>
    <p>If you choose Local, dictations go to the speech server whose address you set, not to us.</p>
  </> },
  { id: "purposes", title: "Why we use data", body: <>
    <Table head={["Purpose", "Data", "Legal basis (GDPR)"]} rows={[
      ["Turn your speech into text", "Recording, text, technical request data", "Performance of the contract with you, Article 6(1)(b)"],
      ["Apply usage limits, stop abuse, keep the service secure", "App ID, IP address, request records", "Our legitimate interest in a service that is available and not abused, Article 6(1)(f)"],
      ["Find and fix recognition mistakes you report", "Mistake reports", "Your consent, given when you send the report, Article 6(1)(a)"],
      ["Understand how the app is used", "App events", "Our legitimate interest in knowing whether the app works, Article 6(1)(f)"],
      ["Understand how the website is used", "Website analytics", "Your consent, Article 6(1)(a)"],
      ["Answer you", "Your message and address", "Our legitimate interest in answering, Article 6(1)(f)"],
      ["Meet legal duties and handle claims", "Data needed for the case", "Legal obligation, Article 6(1)(c), or legitimate interest, Article 6(1)(f)"],
    ]} />
    <p>We do not sell personal data and do not use it for advertising. We do not use recordings or texts to train speech models.</p>
  </> },
  { id: "sensitive", title: "Sensitive information and other people", body: <>
    <p>We do not try to identify you by your voice. A dictation can still contain sensitive information, such as health data, because you decide what to say.</p>
    <p>Please do not dictate sensitive information, or other people’s personal data, unless you have the right to do so.</p>
  </> },
  { id: "retention", title: "How long we keep data", body: <>
    <Table head={["Data", "Period"]} rows={[
      ["Recording and text of an ordinary dictation on our server", "Only while the request is processed; not stored"],
      ["Request records, with the IP address and App ID", "30 days"],
      ["App ID in the list of installations", "30 days after the last dictation"],
      ["Mistake reports, with recording and text", "30 days"],
      ["App events in PostHog", "While we need them to improve the app; no fixed period yet"],
      ["Website analytics", "While we need it to improve the website; no fixed period yet"],
      ["Emails", "While we need them to answer you and handle claims"],
    ]} />
    <p>Automatic deletion on the server is still being built. Until it works, data can stay longer than 30 days. We delete your data when you ask.</p>
  </> },
  { id: "recipients", title: "Who receives data", body: <>
    <p>We use companies that host our service, run analytics and store files. The current list, with the purpose and country of each, is on the <Link href="/subprocessors">Subprocessors</Link> page.</p>
    <p>We also disclose data when the law requires it.</p>
  </> },
  { id: "transfers", title: "Transfers outside the EEA", body: <>
    <p>Our servers and some of the companies we use can be outside the European Economic Area, including in the United States. Data protection law there can be different from the GDPR. Write to us to ask where your data is processed and which safeguards apply.</p>
  </> },
  { id: "rights", title: "Your rights", body: <>
    <p>Under the GDPR you can ask us to:</p>
    <ul>
      <li>tell you what data we hold about you and give you a copy;</li>
      <li>correct or delete it;</li>
      <li>limit how we use it;</li>
      <li>give you the data you provided in a portable format.</li>
    </ul>
    <p>You can object to processing based on our legitimate interest. You can withdraw consent at any time; this does not affect what was done before.</p>
    <p>Sensay has no user accounts, so we need your App ID to find your data. <Link href="/data-controls">Data Controls</Link> explains how to send a request. We answer within one month. The law lets us extend this for complex requests, and we will tell you if we do.</p>
    <p>You can complain to the Estonian Data Protection Inspectorate (<a href="https://www.aki.ee/en" rel="noopener noreferrer" target="_blank">aki.ee</a>) or to the authority of the EU country where you live or work.</p>
  </> },
  { id: "security", title: "Security", body: <>
    <p>The apps send dictations to our server over an encrypted connection (HTTPS).</p>
  </> },
  { id: "decisions", title: "Automatic limits", body: <p>The server automatically applies a daily word limit to each App ID. We can also block an App ID that abuses the service. If you think a limit or a block is wrong, write to us and a person will look at it.</p> },
  { id: "changes", title: "Changes", body: <>
    <p>We will publish changes on this page with a new date. We will tell you about important changes on the website or in the app before they apply.</p>
  </> },
];

export default function PrivacyPolicy() {
  return <LegalPage path="/privacy-policy" sections={sections}
    intro="What personal data Sensay processes, why, for how long, and what you can ask us to do with it." />;
}
