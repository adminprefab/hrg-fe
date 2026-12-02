import React, { lazy, Suspense, useState } from "react";
import { ArrowDownRight, ArrowLeft, ArrowRight, Box } from "lucide-react";
import { Link } from "react-router-dom";
import { ADU_EXAMPLES } from "@/lib/references";
import "./portfolio.css";

const ConceptScene = lazy(() => import("./ConceptScene"));
const tours = [
  {
    name: "Backyard living",
    stops: [2, 1, 0, 3, 5, 6, 4].map(index => ADU_EXAMPLES[index]),
  },
];

export default function PortfolioWalkthroughs({ showReferenceLink = true }) {
  const [tour, setTour] = useState(0);
  const [stop, setStop] = useState(0);
  const active = tours[tour];
  const total = active?.stops.length;
  const current = active?.stops[stop];
  const selectTour = (next) => { setTour(next); setStop(0); };
  const step = (delta) => setStop((index) => (index + delta + total) % total);

  return (
    <section className="hrg-tours" id="portfolio" aria-label="Portfolio walkthroughs">
      <div className="hrg-tours__inner">
        <div className="hrg-tours__header">
          <div>
            <p className="hrg-tours__eyebrow"><ArrowDownRight size={15} aria-hidden="true" /> Our work</p>
            <h2>Look around.</h2>
            <p>Explore ADUs and backyard studios, try a sample 3D concept, or start a free conceptual preview of your own home.</p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            <Link className="hrg-tours__link" to="/project-builder#virtual-build">Create my 3D preview <ArrowRight size={16} aria-hidden="true" /></Link>
            {showReferenceLink && <Link className="hrg-tours__link" to="/references">View the full portfolio <ArrowRight size={16} aria-hidden="true" /></Link>}
          </div>
        </div>
        <div className="hrg-tours__choices" role="group" aria-label="Choose a walkthrough">
          {tours.map(({ name }, index) => <button key={name} type="button" aria-pressed={tour === index} onClick={() => selectTour(index)}>{name}</button>)}
          <button type="button" aria-pressed={tour === tours.length} onClick={() => selectTour(tours.length)}><Box size={16} aria-hidden="true" /> Sample 3D studio</button>
        </div>
        {active ? (
          <div className="hrg-tours__frame">
            <figure className="hrg-tours__shot">
              <img src={current.img} alt={current.caption} loading="lazy" decoding="async" />
            </figure>
            <div className="hrg-tours__description">
              <div aria-live="polite" aria-atomic="true">
                <p className="hrg-tours__kind">{current.concept ? "Concept render · Illustrative design" : "Project photo"}</p>
                <p className="hrg-tours__counter">{String(stop + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</p>
                <h3>{current.caption}</h3>
                <p>{current.description}</p>
              </div>
              <div className="hrg-tours__controls" role="group" aria-label="Photo stops">
                <button type="button" aria-label="Previous photo stop" onClick={() => step(-1)}><ArrowLeft size={20} aria-hidden="true" /></button>
                <button type="button" aria-label="Next photo stop" onClick={() => step(1)}><ArrowRight size={20} aria-hidden="true" /></button>
              </div>
            </div>
          </div>
        ) : (
          <Suspense fallback={<p className="hrg-tours__loading" role="status">Loading 3D concept…</p>}>
            <ConceptScene />
          </Suspense>
        )}
      </div>
    </section>
  );
}
