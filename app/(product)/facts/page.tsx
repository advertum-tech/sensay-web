import Link from "next/link";
import { FiDownload } from "react-icons/fi";
import { JsonLd } from "@/app/JsonLd";
import { facts, origin, platforms, productPages, productSummary } from "@/app/_agents/product";
import { ProductPage, productMetadata } from "../ProductPage";
import s from "../product.module.css";

const page = productPages[0];
export const metadata = productMetadata(page);

export default function Facts() {
  return <ProductPage page={page}>
    <JsonLd data={{
      "@type": "SoftwareApplication", name: "Sensay", url: origin + page.path,
      description: productSummary, applicationCategory: "ProductivityApplication",
      operatingSystem: platforms.map(platform => platform.name),
      downloadUrl: origin + "/download", author: { "@type": "Organization", name: "Advertum" },
    }} />
    <div className={s.facts}>
      <aside className={s.sample} aria-label="Dictation example">
        <p className={s.label}>Try a sentence</p>
        <div className={s.wave} aria-hidden="true">
          {[8,18,14,32,55,26,44,12,24,8,35,67,48,18,28,12,9,38,25,11,6].map((height,i) =>
            <i key={i} style={{height}} />)}
        </div>
        <p>“Can we move the meeting to Friday?”</p>
        <Link href="/download">Download Sensay <FiDownload aria-hidden="true" /></Link>
      </aside>
      <dl>
        {facts.map(([question, answer]) => <div key={question}>
          <dt>{question}</dt>
          <dd>{answer}</dd>
        </div>)}
      </dl>
    </div>
  </ProductPage>;
}
