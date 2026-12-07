import React from "react";
import StudioHero from "@/components/home/StudioHero";
import BuildStory from "@/components/home/BuildStory";
import { Examples, HomeQuickStart, ProjectTrackingSample } from "@/components/experience/Experience";
import { Link } from "react-router-dom";
import PBSectionNav from "@/components/projectbuilderpage/PBSectionNav";
import PBWhatWeHandle from "@/components/projectbuilderpage/PBWhatWeHandle";
import AdvancedBuilder from "@/components/projectbuilderpage/AdvancedBuilder";
import QuoteCart from "@/components/projectbuilderpage/QuoteCart";
import PBHowItWorks from "@/components/projectbuilderpage/PBHowItWorks";
import { pressCoverage } from "@/lib/pressCoverage";
import FaqSection from "@/components/home/FaqSection";

export default function Home() {
  return (
    <div className="hrg-home hrgx-home bg-background">
      <StudioHero afterHero={
        <>
          <Examples featured />
          <HomeQuickStart />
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
      <QuoteCart />
      <AdvancedBuilder guided />
      <ProjectTrackingSample />
      <section id="builders" className="hrgx hrgx-block">
        <p className="hrgx-label">For builders</p><h2>Materials priced <em>to your plans.</em></h2>
        <p>Already have drawings? Get a prefab materials package priced to the set you’re building from.</p>
        <Link className="hrgx-link" to="/build-package">Explore the HRG Build Package</Link>
      </section>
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
