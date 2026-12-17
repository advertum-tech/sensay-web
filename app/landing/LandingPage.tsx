import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import WorksIn from "./components/WorksIn";
import SpeedStat from "./components/SpeedStat";
import UseCases from "./components/UseCases";
import AIPrompts from "./components/AIPrompts";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Pricing from "./components/Pricing";
import FinalCTA from "./components/FinalCTA";
import LandingHeader from "./components/LandingHeader";

export default function LandingPage({ videoSrc }: { videoSrc: string }) {
  return (
    <div className="overflow-x-clip bg-sand">

      <LandingHeader />

      <Hero videoSrc={videoSrc} />
      <HowItWorks />
      <WorksIn />
      <SpeedStat />
      <UseCases />
      <AIPrompts />
      <Testimonials />
      <FAQ />
      <Pricing />
      <FinalCTA />

    </div>
  );
}
