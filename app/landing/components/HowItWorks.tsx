export default function HowItWorks() {
  return (
    // The tall top padding from md up leaves room for the whole loop of the dashed line above the cards
    <section className="pt-10 pb-5 md:pt-[148px] md:pb-28 xl:pt-[176px] relative">

      <div className="hidden md:block xl:hidden absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none" style={{ width: 834 }}>
        <p
          className="absolute font-['Inter',sans-serif] text-[16px] leading-[28px] uppercase text-black font-medium md:left-[620px] lg:left-[670px]"
          // left/top is the centre of the loop
          style={{ top: 220, width: 205, transform: 'translate(-50%, -50%) rotate(5deg)' }}
        >
          <span className="font-bold">No account. No email.</span> You already know how to use it.
        </p>
      </div>

      <div className="px-5 md:px-[50px] xl:px-16 max-w-[1680px] xl:max-w-screen-2xl mx-auto">

        {/* Heading */}
        <div className="mb-6 md:mb-16 relative">
<h2 id="how-it-works" className="scroll-mt-[80px] md:scroll-mt-[120px] font-['Inter',sans-serif] uppercase text-black text-[50px] leading-[50px] max-w-[319px] md:text-[50px] md:leading-[50px] md:max-lg:ml-[calc(50%-336px)] md:max-lg:max-w-[673px] lg:max-xl:ml-[calc(50%-423px)] lg:max-xl:max-w-[847px] xl:text-[100px] xl:leading-[80px] xl:max-w-[778px]">
            <span className="font-normal">Three<br className="hidden md:inline xl:hidden" /> seconds,<br className="hidden md:inline xl:hidden" /> </span><span className="font-bold">start to<br className="hidden md:inline xl:hidden" /> finish.</span>
          </h2>
          {/* Mobile-only supplement (normal flow) */}
          <p className="mt-4 font-['Inter',sans-serif] text-[16px] leading-[28px] uppercase font-medium text-black max-w-[230px] md:hidden">
            <span className="font-bold">No account. No email.</span><br />You already know how to use it.
          </p>
          {/* Desktop supplement: sits inside the lower loop of the dashed line */}
          <p
            className="hidden xl:block absolute font-['Inter',sans-serif] text-[16px] leading-[28px] uppercase text-black font-medium w-max"
            style={{ top: 129, left: 'calc(100% - 371px)', transform: 'translate(-50%, -50%) rotate(-6deg)' }}
          >
            <span className="font-bold">No account.<br />No email.</span><br />You already know<br />how to use it.
          </p>
        </div>

        {/* 3 step cards — equal heights via uniform min-h on mobile; md+ row-flex
            stretches them naturally to the tallest. */}
        <div className="relative z-20 flex flex-col gap-[10px] md:flex-row md:gap-5 md:max-w-[1180px] md:mx-auto">

          {/* Step 1 — Tap and talk */}
          <div className="flex flex-col max-[399px]:mr-[50px] min-[400px]:mr-[100px] md:flex-1 md:mr-0">
            <div className="flex-1 relative bg-[#bfb9ac] rounded-[20px] p-6 md:p-7 min-h-[290px] md:min-h-[240px]">
              <img src="/landing-assets/card-tail.svg" alt="" width={25} height={16} className="absolute bottom-0 -left-[10px] pointer-events-none" />
              <div className="relative w-[55px] h-[55px] mb-5">
                <span className="absolute inset-0 rounded-full bg-[#E3DAD0] animate-step-pulse" style={{ animationDelay: '0s' }} />
                <img src="/landing-assets/step-icon-mic.svg" alt="" width={55} height={55} className="relative block" />
              </div>
              <p className="font-['Inter',sans-serif] font-bold text-[16px] leading-[28px] uppercase text-[#E3DAD0] xl:text-[#F0ECE3] mb-3">Tap and talk</p>
              <p className="font-['Inter',sans-serif] text-[16px] text-[#2f2f2f] leading-[28px]">Open Sensay, tap the mic. Speak the way you'd say it to someone in the room.</p>
            </div>
          </div>

          {/* Step 2 — Sensay cleans it */}
          <div className="flex flex-col max-[399px]:ml-[50px] min-[400px]:ml-[100px] md:flex-1 md:ml-0">
            <div className="flex-1 relative bg-[#bfb9ac] rounded-[20px] p-6 md:p-7 min-h-[290px] md:min-h-[240px]">
              <img src="/landing-assets/card-tail.svg" alt="" width={25} height={16} className="absolute bottom-0 -right-[10px] -scale-x-100 md:right-auto md:-left-[10px] md:scale-x-100 pointer-events-none" />
              <div className="relative w-[55px] h-[55px] mb-5">
                <span className="absolute inset-0 rounded-full bg-[#E3DAD0] animate-step-pulse" style={{ animationDelay: '1s' }} />
                <img src="/landing-assets/step-icon-check.svg" alt="" width={55} height={55} className="relative block" />
              </div>
              <p className="font-['Inter',sans-serif] font-bold text-[16px] leading-[28px] uppercase text-[#E3DAD0] xl:text-[#F0ECE3] mb-3">Sensay cleans it</p>
              <p className="font-['Inter',sans-serif] text-[16px] text-[#2f2f2f] leading-[28px]">Filler words, pauses, and "um"s — gone. Grammar fixed. Register matched to where it's going.</p>
            </div>
          </div>

          {/* Step 3 — Text appears */}
          <div className="flex flex-col max-[399px]:mr-[50px] min-[400px]:mr-[100px] md:flex-1 md:mr-0">
            <div className="flex-1 relative bg-[#bfb9ac] rounded-[20px] p-6 md:p-7 min-h-[290px] md:min-h-[240px]">
              <img src="/landing-assets/card-tail.svg" alt="" width={25} height={16} className="absolute bottom-0 -left-[10px] md:left-auto md:-right-[10px] md:-scale-x-100 pointer-events-none" />
              <div className="relative w-[55px] h-[55px] mb-5">
                <span className="absolute inset-0 rounded-full bg-[#E3DAD0] animate-step-pulse" style={{ animationDelay: '2s' }} />
                <img src="/landing-assets/step-icon-text.svg" alt="" width={55} height={55} className="relative block" />
              </div>
              <p className="font-['Inter',sans-serif] font-bold text-[16px] leading-[28px] uppercase text-[#E3DAD0] xl:text-[#F0ECE3] mb-3">Text appears</p>
              <p className="font-['Inter',sans-serif] text-[16px] text-[#2f2f2f] leading-[28px]">In your email, Slack, WhatsApp, Notion — wherever your cursor is. Paste nothing. Done.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
