import HeroPerson from './HeroPerson';
import HeroPersonMobile from './HeroPersonMobile';
import HeroMicBtn from './HeroMicBtn';
import HeroSeeHow from './HeroSeeHow';
import BetaStamp from './BetaStamp';
import DesktopHero from './DesktopHero';
import MotionImage from "./MotionImage";

export default function Hero({ videoSrc = '/video/last.webm' }: { videoSrc?: string }) {
  return (
    <section className="">

      {/* ═══ MOBILE (< md, 0–767px) ═══ */}
      <div className="md:hidden overflow-x-hidden">
        <div className="relative max-[499px]:left-1/2 max-[499px]:-translate-x-1/2 max-[499px]:w-[375px] max-[359px]:left-0 max-[359px]:translate-x-0 max-[359px]:w-full">

          <div className="px-5 pt-8 min-[500px]:flex min-[500px]:flex-col min-[500px]:items-center">
            {/* ≤499px: two stacked tags */}
            <div className="min-[500px]:hidden mb-5">
              <div className="relative w-fit" style={{ marginLeft: "50px", top: "6px" }}>
                <img src="/voice-dictation-bg-tablet-mobile.svg" alt="" width={155} height={56} className="absolute left-0 -top-[3px] pointer-events-none max-w-none" />
                <p className="relative font-['Inter',_sans-serif] font-bold text-[16px] uppercase text-stone-500 -rotate-[5deg] whitespace-nowrap">Voice dictation</p>
              </div>
              <div className="relative w-fit ml-[150px] max-[359px]:ml-[110px]" style={{ top: "-4px" }}>
                <img src="/works-in-any-app-bg-tablet-mobile.svg" alt="" width={176} height={52} className="absolute left-0 -top-[3px] pointer-events-none max-w-none" />
                <p className="relative font-['Inter',_sans-serif] font-bold text-[16px] uppercase text-stone-500 -rotate-[5deg] whitespace-nowrap">works in any app</p>
              </div>
            </div>

            {/* 500–767px: single-line tag, centered, ~20% smaller than desktop */}
            <div className="hidden min-[500px]:block mb-8">
              <div className="relative w-fit">
                <img src="/voice-dictation-works-in-any-app-bg-desktop.svg" alt="" width={320} className="absolute left-0 pointer-events-none max-w-none" />
                <p className="relative font-['Inter',_sans-serif] font-bold text-[16px] uppercase text-stone-500 -rotate-[3deg] whitespace-nowrap">Voice dictation · works in any app</p>
              </div>
            </div>

            {/* ≤499px: two-line heading */}
            <div className="min-[500px]:hidden font-['Inter',_sans-serif] font-bold uppercase mb-5 text-center">
              <div className="text-[70px] leading-[60px]">JUST</div>
              <div className="text-[70px] leading-[60px]">SAY <span className="text-coral">IT.</span></div>
            </div>

            {/* 500–767px: one-line heading */}
            <div className="hidden min-[500px]:block font-['Inter',_sans-serif] font-bold uppercase mb-5 text-center text-[70px] leading-[60px] whitespace-nowrap">
              JUST SAY <span className="text-coral">IT.</span>
            </div>

            <p className="font-['Inter',_sans-serif] text-[14px] font-medium uppercase leading-[24px] text-black/80 mb-6 text-center max-[499px]:-mx-2 min-[500px]:max-w-[480px]">
              <strong className="font-bold">Speak.</strong>{" "}Get clean, ready-to-send text — in your email, Slack, WhatsApp, or anywhere else.{" "}
              <strong className="font-bold">No typing. No switching apps.</strong>
            </p>

            <a href="#start-for-free" className="relative max-[499px]:block min-[500px]:inline-block bg-coral border border-coral text-white font-bold text-sm uppercase rounded-xl px-8 py-4 text-center mb-4 hover:bg-white hover:text-coral transition-colors duration-200">
              Download free
              <BetaStamp size="sticker" delayMs={900} className="absolute -top-3 -right-3 rotate-[8deg]">Free for a limited time</BetaStamp>
            </a>
            <p className="mb-3 text-balance text-center font-['Inter',_sans-serif] text-[16px] font-bold uppercase leading-[24px] text-black">
              No account. No email. No Google login.
              <span className="block font-medium">Really. Just install and talk.</span>
            </p>
            <HeroSeeHow className="block text-sm font-bold uppercase text-black/60 text-center" />
          </div>

          {/* Bubble */}
          <img src="/hero-bubble-tablet-mobile-2x.png" alt="" className="relative z-10 block mx-auto w-[375px] max-[359px]:w-[300px]" style={{ marginTop: "-30px" }} />

          {/* Person + overlays */}
          <HeroPersonMobile src={videoSrc} />

          {/* Separator — right at person bottom, per Figma y=1183 */}
          <div className="relative z-40 h-px bg-white max-[499px]:ml-[calc(50%-50vw)] max-[499px]:w-screen" />

          {/* iPhone — 20px below separator */}
          <div className="relative z-30 mx-auto w-[338px] max-[359px]:w-[270px] min-[500px]:w-[375px]" style={{ marginTop: "20px" }}>
            <img src="/hero-iphone.png" alt="Sensay app" className="w-[320px] max-[359px]:w-[256px] ml-[18px] max-[359px]:ml-[14px]" />
            <MotionImage src="/phone-text-and-white-logo.svg" alt="" className="absolute left-[63px] max-[359px]:left-[50px] top-[94px] max-[359px]:top-[75px] w-[230px] max-[359px]:w-[184px]" />
          </div>

        </div>
      </div>

      {/* Loved badge — mobile only, outside overflow wrapper so line can bleed into next section */}
      <div className="md:hidden relative" style={{ height: 270 }}>
        {/* Separator — iPhone bottom sits on this line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-white" />
        <div className="absolute z-10" style={{ left: '50%', transform: 'translateX(-50%)', top: 7, width: 263, height: 263 }}>
          <MotionImage src="/hero-loved-circle-mobile.svg" alt="" width={263} height={263} className="w-full h-full" />
          <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ transform: 'rotate(-5deg)' }}>
            <img src="/loved-avatars.svg" alt="" style={{ width: 59 }} className="mb-1" />
            <p className="text-center uppercase whitespace-nowrap font-['Inter',sans-serif] font-medium text-[14px] leading-[28px]">
              Loved by <strong className="font-bold">100+</strong>
              <br />people already
            </p>
          </div>
          <MotionImage
            src="/hero-loved-line-mobile.svg"
            alt=""
            width={91}
            height={728}
            className="absolute pointer-events-none"
            style={{ left: 195, top: 208, zIndex: 0 }}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* ═══ TABLET narrow (md–lg, 768–1023px) ═══ */}
      <div className="hidden md:block lg:hidden">

        {/* Hero visual area — Figma 834px frame, centered */}
        <div className="relative overflow-hidden" style={{ height: "807px" }}>

          <div className="absolute top-0 left-1/2 -translate-x-1/2" style={{ width: "834px", height: "807px" }} data-hero-video-container>

            {/* Person — bottom layer */}
            <HeroPerson src={videoSrc} className="absolute z-0" style={{ left: "441px", top: "464px", width: "343px" }} />

            {/* Bubble — above person */}
            <img
              src="/hero-bubble-tablet-mobile-2x.png"
              alt=""
              className="absolute z-10 pointer-events-none"
              style={{ left: "344px", top: "48px", width: "494px" }}
            />

            {/* Voice dictation tag */}
            <div className="absolute z-10" style={{ left: "476px", top: "54px" }}>
              <div className="relative w-fit">
                <img src="/voice-dictation-bg-tablet-mobile.svg" alt="" width={155} height={56} className="absolute left-0 -top-[3px] pointer-events-none max-w-none" />
                <p className="relative font-['Inter',_sans-serif] font-bold text-[16px] uppercase text-stone-500 -rotate-[5deg] whitespace-nowrap">Voice dictation</p>
              </div>
              <div className="relative w-fit ml-[55px]">
                <img src="/works-in-any-app-bg-tablet-mobile.svg" alt="" width={176} height={52} className="absolute left-0 -top-[3px] pointer-events-none max-w-none" />
                <p className="relative font-['Inter',_sans-serif] font-bold text-[16px] uppercase text-stone-500 -rotate-[5deg] whitespace-nowrap">works in any app</p>
              </div>
            </div>

            {/* Headline */}
            <div className="absolute z-10 font-['Inter',_sans-serif] font-bold uppercase" style={{ left: "81px", top: "64px" }}>
              <div className="text-[100px] leading-[80px]">JUST</div>
              <div className="text-[100px] leading-[80px]">SAY</div>
              <div className="text-[100px] leading-[80px] text-coral">IT.</div>
            </div>

            {/* Body text */}
            <p className="absolute z-10 font-['Inter',_sans-serif] text-[16px] font-medium uppercase leading-[24px] text-black" style={{ left: "80px", top: "331px", width: "249px" }}>
              <strong className="font-bold">Speak.</strong>{" "}Get clean, ready-to-send text — in your email, Slack, WhatsApp, or anywhere else.{" "}
              <strong className="font-bold">No typing. No switching apps.</strong>
            </p>

            {/* iPhone */}
            <div className="absolute z-10" style={{ left: "59px", top: "505px", width: "310px" }}>
              <img src="/hero-iphone.png" alt="Sensay app" className="w-full" />
              <MotionImage src="/phone-text-and-white-logo.svg" alt="" className="absolute" style={{ left: "14%", top: "27%", width: "72%" }} />
            </div>

            {/* Dashed connector */}
            <MotionImage
              src="/hero-dashed-1-tablet.svg"
              alt=""
              className="absolute z-10 pointer-events-none"
              style={{ left: "339px", top: "548px", width: "258px" }}
            />

            {/* Record button */}
            <img
              src="/hero-record-btn.svg"
              alt=""
              className="absolute z-20"
              style={{ left: "452px", top: "647px", width: "84px" }}
            />

            {/* Mic button */}
            <HeroMicBtn className="absolute z-50" style={{ left: "722px", top: "568px", width: "30px" }} />

          </div>

          <div className="absolute bottom-0 left-0 right-0 h-px bg-white z-30" />
        </div>

        {/* CTA + Loved badge */}
        <div className="relative" style={{ height: "256px" }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2" style={{ width: "834px" }}>
            <a
              href="#start-for-free"
              className="absolute flex items-center justify-center bg-coral border border-coral text-white font-bold text-base uppercase rounded-xl hover:bg-white hover:text-coral transition-colors duration-200"
              style={{ left: "80px", top: "50px", width: "280px", height: "50px" }}
            >
              Download free
              <BetaStamp size="sticker" delayMs={900} className="absolute -top-5 -right-3 rotate-[8deg]">Free for a limited time</BetaStamp>
            </a>
            <p
              className="absolute text-balance text-center font-['Inter',_sans-serif] text-[16px] font-bold uppercase leading-[24px] text-black"
              style={{ left: "80px", top: "114px", width: "280px" }}
            >
              No account. No email. No Google login.
              <span className="block font-medium">Really. Just install and talk.</span>
            </p>
            <HeroSeeHow
              className="absolute font-bold text-[18px] leading-[28px] uppercase text-black/60"
              style={{ left: "165px", top: "200px" }}
            />
            <div className="absolute" style={{ right: "113px", top: "32px", width: "312px" }}>
              <MotionImage src="/hero-dashed-2-tablet.svg" alt="" className="w-full" />
              <div className="absolute flex flex-col items-center" style={{ top: "4.5%", left: "63%", transform: "translateX(-50%)" }}>
                <img src="/loved-avatars.svg" alt="" className="mb-1" style={{ width: "59px" }} />
                <p className="text-center uppercase whitespace-nowrap" style={{ fontSize: "14px", lineHeight: "28px" }}>
                  Loved by <strong className="font-bold">100+</strong>
                  <br />people already
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* ═══ TABLET wide (lg–xl, 1024–1279px) ═══
          Horizontal positions scaled ×1.259 (1050/834) from the 834px Figma frame.
          Vertical positions and section heights unchanged. */}
      <div className="hidden lg:block xl:hidden">

        <div className="relative overflow-hidden" style={{ height: "807px" }}>

          <div className="absolute top-0 left-1/2 -translate-x-1/2" style={{ width: "1050px", height: "807px" }} data-hero-video-container>

            <HeroPerson src={videoSrc} className="absolute z-0" style={{ left: "556px", top: "464px", width: "343px" }} />

            <img
              src="/hero-bubble-tablet-mobile-2x.png"
              alt=""
              className="absolute z-10 pointer-events-none"
              style={{ left: "473px", top: "48px", width: "494px" }}
            />

            <div className="absolute z-10" style={{ left: "599px", top: "54px" }}>
              <div className="relative w-fit">
                <img src="/voice-dictation-bg-tablet-mobile.svg" alt="" width={155} height={56} className="absolute left-0 -top-[3px] pointer-events-none max-w-none" />
                <p className="relative font-['Inter',_sans-serif] font-bold text-[16px] uppercase text-stone-500 -rotate-[5deg] whitespace-nowrap">Voice dictation</p>
              </div>
              <div className="relative w-fit ml-[55px]">
                <img src="/works-in-any-app-bg-tablet-mobile.svg" alt="" width={176} height={52} className="absolute left-0 -top-[3px] pointer-events-none max-w-none" />
                <p className="relative font-['Inter',_sans-serif] font-bold text-[16px] uppercase text-stone-500 -rotate-[5deg] whitespace-nowrap">works in any app</p>
              </div>
            </div>

            <div className="absolute z-10 font-['Inter',_sans-serif] font-bold uppercase" style={{ left: "102px", top: "64px" }}>
              <div className="text-[100px] leading-[80px]">JUST</div>
              <div className="text-[100px] leading-[80px]">SAY</div>
              <div className="text-[100px] leading-[80px] text-coral">IT.</div>
            </div>

            <p className="absolute z-10 font-['Inter',_sans-serif] text-[16px] font-medium uppercase leading-[24px] text-black" style={{ left: "101px", top: "331px", width: "314px" }}>
              <strong className="font-bold">Speak.</strong>{" "}Get clean, ready-to-send text — in your email, Slack, WhatsApp, or anywhere else.{" "}
              <strong className="font-bold">No typing. No switching apps.</strong>
            </p>

            <div className="absolute z-[15]" style={{ left: "124px", top: "505px", width: "310px" }}>
              <img src="/hero-iphone.png" alt="Sensay app" className="w-full" />
              <MotionImage src="/phone-text-and-white-logo.svg" alt="" className="absolute" style={{ left: "14%", top: "27%", width: "72%" }} />
            </div>

            <MotionImage
              src="/hero-dashed-1-tablet.svg"
              alt=""
              className="absolute z-10 pointer-events-none"
              style={{ left: "387px", top: "548px", width: "258px" }}
            />

            <img
              src="/hero-record-btn.svg"
              alt=""
              className="absolute z-20"
              style={{ left: "524px", top: "647px", width: "84px" }}
            />

            <HeroMicBtn className="absolute z-50" style={{ left: "829px", top: "568px", width: "30px" }} />

          </div>

          <div className="absolute bottom-0 left-0 right-0 h-px bg-white z-30" />
        </div>

        <div className="relative" style={{ height: "256px" }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2" style={{ width: "1050px" }}>
            <a
              href="#start-for-free"
              className="absolute flex items-center justify-center bg-coral border border-coral text-white font-bold text-base uppercase rounded-xl hover:bg-white hover:text-coral transition-colors duration-200"
              style={{ left: "101px", top: "50px", width: "353px", height: "50px" }}
            >
              Download free
              <BetaStamp size="sticker" delayMs={900} className="absolute -top-5 -right-3 rotate-[8deg]">Free for a limited time</BetaStamp>
            </a>
            <p
              className="absolute text-balance text-center font-['Inter',_sans-serif] text-[16px] font-bold uppercase leading-[24px] text-black"
              style={{ left: "101px", top: "114px", width: "353px" }}
            >
              No account. No email. No Google login.
              <span className="block font-medium">Really. Just install and talk.</span>
            </p>
            <HeroSeeHow
              className="absolute font-bold text-[18px] leading-[28px] uppercase text-black/60"
              style={{ left: "208px", top: "200px" }}
            />
            <div className="absolute" style={{ right: "142px", top: "32px", width: "312px" }}>
              <MotionImage src="/hero-dashed-2-tablet.svg" alt="" className="w-full" />
              <div className="absolute flex flex-col items-center" style={{ top: "4.5%", left: "63%", transform: "translateX(-50%)" }}>
                <img src="/loved-avatars.svg" alt="" className="mb-1" style={{ width: "74px" }} />
                <p className="text-center uppercase whitespace-nowrap" style={{ fontSize: "14px", lineHeight: "28px" }}>
                  Loved by <strong className="font-bold">100+</strong>
                  <br />people already
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* ═══ DESKTOP (xl+, 1280px+) ═══ */}
      <DesktopHero />

    </section>
  );
}
