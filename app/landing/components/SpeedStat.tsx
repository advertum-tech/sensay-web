import MotionImage from "./MotionImage";
import PromptRace from "./PromptRace";

export default function SpeedStat() {
  return (
    <section className="pt-10 pb-5 md:pt-12 md:pb-28 xl:pt-[98px] relative">

      {/* Mobile swirl — large arc, bottom end touches Typing card */}
      <MotionImage
        src="/landing-assets/worksIn-swirl-mobile-bottom.svg"
        alt=""
        width={206}
        height={1057}
        className="md:hidden absolute pointer-events-none max-[499px]:left-[133px] min-[500px]:left-[133px]"
        style={{ top: -436 }}
        aria-hidden="true"
      />

      {/* TABLET supplement — pixel-perfect 834px wrapper trick (same as HowItWorks) */}
      <div className="hidden md:block xl:hidden absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none" style={{ width: 834 }}>
        <p
          className="absolute font-['Inter',sans-serif] text-[16px] leading-[28px] uppercase text-black font-medium origin-top-left md:right-[107px] md:top-[145px] lg:right-[47px] lg:top-[155px]"
          style={{ width: 205, transform: 'rotate(5deg)' }}
        >
          <span className="font-bold">Your thoughts don&apos;t slow down for your fingers.</span> Neither should your messages.
        </p>
      </div>

      <div className="px-5 md:px-[50px] xl:px-16 max-w-[1680px] xl:max-w-screen-2xl mx-auto">

        {/* Heading */}
        <div className="mb-12 md:mb-16 xl:relative">
          <h2 className="font-['Inter',sans-serif] uppercase text-black text-[50px] md:text-[50px] xl:text-[100px] leading-[50px] md:leading-[50px] xl:leading-[80px] max-w-[282px] md:max-w-none md:max-lg:ml-[calc(50%-336px)] md:max-lg:max-w-[282px] lg:max-xl:ml-[calc(50%-423px)] lg:max-xl:max-w-[282px] xl:max-w-[778px]">
            <span className="font-normal">You type 40 words a minute.</span><br />
            <span className="font-bold">You speak 130.</span>
          </h2>
          {/* Mobile/tablet supplement */}
          <p className="mt-4 font-['Inter',sans-serif] text-[16px] leading-[28px] uppercase text-black font-medium max-w-[193px] md:hidden">
            <span className="font-bold">Your thoughts don&apos;t slow down for your fingers.</span> Neither should your messages.
          </p>
          {/* Desktop supplement — positioned per figma node 131:2802 */}
          <p
            className="hidden xl:block xl:absolute font-['Inter',sans-serif] xl:text-[16px] xl:leading-[28px] xl:uppercase xl:text-black xl:font-medium xl:origin-top-left"
            style={{ top: 149, right: 215, width: 280, transform: 'rotate(-6deg)' }}
          >
            <span className="font-bold">Your thoughts<br />don&apos;t slow down<br />for your fingers.</span><br />Neither should your messages.
          </p>
        </div>

        <PromptRace />

      </div>
    </section>
  );
}
