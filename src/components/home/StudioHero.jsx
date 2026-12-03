import React from "react";
import { ArrowUpRight } from "lucide-react";
import HeroFilm from "@/components/home/HeroFilm";

export default function StudioHero({ afterHero }) {
  return (
    <>
      <section className="hrg-hero" aria-labelledby="hrg-home-title">
        <div className="hrg-wrap hrg-hero-grid">
          <div className="hrg-hero-copy">
            <h1 id="hrg-home-title">America’s turnkey <em>prefab</em> building solution.</h1>
            <p className="hrg-hero-deck">Design it. Visualize it. Build it.</p>
          </div>
          <div className="hrg-hero-actions">
            <p className="hrg-hero-detail">Picture a backyard home for family. Explore a layout and see what it could cost.</p>
            <div className="hrg-button-row">
              <a href="#build" className="hrg-button hrg-button-primary">Build my project <ArrowUpRight size={17} aria-hidden="true" /></a>
              <a href="#virtual-build" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4">
                Preview in 3D
              </a>
            </div>
          </div>
          <figure className="hrg-hero-shot hrg-hero-film">
            <HeroFilm />
          </figure>
        </div>
      </section>
      {afterHero}
      <section aria-label="The HRG project model" className="hrg-specs">
        <dl className="hrg-wrap hrg-spec-grid">
          <div><dt>Prefab materials only · delivery separate</dt><dd>$100 <small>/ sq ft</small></dd></div>
          <div><dt>Two ways to work</dt><dd>Materials or coordinated</dd></div>
          <div><dt>Built on your property</dt><dd>Licensed contractor assembly</dd></div>
        </dl>
      </section>
    </>
  );
}
