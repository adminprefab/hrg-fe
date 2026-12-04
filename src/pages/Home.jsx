import React from "react";
import StudioHero from "@/components/home/StudioHero";
import MotionWalkthrough from "@/components/home/MotionWalkthrough";
import BuildStory from "@/components/home/BuildStory";
import MotionGallery from "@/components/home/MotionGallery";
import { Link } from "react-router-dom";
import PBSectionNav from "@/components/projectbuilderpage/PBSectionNav";
import PBWhatWeHandle from "@/components/projectbuilderpage/PBWhatWeHandle";
import AdvancedBuilder from "@/components/projectbuilderpage/AdvancedBuilder";
import QuoteCart from "@/components/projectbuilderpage/QuoteCart";
import PBHowItWorks from "@/components/projectbuilderpage/PBHowItWorks";
import PortfolioWalkthroughs from "@/components/portfolio/PortfolioWalkthroughs";
import { pressCoverage } from "@/lib/pressCoverage";
import FaqSection from "@/components/home/FaqSection";

export default function Home() {
  return (
    <div className="hrg-home bg-background">
      <StudioHero afterHero={
        <>
          <MotionWalkthrough />
          <BuildStory />
          <div className="hrg-project-preview">
            {pressCoverage.length > 0 && (
              <nav aria-label="Published coverage" className="hrg-wrap hrg-project-press">
                <span>In the press</span>
                {pressCoverage.map(({ outlet, headline, url, sponsored }) => (
                  <a key={url} href={url} aria-label={`${outlet}: ${headline}${sponsored ? " (sponsored)" : ""}`}>
                    {outlet}{sponsored && " (sponsored)"}
                  </a>
                ))}
              </nav>
            )}
          </div>
        </>
      } />
      <PBSectionNav home />
      <MotionGallery />
      <QuoteCart />
      <AdvancedBuilder guided />
      <PortfolioWalkthroughs />
      <section id="publications" className="hrg-start" aria-labelledby="hrg-start-title">
        <div className="hrg-wrap hrg-start-panel">
          <div>
            <h2 id="hrg-start-title">Not sure where to start?</h2>
            <p>See what happens at each step, from checking what fits on your property to building it.</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link className="hrg-button hrg-button-outline hrg-start-link" to="/how-it-works">See how it works</Link>
            <Link className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4" to="/guides/prefab-adu-cost">What does a backyard home cost?</Link>
            <Link className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4" to="/guides">Planning guides by area</Link>
          </div>
        </div>
      </section>
      <PBWhatWeHandle home />
      <PBHowItWorks />
      <FaqSection />
    </div>
  );
}
