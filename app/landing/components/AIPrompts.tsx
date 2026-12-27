import MotionImage from "./MotionImage";
import DesktopHeroImage from "./DesktopHeroImage";
import TypingSteps from "./TypingSteps";

// The badge strokes shed crumbs like the hero badge. Their moving SVGs have 30 extra units below
// the stroke for the falling crumbs, hence the taller motion-safe heights.
export default function AIPrompts() {
  return (
    <section className="pt-6 pb-12 md:pt-24 md:pb-16 relative">

      {/* Mobile swirl 1 — right edge */}
      <MotionImage
        src="/landing-assets/swirl-aiprompts-mobile.svg"
        alt=""
        width={33}
        height={229}
        className="md:hidden absolute pointer-events-none max-[499px]:-top-[47px] min-[500px]:top-[-143px] max-[499px]:left-[265px] min-[500px]:left-[295px]"
        aria-hidden="true"
      />

      {/* Mobile swirl 2 — centre, with loop */}
      <MotionImage
        src="/landing-assets/swirl-aiprompts-mobile-2.svg"
        alt=""
        width={135}
        height={269}
        className="md:hidden absolute pointer-events-none max-[499px]:top-[410px] min-[500px]:top-[250px] max-[499px]:left-[204px] min-[500px]:left-[234px]"
        aria-hidden="true"
      />

      {/* TABLET — pixel-perfect 834px wrapper, figma 261:60 (badges + swirl + supplement) */}
      <div className="hidden md:block xl:hidden absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none" style={{ width: 834 }}>
        {/* For AI power badge — figma 261:526 */}
        <div className="absolute origin-top-left" style={{ left: 80, top: 31, transform: 'rotate(-5deg)' }}>
          <MotionImage src="/landing-assets/for-ai-power-bg-desktop.svg" alt="" width={135} height={41} className="absolute pointer-events-none max-w-none h-[41px] motion-safe:h-[68.2px] -scale-x-100" style={{ left: -6, top: -2 }} />
          <p className="relative font-['Inter',sans-serif] font-bold text-[16px] uppercase text-[#79736d] whitespace-nowrap">For <span className="text-coral">AI</span> power</p>
        </div>
        {/* users badge — figma 261:529 */}
        <div className="absolute origin-top-left" style={{ left: 173, top: 44, transform: 'rotate(-5deg)' }}>
          <MotionImage src="/landing-assets/users-bg-desktop.svg" alt="" width={68} height={41} className="absolute pointer-events-none max-w-none h-[41px] motion-safe:h-[68.3px] -scale-x-100" style={{ left: -3, top: -2 }} />
          <p className="relative font-['Inter',sans-serif] font-bold text-[16px] uppercase text-[#79736d] whitespace-nowrap">users</p>
        </div>
        {/* Section-local dotted swirl — figma 261:738 */}
        <MotionImage
          src="/landing-assets/aiprompts-swirl.svg"
          alt=""
          width={293}
          height={287}
          className="absolute pointer-events-none"
          style={{ left: 452, top: 51 }}
        />
        {/* Supplement in swirl loop — figma 261:523 */}
        <p
          className="absolute origin-top-left font-['Inter',sans-serif] text-[16px] leading-[28px] uppercase text-black font-medium"
          style={{ left: 502, top: 110, width: 207, transform: 'rotate(-5deg)' }}
        >
          <span>When you type a prompt, you cut corners. When you speak, you explain. </span><span className="font-bold">Better input, better output — every time.</span>
        </p>
      </div>

      <div className="px-5 md:px-[50px] xl:px-16 max-w-[1680px] xl:max-w-screen-2xl mx-auto">

        {/* Heading + paint-splash badges (xl only) */}
        <div className="mb-6 md:mb-16">

          {/* Mobile "For AI power users" badge */}
          <div className="md:hidden relative w-[170px] h-[55px] mb-4">
            <div className="absolute origin-top-left" style={{ left: 0, top: 0, transform: 'rotate(-5deg)' }}>
              <MotionImage src="/landing-assets/for-ai-power-bg-desktop.svg" alt="" width={135} height={41} className="absolute pointer-events-none max-w-none h-[41px] motion-safe:h-[68.2px] -scale-x-100" style={{ left: -6, top: -2 }} />
              <p className="relative font-['Inter',sans-serif] font-bold text-[16px] uppercase text-[#79736d] whitespace-nowrap">For <span className="text-coral">AI</span> power</p>
            </div>
            <div className="absolute origin-top-left" style={{ left: 90, top: 13, transform: 'rotate(-5deg)' }}>
              <MotionImage src="/landing-assets/users-bg-desktop.svg" alt="" width={68} height={41} className="absolute pointer-events-none max-w-none h-[41px] motion-safe:h-[68.3px] -scale-x-100" style={{ left: -3, top: -2 }} />
              <p className="relative font-['Inter',sans-serif] font-bold text-[16px] uppercase text-[#79736d] whitespace-nowrap">users</p>
            </div>
          </div>

          {/* "For AI power" / "users" paint-splash badges — figma 137:2896, 137:2899 (rotated +5°, paint mirrored) */}
          <div className="hidden xl:block xl:relative xl:w-[260px] xl:h-[80px] xl:mb-2">
            {/* For AI power */}
            <div className="absolute origin-top-left" style={{ left: 0, top: 0, transform: 'rotate(-5deg)' }}>
              <MotionImage src="/landing-assets/for-ai-power-bg-desktop.svg" alt="" width={162} height={50} className="absolute pointer-events-none max-w-none h-[50px] motion-safe:h-[83.2px] -scale-x-100" style={{ left: -7, top: -2 }} />
              <p className="relative font-['Inter',sans-serif] font-bold text-[16px] xl:text-[20px] uppercase text-[#79736d] whitespace-nowrap">For <span className="text-coral">AI</span> power</p>
            </div>
            {/* users — slightly right and below */}
            <div className="absolute origin-top-left" style={{ left: 115, top: 13, transform: 'rotate(-5deg)' }}>
              <MotionImage src="/landing-assets/users-bg-desktop.svg" alt="" width={85} height={50} className="absolute pointer-events-none max-w-none h-[50px] motion-safe:h-[83.2px] -scale-x-100" style={{ left: -4, top: -2 }} />
              <p className="relative font-['Inter',sans-serif] font-bold text-[16px] xl:text-[20px] uppercase text-[#79736d] whitespace-nowrap">users</p>
            </div>
          </div>
          <div className="xl:relative">
            {/* xl: section-local dotted swirl — figma 137:2960 */}
            <DesktopHeroImage
              src="/landing-assets/aiprompts-swirl.svg"
              motionSrc="/landing-assets/aiprompts-swirl-motion.svg"
              alt=""
              width={343}
              height={335}
              className="hidden xl:block xl:absolute pointer-events-none xl:right-[150px] min-[1500px]:!right-[215px]"
              style={{ top: 0 }}
            />

            <h2 className="font-['Inter',sans-serif] uppercase text-black text-[50px] leading-[50px] xl:text-[100px] xl:leading-[80px] max-[499px]:max-w-[282px] md:max-lg:ml-[calc(50%-336px)] lg:max-xl:ml-[calc(50%-423px)] md:max-w-[352px] xl:max-w-[776px]">
              <span className="font-normal">Your AI gets smarter </span>
              <span className="hidden min-[500px]:inline md:hidden"> </span>
              <span className="font-bold">when you{" "}<br className="max-[499px]:block hidden" />stop typing to it.</span>
            </h2>

            {/* Mobile-only supplement (tablet supplement lives in 834-wrapper above) */}
            <p className="mt-4 font-['Inter',sans-serif] text-[16px] leading-[28px] uppercase text-black max-w-[193px] md:hidden">
              <span className="font-medium">When you type a prompt, you cut corners. When you speak, you explain. </span><span className="font-bold">Better input, better output — every time.</span>
            </p>

            {/* Desktop supplement — positioned per figma node 137:2893 */}
            <p
              className="hidden xl:block xl:absolute font-['Inter',sans-serif] xl:text-[16px] xl:leading-[28px] xl:uppercase
               xl:text-black xl:font-medium xl:origin-top-left xl:right-[210px] xl:top-[96px] min-[1500px]:!right-[271px] min-[1500px]:!top-[96px]"
              style={{ width: 207, transform: 'rotate(-5deg)' }}
            >
              When you type a prompt, you cut corners. When you speak, you explain. <span className="font-bold">Better input, better output — every time.</span>
            </p>
          </div>
        </div>

        <TypingSteps />

      </div>
    </section>
  );
}
