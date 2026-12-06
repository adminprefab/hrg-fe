import React from "react";
import { Examples, WorkIntro } from "@/components/experience/Experience";
import MotionWalkthrough from "@/components/home/MotionWalkthrough";
import "@/components/home/motion-home.css";
import PortfolioWalkthroughs from "@/components/portfolio/PortfolioWalkthroughs";
import CTASection from "@/components/shared/CTASection";
import { ADU_EXAMPLES } from "@/lib/references";

function PhotoGrid({ photos }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((p) => (
        <figure key={p.img} className="rounded-lg overflow-hidden bg-card border border-border">
          <img src={p.img} alt={p.caption} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover" />
          <figcaption className="px-4 py-4">
            <h3 className="font-heading text-lg font-bold">{p.caption}</h3>
            <p className="mt-1 text-sm leading-relaxed text-foreground/75">{p.description}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

// Public prefab work and conceptual examples.
export default function References() {
  return (
    <div className="hrgx-work-page bg-background min-h-screen">
      <WorkIntro />
      <Examples />
      <MotionWalkthrough />
      <section id="prefab-gallery" className="hrgx hrgx-block">
        <div className="hrgx-section-title"><div><p className="hrgx-label">Reference photography</p><h2>Details worth <em>looking at.</em></h2></div></div>
        <PhotoGrid photos={ADU_EXAMPLES.filter(p=>!p.concept)} />
      </section>
      <section className="hrgx hrgx-block">
        <div className="hrgx-section-title"><div><p className="hrgx-label">Design studies</p><h2>More ways to <em>make room.</em></h2></div><p>These are design ideas, not completed projects.</p></div>
        <PhotoGrid photos={ADU_EXAMPLES.filter(p=>p.concept)} />
        <a className="hrgx-link" href="/collection">Explore the full HRG catalogue</a>
      </section>
      <PortfolioWalkthroughs showReferenceLink={false} />

      <CTASection label="Your project" title="Ready to see what fits your lot?" />
    </div>
  );
}
