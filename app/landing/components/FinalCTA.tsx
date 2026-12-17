import Link from "next/link";
import SensayDot from "./SensayDot";
import AnimatedSensayLogoHover from "./AnimatedSensayLogoHover";
import { showBlogLink } from "@/app/blog/stories";

export default function FinalCTA() {
  return (
    <footer className="pt-16 md:pt-24">

      {/* Orange CTA card — mobile: 10px margin, tablet: 20px, desktop: 0 */}
      <div className="mx-[10px] md:mx-5 xl:mx-0 relative bg-[#FF4122] rounded-tl-[20px] rounded-tr-[20px] xl:rounded-none min-[1600px]:!mx-auto min-[1600px]:!max-w-[1580px] min-[1600px]:!rounded-tl-[20px] min-[1600px]:!rounded-tr-[20px] z-20">
        <div className="px-5 md:px-12 xl:px-[100px] pt-10 pb-8 md:pt-14 md:pb-12 xl:pt-[100px] xl:pb-16">
          {/* Logo aligned with heading on the left */}
          <AnimatedSensayLogoHover
            className="block h-[62px] md:h-[78px] xl:h-[86px] w-auto object-contain mb-8 md:mb-12"
          />
          <h2 className="font-['Inter',sans-serif] uppercase text-white text-[50px] leading-[50px] xl:text-[100px] xl:leading-[80px] mb-20 md:mb-32 xl:mb-40 md:max-lg:ml-[calc(50%-336px)] md:max-lg:max-w-[673px] lg:max-xl:ml-[calc(50%-423px)] lg:max-xl:max-w-[847px] xl:max-w-[780px]">
            <span className="font-bold">You know </span>
            <span className="font-bold xl:font-normal">what you want to say</span>
            <span className="inline-block align-baseline"><SensayDot cutoutColor="#FF4122" /></span>
          </h2>
          <div className="flex justify-center">
            <a
              href="#start-for-free"
              className="inline-flex items-center bg-white border border-white text-[#FF4122] font-['Inter',sans-serif] font-bold text-[14px] leading-none xl:text-[16px] uppercase rounded-[7px] px-12 md:px-16 h-[44px] md:h-[52px] hover:bg-[#FF4122] hover:text-white transition-colors duration-200"
            >
              So say it!
            </a>
          </div>
        </div>
      </div>

      {/* Dark bottom section — mobile: 10px margin, tablet: 20px, desktop: 0 */}
      <div className="mx-[10px] md:mx-5 xl:mx-0 mb-[10px] md:mb-5 xl:mb-0 min-[1600px]:!mb-16 relative bg-[#2f2f2f] rounded-bl-[20px] rounded-tr-[20px] rounded-br-[20px] xl:rounded-none min-[1600px]:!mx-auto min-[1600px]:!max-w-[1580px] min-[1600px]:!rounded-bl-[20px] min-[1600px]:!rounded-tr-[20px] min-[1600px]:!rounded-br-[20px] z-0">

        {/* Tail at bottom-RIGHT — only when wrapper has rounded corners (mobile/tablet/≥1600) */}
        <img
          src="/landing-assets/card-tail-dark.svg"
          alt=""
          width={25}
          height={16}
          className="absolute bottom-0 -right-[10px] pointer-events-none -scale-x-100 z-10 xl:hidden min-[1600px]:!block"
        />

        {/* Paint waveform — mobile: 355×880, tablet/desktop: 1580×2168 */}
        <div className="md:hidden absolute left-0 right-0 pointer-events-none select-none" style={{ top: 0 }} aria-hidden="true">
          <div className="relative w-full" style={{ paddingTop: '220%' }}>
            <img
              src="/landing-assets/paint-mobile.svg"
              alt=""
              className="absolute bottom-0 left-0 w-full h-auto block"
            />
          </div>
        </div>
        <div className="hidden md:block absolute left-0 right-0 pointer-events-none select-none" style={{ top: 0 }} aria-hidden="true">
          <div className="relative w-full" style={{ paddingTop: '120%' }}>
            <img
              src="/landing-assets/paint-desktop-tablet.svg"
              alt=""
              className="absolute bottom-0 left-0 w-full h-auto block"
            />
          </div>
        </div>

        <div className="relative px-5 md:px-12 xl:px-[100px] pb-12 md:pb-16 pt-[220%] md:pt-[120%]">

          {/* Round button — coral disc at rest; on hover the fill goes away and a rotating dashed ring stays */}
          <div className="flex justify-center mt-4 md:mt-[320px] mb-[64px] md:mb-[320px]">
            <a
              href="#start-for-free"
              className="group relative flex h-[180px] w-[180px] md:h-[212px] md:w-[212px] items-center justify-center rounded-full bg-[#FF4122] transition-colors duration-300 hover:bg-transparent"
            >
              {/* Dash + gap = 24 and r chosen so the pattern closes on itself (2πr = 27 × 24).
                  The spin is always attached and only paused outside hover: removing the
                  animation on hover-out snapped the ring back to 0° while it was still fading. */}
              <svg
                viewBox="0 0 212 212"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-300 animate-ring-spin [animation-play-state:paused] group-hover:opacity-100 group-hover:[animation-play-state:running] motion-reduce:animate-none"
              >
                <circle cx="106" cy="106" r="103.13" fill="none" stroke="#e3dad0" strokeWidth="5" strokeDasharray="14 10" />
              </svg>
              <span className="relative font-['Inter',sans-serif] font-bold text-[14px] xl:text-[16px] leading-none uppercase tracking-wider text-white whitespace-nowrap">
                Start Sensay free
              </span>
            </a>
          </div>

          {/* Divider — full wrapper width via negative margin */}
          <div className="border-t border-white/20 mb-6 md:mb-8 -mx-5 md:-mx-12 xl:-mx-[100px]" />

          {showBlogLink && (
            <nav aria-label="Explore Sensay" className="mb-4 flex items-center justify-center gap-8 font-['Inter',sans-serif] text-[16px] font-medium text-[#e3dad0]">
              <Link href="/download" className="py-3 underline underline-offset-4 hover:text-white">Downloads</Link>
              <Link href="/blog" className="py-3 underline underline-offset-4 hover:text-white">Blog</Link>
            </nav>
          )}

          {/* Tagline */}
          <p className="text-center font-['Inter',sans-serif] text-[13px] leading-[28px] uppercase text-[#bfb9ac] mb-6 md:mb-8">
            <span className="font-bold">Sensay</span><span className="font-medium"> — voice dictation AI &nbsp;·&nbsp; Developed by </span><a href="https://advertum.com" target="_blank" rel="noopener noreferrer" className="font-medium hover:underline">Advertum</a>
          </p>

          {/* Divider — full wrapper width via negative margin */}
          <div className="border-t border-white/20 mb-8 md:mb-10 -mx-5 md:-mx-12 xl:-mx-[100px]" />

          {/* Footer — mobile: centered stack; tablet+: flex-row justify-between */}
          <div className="font-['Inter',sans-serif] font-normal text-[16px] leading-[45px] md:text-[13px] md:leading-[34px] xl:text-[16px] xl:leading-[45px] text-[#e3dad0]">
            <div className="flex flex-col items-center text-center gap-8 md:hidden">
              <div>
                <img src="/landing-assets/advertum-logo.svg" alt="Advertum" width={114} height={20} className="block mx-auto mb-2" />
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
                <img src="/landing-assets/advertum-logo.svg" alt="Advertum" width={114} height={20} className="block mb-2" />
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

        </div>
      </div>

    </footer>
  );
}
