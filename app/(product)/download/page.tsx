import { SiApple } from "react-icons/si";
import { FaWindows, FaLinux } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import { JsonLd } from "@/app/JsonLd";
import { beta, origin, platforms, productPages } from "@/app/_agents/product";
import { ProductPage, productMetadata } from "../ProductPage";
import s from "../product.module.css";

const page = productPages[1];
export const metadata = productMetadata(page);

export default function Download() {
  return <ProductPage page={page}>
    <JsonLd data={{
      "@type": "CollectionPage", name: page.title, url: origin + page.path, description: page.description,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: platforms.flatMap(platform => platform.files.map(file => ({
          "@type": "SoftwareApplication", name: "Sensay", operatingSystem: platform.name,
          softwareVersion: platform.version, processorRequirements: file.arch,
          downloadUrl: file.url, applicationCategory: "ProductivityApplication",
        }))).map((item, index) => ({ "@type": "ListItem", position: index + 1, item })),
      },
    }} />
    <div className={s.notice}>
      <p>{beta}</p>
      <nav aria-label="Jump to operating system">{platforms.map(os =>
        <a key={os.id} href={"#" + os.id}>{os.name}</a>)}</nav>
    </div>
    {platforms.map(os => {
      const Icon = os.id === "macos" ? SiApple : os.id === "windows" ? FaWindows : FaLinux;
      return <section className={s.platform} key={os.id} id={os.id} aria-labelledby={os.id + "-title"}>
        <div>
          <div className={s.system}>
            <Icon aria-hidden="true" />
            <h2 id={os.id + "-title"}>{os.name}</h2>
            <span>v{os.version}</span>
          </div>
          <p>{os.help}</p>
        </div>
        <ul>
          {os.files.map(file => <li key={file.url}>
            <a href={file.url} aria-label={["Download Sensay", os.version, "for", os.name, file.label, file.arch, file.format].join(" ")}>
              <span>{file.label}</span><span>{file.arch}</span><span>{file.format}</span>
              <FiDownload aria-hidden="true" />
            </a>
          </li>)}
        </ul>
      </section>;
    })}
  </ProductPage>;
}
