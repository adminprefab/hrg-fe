import React from "react";
import { ArrowUpRight, ArrowDown, Box } from "lucide-react";
import { Link } from "react-router-dom";

export default function StudioHero({ afterHero }) {
  return (
    <>
      <section className="hrg-hero" aria-labelledby="hrg-home-title">
        <div className="hrg-wrap hrg-hero-grid">
          <div className="hrg-hero-copy">
            <p className="hrg-kicker"><span />THE PREFAB BUILDING SYSTEM</p>
            <h1 id="hrg-home-title">America’s turnkey <em>prefab</em> building solution.</h1>
            <p className="hrg-hero-deck">Design it. Visualize it. Build it.</p>
            <p className="hrg-hero-detail">Plan a backyard home for family, a guest house, or an addition. Explore a free conceptual 3D preview and see what your project could cost.</p>
            <div className="hrg-button-row">
              <a href="#build" className="hrg-button hrg-button-primary">See what it could cost <ArrowUpRight size={17} aria-hidden="true" /></a>
              <a href="#portfolio" className="hrg-button hrg-button-outline">Explore our work <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
            <Link to="/project-builder#virtual-build" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4">
              <Box size={17} aria-hidden="true" /> Try HRG Virtual Build
            </Link>
          </div>
          <figure className="hrg-hero-shot">
            <img src="/assets/hero.webp" width="1536" height="1024" fetchPriority="high" alt="Modern backyard studio with full-height sliding glass and a gravel terrace" />
            <figcaption><span>01 / PANELIZED PREFAB</span><span>BACKYARD STUDIO</span></figcaption>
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
