import React from "react";
import StudioHero from "@/components/home/StudioHero";
import { Link } from "react-router-dom";
import PBSectionNav from "@/components/projectbuilderpage/PBSectionNav";
import PBWhatWeHandle from "@/components/projectbuilderpage/PBWhatWeHandle";
import PBBuilderFlow from "@/components/projectbuilderpage/PBBuilderFlow";
import PBHowItWorks from "@/components/projectbuilderpage/PBHowItWorks";
import PortfolioWalkthroughs from "@/components/portfolio/PortfolioWalkthroughs";
import FaqSection from "@/components/home/FaqSection";

export default function Home() {
  return (
    <div className="hrg-home bg-background">
      <StudioHero afterHero={
        <section id="publications" className="hrg-start" aria-labelledby="hrg-start-title">
          <div className="hrg-wrap hrg-start-panel">
            <div>
              <h2 id="hrg-start-title">Not sure where to start?</h2>
              <p>See what happens at each step, from checking what fits on your property to building it.</p>
            </div>
            <Link className="hrg-button hrg-button-primary hrg-start-link" to="/how-it-works">See how it works</Link>
          </div>
        </section>
      } />
      <PBSectionNav home />
      <PBBuilderFlow />
      <PortfolioWalkthroughs />
      <PBWhatWeHandle home />
      <PBHowItWorks />
      <FaqSection />
    </div>
  );
}
