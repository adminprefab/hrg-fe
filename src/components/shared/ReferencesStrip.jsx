import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ADU_PHOTOS, ESTATE_PHOTOS, STATS } from "@/lib/references";

const portfolioPhotos = [
  ADU_PHOTOS[1], ESTATE_PHOTOS[2], ESTATE_PHOTOS[0],
  ADU_PHOTOS[2], ESTATE_PHOTOS[3], ADU_PHOTOS[0],
  ADU_PHOTOS[3], ESTATE_PHOTOS[4], ADU_PHOTOS[4],
  ESTATE_PHOTOS[1], ADU_PHOTOS[6], ESTATE_PHOTOS[5], ADU_PHOTOS[5],
];

// A short look at HRG's finished work for the catalogue pages, linking to /references.
export default function ReferencesStrip({ className = "" }) {
  return (
    <section className={className} aria-labelledby="references-strip">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="references-strip" className="font-heading text-2xl md:text-3xl font-bold">
            Our project portfolio
          </h2>
          <p className="mt-1 text-foreground/65">
            {STATS[0].stat} referenced projects · {STATS[1].stat} units across the portfolio · references you can call.
          </p>
        </div>
        <Link
          to="/references"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary hover:underline"
        >
          See our work
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-5 -mx-4 px-4 sm:mx-0 sm:px-0 flex gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory sm:grid sm:grid-cols-4">
        {portfolioPhotos.map((p) => (
          <Link key={p.img} to="/references" className="snap-start shrink-0 w-[70%] sm:w-auto rounded-lg overflow-hidden border border-border bg-card">
            <img src={p.img} alt={p.caption} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover" />
            <span className="block px-3 py-2 text-xs text-foreground/65">{p.caption}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
