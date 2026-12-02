import React from "react";
import PageHero from "@/components/shared/PageHero";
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
            {p.concept && <span className="mb-2 inline-block rounded bg-secondary px-2 py-1 text-xs font-semibold text-primary">Concept render</span>}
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
    <div className="bg-background min-h-screen">
      <PageHero
        breadcrumb="References"
        label="Our work"
        title={<>Our <em className="not-italic font-bold">prefab portfolio</em></>}
        subtitle="HRG coordinates design, approvals, materials and delivery. The owner directly hires a licensed general contractor for site construction and assembly under a separate agreement."
      />

      <PortfolioWalkthroughs showReferenceLink={false} />

      <section id="prefab-gallery" className="max-w-6xl mx-auto scroll-mt-24 px-4 sm:px-6 py-14 md:py-20">
        <h2 className="font-heading text-2xl md:text-3xl font-bold">ADUs, backyard studios and prefab homes</h2>
        <p className="mt-1 mb-6 text-foreground/65">Explore project photos and design ideas. Cards marked “Concept render” are illustrations, not completed projects.</p>
        <PhotoGrid photos={ADU_EXAMPLES} />
      </section>

      <CTASection label="Your project" title="Ready to see what fits your lot?" />
    </div>
  );
}
