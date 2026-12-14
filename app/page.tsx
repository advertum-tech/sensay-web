import type { Metadata } from "next";
import LandingPage from "./landing/LandingPage";
import { locale } from "./locales";
import { showBlogLink } from "./blog/stories";
import { JsonLd } from "./JsonLd";

const m = locale.metadata;

export const metadata: Metadata = {
  title: m.title,
  description: m.description,
  alternates: { canonical: m.url + "/" },
  openGraph: {
    title: m.title,
    description: m.description,
    url: m.url + "/",
    siteName: m.siteName,
    images: [{ url: m.ogImage, width: 2398, height: 1256, alt: m.title }],
    locale: m.ogLocale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: m.title,
    description: m.description,
    images: [m.ogImage],
  },
};

export default function Page() {
  return <>
    {showBlogLink && <link rel="describedby" type="text/plain" href="/llms.txt" />}
    <JsonLd data={{ "@type": "WebSite", name: m.siteName, url: m.url + "/", inLanguage: locale.lang }} />
    <LandingPage videoSrc="/video/last.webm" />
  </>;
}
