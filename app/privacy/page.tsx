import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JournalShell } from "@/app/blog/JournalShell";
import { origin } from "@/app/_agents/product";
import { CONSENT_REQUIRED, CONSENT_TTL_DAYS } from "@/app/consent/consent";
import CookieSettingsButton from "@/app/consent/CookieSettingsButton";
import s from "../(product)/product.module.css";

// TODO: this page is a stub. Replace it with the final policy; the open points are listed in `todo` below.
export const metadata: Metadata = {
  title: "Privacy Policy | Sensay",
  description: "How the Sensay website uses analytics cookies. This page is a draft.",
  alternates: { canonical: origin + "/privacy" },
  // Kept out of search results while the page is a draft.
  robots: { index: false, follow: true },
};

const todo = [
  "Legal name and registry code of the company, and an address for privacy requests.",
  "The legal basis for each purpose.",
  "The full list of cookies and browser storage entries, with their lifetimes.",
  "How long analytics data is kept.",
  "Every service that receives data, with its role and the country where the data is kept.",
  "Transfers outside the European Union and the EEA, if there are any.",
  "The rights of visitors, how to use them, and how to complain to the Estonian Data Protection Inspectorate.",
  "What the Sensay desktop apps and the dictation service process.",
  "The date of the last update.",
];

export default function Privacy() {
  // sensayapp.ru is built from the same code and has no such page.
  if (!CONSENT_REQUIRED) notFound();
  return <JournalShell>
    <main className={s.main} id="content">
      <header className={s.intro}>
        <div>
          <p className={s.label}>Draft</p>
          <h1>Privacy <em>Policy</em></h1>
        </div>
        <p>This page is a draft. It says what this website does today and lists what still has to be added.</p>
      </header>
      <div className={s.facts}>
        <aside className={s.sample} aria-label="Your cookie choice">
          <p className={s.label}>Analytics cookies</p>
          <p className="mt-6">Off unless you accept.</p>
          <CookieSettingsButton className="mt-12 flex w-full cursor-pointer items-center justify-between border-t border-[#9394a6] pt-5 text-left text-[length:var(--type-ui)] hover:text-[#a52e19]">
            Cookie settings <span aria-hidden="true">›</span>
          </CookieSettingsButton>
        </aside>
        <dl>
          <div>
            <dt>What this website collects</dt>
            <dd>
              If you accept analytics cookies, this website uses two analytics services, PostHog (EU cloud) and
              Google Analytics, to see how people use it: which pages you open, which buttons and links you click,
              and which download you choose. If you reject, or do not answer, neither service runs and no analytics
              cookies are set.
            </dd>
          </div>
          <div>
            <dt>Google Analytics</dt>
            <dd>
              Google Analytics is a service of Google. It shows us how many people visit this website, where they
              come from and which pages they read. It sets two cookies, <code>_ga</code> and{" "}
              <code>_ga_&lt;container-id&gt;</code>, each kept for up to 2 years, to tell visitors and visits
              apart. Google signals and ad personalisation are switched off on this website. Google describes how
              it uses data from sites that use its services at{" "}
              <a className="underline underline-offset-4" href="https://business.safety.google/privacy/" rel="noopener noreferrer" target="_blank">business.safety.google/privacy</a>.
            </dd>
          </div>
          <div>
            <dt>Your choice</dt>
            <dd>
              Your choice is kept in your browser for {CONSENT_TTL_DAYS} days, together with its date. After that the
              website asks again. You can change it at any time with Cookie settings, on this page or in the footer
              of every page.
            </dd>
          </div>
          <div>
            <dt>Who runs this website</dt>
            <dd>Sensay is developed by Advertum, Narva mnt 5, 10117 Tallinn, Estonia.</dd>
          </div>
          <div>
            <dt>To do before this policy is final</dt>
            <dd>
              <ul className="list-disc pl-5">
                {todo.map(item => <li key={item}>{item}</li>)}
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </main>
  </JournalShell>;
}
