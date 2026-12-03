import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowUpRight, MoveRight } from "lucide-react";
import "./home-walkthrough.css";

const CourtyardTour = lazy(() => import("./CourtyardTour").catch(() => ({
  default: function TourUnavailable({ onClose }) {
    return <div className="hrg-courtyard-loading"><p role="status">The walkthrough couldn’t load right now.</p><button type="button" onClick={onClose}>Close tour</button></div>;
  },
})));

export default function HomeWalkthrough() {
  const [expanded, setExpanded] = useState(false);
  const triggerRef = useRef(null);
  const regionRef = useRef(null);

  useEffect(() => {
    if (!expanded || !regionRef.current) return;
    regionRef.current.focus({ preventScroll: true });
    if (matchMedia("(max-width:760px)").matches) regionRef.current.scrollIntoView({ block: "start", behavior: "instant" });
  }, [expanded]);

  const close = () => {
    setExpanded(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  return (
    <section className="hrg-courtyard" aria-labelledby="hrg-courtyard-title" id="home-tour">
      <div className="hrg-wrap hrg-courtyard-grid">
        <div className="hrg-courtyard-copy">
          <span className="hrg-courtyard-kicker">HRG Virtual Build <span aria-hidden="true">/</span> 01</span>
          <h2 id="hrg-courtyard-title">Step inside.</h2>
          <p>Could you see this in your backyard? Walk through a one-bedroom concept and see how the rooms fit together.</p>
          <div className="hrg-courtyard-actions">
            <a href="#build" className="hrg-button hrg-button-primary">Start Project Builder <ArrowUpRight size={17} aria-hidden="true" /></a>
            {!expanded && <button ref={triggerRef} type="button" className="hrg-courtyard-trigger" onClick={() => setExpanded(true)}>
              Walk through this home <MoveRight size={18} aria-hidden="true" />
            </button>}
          </div>
        </div>
        <div className="hrg-courtyard-stage">
          {expanded ? (
            <div ref={regionRef} tabIndex={-1} aria-label="Courtyard One walkthrough" role="region" onKeyDown={(event) => {
              if (event.key === "Escape") close();
            }}>
              <Suspense fallback={<p className="hrg-courtyard-loading" role="status">Opening the walkthrough…</p>}>
                <CourtyardTour onClose={close} />
              </Suspense>
            </div>
          ) : (
            <figure className="hrg-courtyard-poster">
              <img src="/virtual-build/courtyard/living-poster.webp" width="800" height="500" loading="lazy" decoding="async" alt="Architectural concept of a warm living room with oak floors, linen seating and a wide garden window." />
              <figcaption><span>Courtyard One</span><span>02 / Living</span></figcaption>
            </figure>
          )}
        </div>
        <p className="hrg-courtyard-label">Illustrative concept. Not a completed project, permit plan or construction drawing.</p>
      </div>
    </section>
  );
}
