import PromptRace from "./PromptRace";

export default function SpeedStat() {
  return (
    <section className="pt-[21px] pb-10 md:pt-4 md:pb-12 xl:pt-24 relative">

      {/* TABLET supplement — pixel-perfect 834px wrapper trick (same as HowItWorks) */}
      <div className="hidden md:block xl:hidden absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none" style={{ width: 834 }}>
        <p
          className="absolute font-['Inter',sans-serif] text-[16px] leading-[28px] uppercase text-black font-medium origin-top-left md:right-[154px] md:top-[45px] lg:right-[73px]"
          style={{ width: 220, transform: 'rotate(5deg)' }}
        >
          <span className="font-bold">Your thoughts don&apos;t slow down for your fingers.</span> Neither should your messages.
        </p>
      </div>

      <div className="px-5 md:px-[50px] xl:px-16 max-w-[1680px] xl:max-w-screen-2xl mx-auto">

        {/* Heading */}
        <div className="mb-12 md:mb-16">
          <h2 className="font-['Inter',sans-serif] uppercase text-black text-[50px] md:text-[50px] xl:text-[100px] leading-[50px] md:leading-[50px] xl:leading-[80px] max-w-[282px] md:max-w-none md:max-lg:ml-[calc(50%-336px)] md:max-lg:max-w-[282px] lg:max-xl:ml-[calc(50%-423px)] lg:max-xl:max-w-[282px] xl:max-w-[778px]">
            <span className="font-normal">You type <br className="hidden xl:inline" />40 words <br className="hidden xl:inline" />a minute.</span><br />
            <span className="font-bold">You speak 130.</span>
          </h2>
          {/* Mobile/tablet supplement */}
          <p className="mt-4 font-['Inter',sans-serif] text-[16px] leading-[28px] uppercase text-black font-medium max-w-[193px] md:hidden">
            <span className="font-bold">Your thoughts don&apos;t slow down for your fingers.</span> Neither should your messages.
          </p>
        </div>

        <PromptRace />

      </div>
    </section>
  );
}
