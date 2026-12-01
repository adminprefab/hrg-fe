import React from "react";
import StudioHero from "@/components/home/StudioHero";
import PublicationCarousel from "@/components/home/PublicationCarousel";
import PBSectionNav from "@/components/projectbuilderpage/PBSectionNav";
import PBWhatWeHandle from "@/components/projectbuilderpage/PBWhatWeHandle";
import PBBuilderFlow from "@/components/projectbuilderpage/PBBuilderFlow";
import PBHowItWorks from "@/components/projectbuilderpage/PBHowItWorks";
import PortfolioWalkthroughs from "@/components/portfolio/PortfolioWalkthroughs";
import FaqSection from "@/components/home/FaqSection";

export default function Home() {
  return (
    <div className="hrg-home bg-background">
      <StudioHero afterHero={<PublicationCarousel />} />
      <PBSectionNav home />
      <PBBuilderFlow />
      <PortfolioWalkthroughs />
      <PBWhatWeHandle />
      <PBHowItWorks />
      <FaqSection />
    </div>
  );
}
