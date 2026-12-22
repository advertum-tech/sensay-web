import type { Metadata } from "next";
import "./globals.css";
import { locale } from "./locales";
import { CONSENT_REQUIRED } from "./consent/consent";
import ConsentBanner from "./consent/ConsentBanner";

export const metadata: Metadata = {
  title: locale.metadata.siteName,
  description: locale.footer.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={locale.lang} className="bg-[#DED8CC]">
      <body>
        {children}
        {CONSENT_REQUIRED && <ConsentBanner />}
      </body>
    </html>
  );
}
