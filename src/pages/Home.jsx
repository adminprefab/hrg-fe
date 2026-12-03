import React from "react";
import StudioHero from "@/components/home/StudioHero";
import { Link } from "react-router-dom";
import PBSectionNav from "@/components/projectbuilderpage/PBSectionNav";
import PBWhatWeHandle from "@/components/projectbuilderpage/PBWhatWeHandle";
import PBBuilderFlow from "@/components/projectbuilderpage/PBBuilderFlow";
import PBHowItWorks from "@/components/projectbuilderpage/PBHowItWorks";
import PortfolioWalkthroughs from "@/components/portfolio/PortfolioWalkthroughs";
import { ADU_EXAMPLES } from "@/lib/references";
import FaqSection from "@/components/home/FaqSection";

const featuredProject = ADU_EXAMPLES[1];

export default function Home() {
  return (
    <div className="hrg-home bg-background">
      <StudioHero afterHero={
        <section className="hrg-project-preview" aria-label="Featured project">
          <figure className="hrg-wrap">
            <img
              src={featuredProject.img}
              srcSet={`/references/adu-deck-560.webp 560w, ${featuredProject.img} 1000w`}
              sizes="(max-width: 700px) calc(100vw - 36px), (max-width: 1050px) calc(100vw - 48px), min(calc(100vw - 88px), 1320px)"
              alt={featuredProject.caption}
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <span>{featuredProject.caption}</span>
              <a href="#portfolio">Explore our work</a>
            </figcaption>
          </figure>
        </section>
      } />
      <PBSectionNav home />
      <PBBuilderFlow />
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
