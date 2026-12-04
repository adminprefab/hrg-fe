import React from "react";
import StudioHero from "@/components/home/StudioHero";
import MotionWalkthrough from "@/components/home/MotionWalkthrough";
import MotionChapters from "@/components/home/MotionChapters";
import MotionGallery from "@/components/home/MotionGallery";
import { Link } from "react-router-dom";
import PBSectionNav from "@/components/projectbuilderpage/PBSectionNav";
import PBWhatWeHandle from "@/components/projectbuilderpage/PBWhatWeHandle";
import PBBuilderFlow from "@/components/projectbuilderpage/PBBuilderFlow";
import PBHowItWorks from "@/components/projectbuilderpage/PBHowItWorks";
import PortfolioWalkthroughs from "@/components/portfolio/PortfolioWalkthroughs";
import { pressCoverage } from "@/lib/pressCoverage";
import { ADU_EXAMPLES } from "@/lib/references";
import FaqSection from "@/components/home/FaqSection";

const featuredProject = ADU_EXAMPLES[1];

export default function Home() {
  return (
    <div className="hrg-home bg-background">
      <StudioHero afterHero={
        <>
          <MotionWalkthrough />
          <section className="hrg-project-preview" aria-label="Featured architectural reference">
            <figure className="hrg-wrap">
              <img
                src={featuredProject.img}
                srcSet={`/references/adu-deck-560.webp 560w, ${featuredProject.img} 1000w`}
                sizes="(max-width: 700px) calc(100vw - 36px), (max-width: 1408px) 48vw, 650px"
                width="1000"
                height="800"
                alt={featuredProject.caption}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span className="hrg-kicker">Architectural reference</span>
                <h2>{featuredProject.caption}</h2>
                <p>{featuredProject.description}</p>
                <a href="#portfolio">Explore our work</a>
              </figcaption>
            </figure>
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
          </section>
        </>
      } />
      <PBSectionNav home />
      <PBBuilderFlow guided />
      <MotionChapters />
      <MotionGallery />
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
