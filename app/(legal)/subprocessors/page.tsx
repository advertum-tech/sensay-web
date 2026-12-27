import { Email, legalMetadata, LegalPage, Table, type LegalSection } from "../legal";

export const metadata = legalMetadata("/subprocessors", "The companies that process data for Sensay, with their purpose and location.");

const sections: LegalSection[] = [
  { id: "service", title: "Dictation service", body: <>
    <Table head={["Company", "Purpose", "Data", "Location"]} rows={[
      ["Server hosting provider", "Hosting of the API, speech models, database and mistake reports", "Recordings in transit, request records, mistake reports", "Can be outside the EEA. Write to us for details"],
      ["PostHog", "Usage events of the app", "App ID, app version, operating system, results and word counts", "EU cloud, Germany"],
    ]} />
    <p>If you use the Local setting, your dictations do not go through these servers.</p>
  </> },
  { id: "website", title: "Website and downloads", body: <Table head={["Company", "Purpose", "Data", "Location"]} rows={[
    ["Vercel", "Hosting of the website", "IP address and technical request data", "Global network; the company is based in the United States"],
    ["Amazon Web Services", "Storage of the installers", "IP address and technical request data when you download", "EU, Ireland"],
    ["PostHog, only with consent", "Website analytics", "Pages, clicks, downloads, browser data", "EU cloud, Germany"],
    ["Google Analytics, only with consent", "Website analytics", "Pages, clicks, downloads, browser data", "Can include the United States"],
  ]} /> },
  { id: "company", title: "Communication", body: <Table head={["Company", "Purpose", "Data", "Location"]} rows={[
    ["Google", "Email", "Your address and messages", "Can include the United States"],
  ]} /> },
  { id: "transfers", title: "Transfers outside the EEA", body: <p>Our servers and some of these companies can be outside the European Economic Area. Write to us to ask which safeguards apply.</p> },
  { id: "changes", title: "Changes", body: <>
    <p>We update this page when the list changes. Questions: <Email />.</p>
  </> },
];

export default function Subprocessors() {
  return <LegalPage path="/subprocessors" sections={sections}
    intro="The companies that process data for us, what they do, and where." />;
}
