import Image from "next/image";
import Link from "next/link";
import { showBlogLink } from "@/app/blog/stories";
import { CONSENT_REQUIRED } from "@/app/consent/consent";
import CookieSettingsButton from "@/app/consent/CookieSettingsButton";
import SiteNavigation from "./SiteNavigation";

// On the landing page the dark speech bubble starts above the footer, behind the final CTA.
export default function LandingFooter({ attached = false }: { attached?: boolean }) {
  return (
    <footer className={attached ? undefined : "relative mx-[10px] mb-[10px] rounded-[20px] bg-[#2f2f2f] px-5 pt-6 pb-12 md:mx-5 md:mb-5 md:px-12 md:pt-8 md:pb-16 xl:mx-auto xl:w-[calc(100%-40px)] xl:max-w-[1580px] xl:px-[100px]"}>
      {!attached && (
        <Image unoptimized src="/landing-assets/card-tail-dark.svg" alt="" width={25} height={16}
          className="pointer-events-none absolute -right-[10px] bottom-0 -scale-x-100" />
      )}

      {showBlogLink && <SiteNavigation footer />}

      {/* Tagline */}
      <p className={`text-center font-['Inter',sans-serif] text-[13px] leading-[28px] uppercase text-[#bfb9ac] ${CONSENT_REQUIRED ? "" : "mb-6 md:mb-8"}`}>
        <span className="font-bold">Sensay</span><span className="font-medium"> — voice dictation AI &nbsp;·&nbsp; Developed by </span><a href="https://advertum.com" target="_blank" rel="noopener noreferrer" className="font-medium hover:underline">Advertum</a>
      </p>

      {/* Legal pages and consent settings — English site only */}
      {CONSENT_REQUIRED && (
        <p className="text-center font-['Inter',sans-serif] text-[13px] font-medium leading-[28px] uppercase text-[#bfb9ac] mb-6 md:mb-8">
          <Link href="/privacy-policy" className="whitespace-nowrap underline underline-offset-4 hover:text-white">Privacy Policy</Link>
          {" "}&nbsp;·&nbsp;{" "}
          <Link href="/terms-of-service" className="whitespace-nowrap underline underline-offset-4 hover:text-white">Terms of Service</Link>
          {" "}&nbsp;·&nbsp;{" "}
          <Link href="/cookie-policy" className="whitespace-nowrap underline underline-offset-4 hover:text-white">Cookie Policy</Link>
          {" "}&nbsp;·&nbsp;{" "}
          <CookieSettingsButton className="cursor-pointer uppercase underline underline-offset-4 hover:text-white" />
        </p>
      )}

      {/* Divider — full wrapper width via negative margin */}
      <div className="border-t border-white/20 mb-8 md:mb-10 -mx-5 md:-mx-12 xl:-mx-[100px]" />

      {/* Footer — mobile: centered stack; tablet+: flex-row justify-between */}
      <div className="font-['Inter',sans-serif] font-normal text-[16px] leading-[45px] md:text-[13px] md:leading-[34px] xl:text-[16px] xl:leading-[45px] text-[#e3dad0]">
        <div className="flex flex-col items-center text-center gap-8 md:hidden">
          <div>
            <Image unoptimized src="/landing-assets/advertum-logo.svg" alt="Advertum" width={114} height={20} className="block mx-auto mb-2" />
            since 2009
          </div>
          <div>
            Narva mnt 5, 10117<br />
            Tallinn<br />
            Harjumaa,<br />
            Estonia
          </div>
          <div>
            Follow<br />
            <a href="https://instagram.com/advertumofficial" target="_blank" rel="noopener noreferrer" className="hover:underline">@advertumofficial</a>
          </div>
        </div>
        <div className="hidden md:flex md:flex-row md:justify-between gap-6">
          <div>
            <Image unoptimized src="/landing-assets/advertum-logo.svg" alt="Advertum" width={114} height={20} className="block mb-2" />
            since 2009
          </div>
          <div>
            Narva mnt 5, 10117 Tallinn,<br />
            Harjumaa, Estonia
          </div>
          <div className="text-right">
            <span className="font-semibold xl:font-normal">Follow </span><a href="https://instagram.com/advertumofficial" target="_blank" rel="noopener noreferrer" className="font-medium hover:underline">@advertumofficial</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
