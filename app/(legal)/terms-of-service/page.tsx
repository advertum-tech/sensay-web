import Link from "next/link";
import { company, Email, legalMetadata, LegalPage, type LegalSection } from "../legal";

export const metadata = legalMetadata("/terms-of-service", "The terms for using the Sensay apps, dictation service and website.");

const sections: LegalSection[] = [
  { id: "agreement", title: "The agreement", body: <>
    <p>These terms are an agreement between you and {company.name}, registry code {company.code}, {company.address}. They cover the Sensay apps, the dictation service and the website sensay.app.</p>
    <p>By installing or using Sensay you accept these terms. If you do not accept them, do not use Sensay. If you use Sensay for a company, you confirm that you may accept these terms for it.</p>
  </> },
  { id: "service", title: "What Sensay does", body: <>
    <p>Sensay turns your speech into text and puts the text into the app you are using. It needs the permissions your operating system asks for, such as access to the microphone.</p>
    <p>By default your recording is processed on our servers, which needs an internet connection. On macOS and Linux you can set the address of your own speech server instead. You are responsible for that server.</p>
  </> },
  { id: "early", title: "Early version", body: <>
    <p>Sensay is an early version. It can contain errors, change, or be unavailable for a time. Keep your own copy of anything important: do not rely on Sensay as the only place where a text or recording is stored.</p>
  </> },
  { id: "price", title: "Price and limits", body: <>
    <p>Sensay is free for a limited time and needs no payment card. We will not charge you unless you choose a paid plan and accept its price and terms.</p>
    <p>The service has a daily word limit. We can change it to keep the service available for everyone.</p>
  </> },
  { id: "content", title: "Your recordings and texts", body: <>
    <p>Your recordings and texts remain yours. You allow us to process them only as needed to provide the service, to handle a mistake report you send, and to meet legal duties.</p>
    <p>You are responsible for what you dictate. Record or dictate other people’s words and personal data only when you have the right to.</p>
  </> },
  { id: "accuracy", title: "Check the text", body: <p>Speech recognition makes mistakes. Read the text before you send it or act on it, above all in medical, legal, financial or safety matters. Sensay does not give professional advice.</p> },
  { id: "rules", title: "What is not allowed", body: <>
    <p>You must not:</p>
    <ul>
      <li>use Sensay to break the law or another person’s rights;</li>
      <li>secretly record people where this is not allowed;</li>
      <li>bypass limits or blocks, including by changing the App ID;</li>
      <li>overload, attack or gain unauthorised access to the service;</li>
      <li>resell the hosted service or build another service on it without our written permission;</li>
      <li>decompile the apps, except where the law allows it.</li>
    </ul>
  </> },
  { id: "licence", title: "Our software", body: <>
    <p>We give you a personal, non-exclusive, non-transferable right to install and use the Sensay apps under these terms, including for your work. All other rights in the apps, the website and the Sensay name stay with us or their owners.</p>
    <p>Open-source components are covered by their own licences. If you send us an idea, we may use it without paying you.</p>
  </> },
  { id: "third", title: "Other apps and services", body: <p>Sensay puts text into apps made by others. Their terms apply to those apps, and we are not responsible for how they work.</p> },
  { id: "privacy", title: "Privacy", body: <p>The <Link href="/privacy-policy">Privacy Policy</Link> explains how we process personal data.</p> },
  { id: "end", title: "Ending use", body: <>
    <p>You can stop at any time by uninstalling Sensay. To delete the data on our server, see <Link href="/data-controls">Data Controls</Link>.</p>
    <p>We can limit or block access if you seriously or repeatedly break these terms, if the law requires it, or to protect the service. We can also stop offering Sensay. When we reasonably can, we will announce it on the website 30 days before.</p>
  </> },
  { id: "consumer", title: "Consumer rights", body: <>
    <p>If you are a consumer, you keep all rights that mandatory consumer law gives you, including rights for digital content and digital services that do not match the agreement.</p>
  </> },
  { id: "law", title: "Law and disputes", body: <>
    <p>Write to <Email /> first, and we will try to solve the problem.</p>
    <p>Estonian law applies. If you are a consumer in another country, you also keep the protection of the mandatory rules of that country, and you can go to court where you live.</p>
  </> },
  { id: "changes", title: "Changes to the terms", body: <>
    <p>We can change these terms for a good reason, such as a new feature or a change in the law. We will tell you about important changes at least 30 days before they apply. If you do not agree, you can stop using Sensay before that date.</p>
    <p>If one part of these terms is not valid, the rest still applies.</p>
  </> },
];

export default function TermsOfService() {
  return <LegalPage path="/terms-of-service" sections={sections}
    intro="The rules for using the Sensay apps, the dictation service and this website." />;
}
