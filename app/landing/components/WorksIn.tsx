import MotionImage from "./MotionImage";

// 13 icons on tablet and desktop; mobile drops the last one to fill its 3-column grid
const ICONS = [
  { src: "/landing-assets/icon-anthropic.png", alt: "Claude" },
  { src: "/landing-assets/icon-openai.png",    alt: "ChatGPT" },
  { src: "/landing-assets/icon-cursor.png",    alt: "Cursor" },
  { src: "/landing-assets/icon-gmail.png",     alt: "Gmail" },
  { src: "/landing-assets/icon-slack.png",     alt: "Slack" },
  { src: "/landing-assets/icon-telegram.png",  alt: "Telegram" },
  { src: "/landing-assets/icon-whatsapp.png",  alt: "WhatsApp" },
  { src: "/landing-assets/icon-chrome.png",    alt: "Chrome" },
  { src: "/landing-assets/icon-notion.png",    alt: "Notion" },
  { src: "/landing-assets/icon-outlook.png",   alt: "Outlook" },
  { src: "/landing-assets/icon-safari.png",    alt: "Safari" },
  { src: "/landing-assets/icon-gdocs.png",     alt: "Google Docs" },
  { src: "/landing-assets/icon-teams.png",     alt: "Microsoft Teams" },
];

// Mobile layout — 3 columns, 4 full rows
const MOBILE_ICONS = ICONS.slice(0, 12);

// Desktop layout — 7 + 6, left-aligned
const DESKTOP_ROW1 = ICONS.slice(0, 7);
const DESKTOP_ROW2 = ICONS.slice(7);

function CardTail({ mirrored }: { mirrored?: boolean }) {
  return (
    <img
      src="/landing-assets/card-tail-white.svg"
      alt=""
      width={25}
      height={16}
      className={`absolute bottom-0 pointer-events-none ${mirrored ? "-right-[10px] -scale-x-100" : "-left-[10px]"}`}
    />
  );
}

function AppCard({ src, alt, mirrored }: { src: string; alt: string; mirrored?: boolean }) {
  return (
    <div className="relative w-[105px] h-[105px] md:w-[94px] md:h-[94px] lg:w-[112px] lg:h-[112px] xl:w-[140px] xl:h-[140px] bg-white rounded-[20px] flex items-center justify-center shrink-0">
      <CardTail mirrored={mirrored} />
      <img src={src} alt={alt} className="w-[66px] h-[66px] md:w-[58px] md:h-[58px] lg:w-[68px] lg:h-[68px] xl:w-[84px] xl:h-[84px] object-contain" />
    </div>
  );
}

export default function WorksIn() {
  return (
    <section className="pt-10 pb-10 md:pt-12 md:pb-12 relative">

      {/* Mobile swirl top — joins the "Same thought" circle above to the heading */}
      <MotionImage
        src="/landing-assets/worksIn-swirl-mobile-top-v2.svg"
        alt=""
        width={22}
        height={92}
        className="md:hidden absolute pointer-events-none"
        style={{ left: "calc(50% - 88px)", top: -62 }}
        aria-hidden="true"
      />

      {/* TABLET swirl — pixel-perfect 834px wrapper (like Hero md/lg). Swirl natural size 336x942, starts under the dark SpeedStat bar and extends down through HowItWorks */}
      <div className="hidden md:block xl:hidden absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none" style={{ width: 834 }}>
        <MotionImage
          src="/landing-assets/works-in-swirl.svg"
          alt=""
          width={336}
          height={942}
          className="absolute md:left-[430px] md:top-[-50px] lg:left-[480px] lg:top-[-50px]"
          // Ends at the top edge of the step cards: the tail would show in the gaps between them.
          style={{ clipPath: "inset(0 0 26px)" }}
          aria-hidden="true"
        />
      </div>

      <div className="pl-5 pr-0 md:px-[50px] xl:px-16 max-w-[1680px] xl:max-w-screen-2xl mx-auto">
        <h2 className="font-['Inter',sans-serif] uppercase text-black mb-[27px] md:mb-16 text-[50px] md:text-[50px] xl:text-[100px] leading-[50px] md:leading-[50px] xl:leading-[80px] md:max-lg:ml-[calc(50%-336px)] md:max-lg:max-w-[673px] lg:max-xl:ml-[calc(50%-423px)] lg:max-xl:max-w-[847px]">
          <span className="font-normal">Works </span><span className="font-bold">in</span>
        </h2>

        {/* Mobile logos — flex-wrap, 12 icons natural flow */}
        <div className="md:hidden">
          <div className="relative z-20 flex flex-wrap gap-[10px]">
            {MOBILE_ICONS.map((app, i) => <AppCard key={app.alt} {...app} mirrored={i === MOBILE_ICONS.length - 1} />)}
          </div>
        </div>

        {/* Tablet logos — 7 + 6 grid, fixed-width centered (non-fluid). Narrow tablet uses smaller cards;
            min-height keeps the section height, so the swirls still line up */}
        <div className="hidden md:block xl:hidden mx-auto w-fit min-h-[244px]">
          <div className="relative z-20 grid grid-cols-7 gap-x-3 gap-y-5 lg:gap-x-5">
            {ICONS.map((app, i) => <AppCard key={app.alt} {...app} mirrored={i === ICONS.length - 1} />)}
          </div>
        </div>

        {/* Desktop logos — 7 + 6 left-aligned */}
        <div className="hidden xl:block xl:max-w-[1180px] xl:mx-auto">
          <div className="relative z-20 flex flex-wrap gap-5 mb-5">
            {DESKTOP_ROW1.map((app) => <AppCard key={app.alt} {...app} />)}
          </div>
          <div className="relative z-20 flex flex-wrap gap-5">
            {DESKTOP_ROW2.map((app, i) => <AppCard key={app.alt} {...app} mirrored={i === DESKTOP_ROW2.length - 1} />)}
          </div>
        </div>

      </div>
    </section>
  );
}
