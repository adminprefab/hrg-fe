import React, { useRef, useState } from "react";
import { Play, X } from "lucide-react";
import HeroFilm from "@/components/home/HeroFilm";
import "./motion-home.css";

export default function StudioHero({ afterHero }) {
  const dialog = useRef(null);
  const opener = useRef(null);
  const [filmOpen, setFilmOpen] = useState(false);

  function openFilm() {
    dialog.current?.showModal();
    setFilmOpen(true);
  }
  function onClose() {
    setFilmOpen(false);
    opener.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <section className="hrg-motion-hero" aria-labelledby="hrg-home-title">
        <div className="hrg-motion-wrap hrg-motion-hero-grid">
          <div>
            <p className="hrg-motion-label">HRG Prefab / Design + Delivery</p>
            <h1 id="hrg-home-title">Prefab.<br /><em>Built around you.</em></h1>
            <p className="hrg-motion-lead">A new home, an addition or a backyard ADU. HRG coordinates planning, engineering, permitting and prefab delivery. Your licensed contractor handles the build.</p>
            <div className="hrg-motion-actions">
              <a href="#home-tour" className="hrg-motion-btn hrg-motion-primary">Explore Virtual Build</a>
              <button ref={opener} className="hrg-motion-btn" type="button" onClick={openFilm}><Play size={13} fill="currentColor" aria-hidden="true" /> Watch the film</button>
            </div>
          </div>
          <figure className="hrg-motion-visual">
            <div className="hrg-motion-frame"><img src="/assets/hero.webp" alt="Illustrative panelized home with pale siding and tall windows" width="1360" height="850" /><span className="hrg-motion-badge">Illustrative concept</span></div>
            <figcaption className="hrg-motion-label"><span>Panelized prefab concept</span><span>HRG Design Studio</span></figcaption>
          </figure>
        </div>
      </section>
      <section className="hrg-motion-bridge" aria-label="The HRG project model">
        <div className="hrg-motion-wrap hrg-motion-label"><span>Design it. Visualize it. Build it.</span><span>New homes / Additions / ADUs</span></div>
      </section>
      <dialog ref={dialog} className="hrg-motion-film" aria-labelledby="hrg-motion-film-title" onClose={onClose}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) event.currentTarget.close();
        }}>
        <div className="hrg-motion-film-head">
          <div><strong id="hrg-motion-film-title">HRG Prefab / The film</strong><br /><small>Illustrative concept</small></div>
          <button type="button" className="hrg-motion-btn" aria-label="Close film" onClick={() => dialog.current?.close()}><X size={15} aria-hidden="true" /> Close</button>
        </div>
        {filmOpen && <figure><HeroFilm /></figure>}
      </dialog>
      {afterHero}
    </>
  );
}
