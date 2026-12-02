import React, { lazy, Suspense, useState } from "react";
import { ArrowDownRight, ArrowLeft, ArrowRight, Box } from "lucide-react";
import { Link } from "react-router-dom";
import { ADU_PHOTOS, ESTATE_PHOTOS } from "@/lib/references";
import "./portfolio.css";

const ConceptScene = lazy(() => import("./ConceptScene"));
const tours = [
  {
    name: "Backyard living",
    kind: "Portfolio photo tour · Multiple projects",
    stops: [
      [ADU_PHOTOS[2], "Vertical siding and a cedar entry give this smaller structure its own character."],
      [ADU_PHOTOS[1], "The covered deck extends the living area outdoors. Full-width glazing keeps the interior connected to the deck."],
      [ADU_PHOTOS[0], "A direct walkway connects this detached ADU with the pool and patio."],
      [ADU_PHOTOS[3], "High windows bring daylight into the studio while keeping lower walls available for furniture."],
      [ADU_PHOTOS[5], "A look at the shell and openings before the finish work was completed."],
    ],
  },
  {
    name: "Beverly Hills estate",
    kind: "Portfolio photo tour · Conventional construction",
    stops: [
      [ESTATE_PHOTOS[0], "Start at the motor court for a view of the estate’s front elevation and arched entrance."],
      [ESTATE_PHOTOS[3], "At the rear, a terrace and outdoor kitchen connect the house to the garden."],
      [ESTATE_PHOTOS[2], "The pool and spa sit alongside a covered colonnade."],
      [ESTATE_PHOTOS[4], "From the lawn, see how the terrace, pool and house relate to each other."],
    ],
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
            <p>Tour existing project photos, explore a sample 3D concept, or start a free conceptual preview of your own home.</p>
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
              <img src={current[0].img} alt={current[0].caption} loading="lazy" decoding="async" />
            </figure>
            <div className="hrg-tours__description">
              <p className="hrg-tours__kind">{active.kind}</p>
              <div aria-live="polite" aria-atomic="true">
                <p className="hrg-tours__counter">{String(stop + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</p>
                <h3>{current[0].caption}</h3>
                <p>{current[1]}</p>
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
