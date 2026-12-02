import React from "react";
import PageHero from "@/components/shared/PageHero";
import PortfolioWalkthroughs from "@/components/portfolio/PortfolioWalkthroughs";
import CTASection from "@/components/shared/CTASection";
import { ADU_PHOTOS } from "@/lib/references";

function PhotoGrid({ photos }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((p) => (
        <figure key={p.img} className="rounded-lg overflow-hidden bg-card border border-border">
          <img src={p.img} alt={p.caption} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover" />
          <figcaption className="px-4 py-3 text-sm text-foreground/70">{p.caption}</figcaption>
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

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 md:py-20">
        <h2 className="font-heading text-2xl md:text-3xl font-bold">ADUs and backyard units</h2>
        <p className="mt-1 mb-6 text-foreground/65">Take a closer look at backyard units, studios, and on-site assembly. Owners hire their own licensed general contractor for construction.</p>
        <PhotoGrid photos={ADU_PHOTOS} />
      </section>

      <CTASection label="Your project" title="Ready to see what fits your lot?" />
    </div>
  );
}
