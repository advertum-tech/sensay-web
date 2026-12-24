import SensayDot from "./SensayDot";
import AnimatedSensayLogoHover from "./AnimatedSensayLogoHover";

const TYPING_STEPS = [
  "Hunt for the right words",
  "Fix the typo",
  "Re-read",
  "Edit again",
  "Send 3 minutes later (something shorter than what you actually meant)",
];

const SPEAKING_STEPS = [
  "Say exactly what you mean",
  "Sensay cleans it up",
  "Done in the time it took to unlock your phone",
];

function StepFlow({ steps, arrowColor }: { steps: string[]; arrowColor: string }) {
  return (
    <span className="flex flex-col">
      {steps.map((step, i) => (
        <span key={i}>
          {i > 0 && (
            <span className="mr-2 font-bold" style={{ color: arrowColor }}>→</span>
          )}
          {step}
        </span>
      ))}
    </span>
  );
}

// Two boxes side by side, constrained to the 1180px sub-grid.
export default function TypingSteps() {
  return (
    <div className="relative z-20 flex flex-col md:flex-row gap-5 md:max-w-[1180px] md:mx-auto">

      {/* Typing box (tail at bottom-LEFT, beige) */}
      <div className="relative flex-1 bg-[#bfb9ac] rounded-[20px] p-6 md:p-8 max-[499px]:mr-[50px] min-[500px]:mr-[100px] md:mr-0">
        <img src="/landing-assets/card-tail.svg" alt="" width={25} height={16} className="absolute bottom-0 -left-[10px] pointer-events-none" />
        <div className="flex items-center gap-3 mb-4">
          <SensayDot cutoutColor="#bfb9ac" pulse={false} solid />
          <p className="font-['Inter',sans-serif] font-bold text-[16px] leading-none uppercase text-white">Typing</p>
        </div>
        <p className="font-['Inter',sans-serif] text-[16px] text-black leading-[28px]">
          <StepFlow steps={TYPING_STEPS} arrowColor="#FF4122" />
        </p>
      </div>

      {/* Speaking with Sensay box (mirrored: tail at bottom-RIGHT, orange + white logo top-right) */}
      <div className="relative flex-1 bg-[#FF4122] rounded-[20px] p-6 md:p-8 max-[499px]:ml-[50px] min-[500px]:ml-[100px] md:ml-0">
        <img src="/landing-assets/card-tail-orange.svg" alt="" width={25} height={16} className="absolute bottom-0 -right-[10px] pointer-events-none -scale-x-100" />
        <AnimatedSensayLogoHover width={41} height={40} className="absolute top-5 right-5 md:top-6 md:right-6" />
        <div className="flex items-center gap-3 mb-4 max-[499px]:pr-[44px]">
          <SensayDot cutoutColor="#FF4122" />
          <p className="font-['Inter',sans-serif] font-bold text-[16px] leading-none uppercase text-white">Speaking with Sensay</p>
        </div>
        <p className="font-['Inter',sans-serif] text-[16px] text-white leading-[28px]">
          <StepFlow steps={SPEAKING_STEPS} arrowColor="#ffffff" />
        </p>
      </div>

    </div>
  );
}
