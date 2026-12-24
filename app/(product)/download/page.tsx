import { JsonLd } from "@/app/JsonLd";
import { origin, platforms, productPages } from "@/app/_agents/product";
import LandingFooter from "@/app/landing/components/LandingFooter";
import LandingHeader from "@/app/landing/components/LandingHeader";
import { productMetadata } from "../ProductPage";
import DownloadSection from "./DownloadSection";

const page = productPages[1];
export const metadata = productMetadata(page);

export default function Download() {
  return <div lang="en" className="flex min-h-dvh flex-col bg-sand font-['Inter',sans-serif] text-black">
    <link rel="describedby" type="text/plain" href="/llms.txt" />
    <link rel="alternate" type="text/markdown" href="/download.md" />
    <a className="sr-only focus:not-sr-only" href="#content">Skip to content</a>
    <LandingHeader page="downloads" />
    <main id="content" className="m-auto w-full max-w-[1308px] scroll-mt-20 px-[10px] py-9 md:px-10 md:py-12 xl:px-16">
      <JsonLd data={{
        "@type": "CollectionPage", name: page.title, url: origin + page.path, description: page.description,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: platforms.flatMap(platform => platform.files.map(file => ({
            "@type": "SoftwareApplication", name: "Sensay", operatingSystem: platform.name,
            softwareVersion: platform.version, processorRequirements: file.arch,
            downloadUrl: file.url, applicationCategory: "ProductivityApplication",
            author: { "@type": "Organization", name: "Advertum" },
          }))).map((item, index) => ({ "@type": "ListItem", position: index + 1, item })),
        },
      }} />
      <DownloadSection>
        <details className="group mt-3 text-center">
          <summary className="group/summary inline-flex cursor-pointer list-none items-center gap-2 py-2 text-[14px] font-medium [&::-webkit-details-marker]:hidden">
            <span className="group-hover/summary:underline">Which installer do I need?</span>
            <span className="text-xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <ul className="mt-2 space-y-3 rounded-2xl bg-white p-5 text-left text-[14px] leading-relaxed">
            {platforms.map(os => <li key={os.id}>
              <a className="font-bold underline underline-offset-2" href={"#" + os.id}>{os.name}</a> — {os.help}
            </li>)}
          </ul>
        </details>
      </DownloadSection>
    </main>
    <LandingFooter />
  </div>;
}
