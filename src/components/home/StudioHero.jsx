import { Link } from "react-router-dom";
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
            <p className="hrg-motion-label">Prefab homes, additions &amp; ADUs</p>
            <h1 id="hrg-home-title">See what you could build. <em>Know what it could cost.</em></h1>
            <p className="hrg-motion-lead">Room for a parent. A place to start over. A home of your own. Explore the possibilities and get a starting budget before you share your email.</p>
            <div className="hrg-motion-actions">
              <Link to="/project-builder#estimate" className="hrg-motion-btn hrg-motion-primary">Get a starting estimate</Link>
              <Link to="/references" className="hrg-motion-btn">Explore the work</Link>
              <button ref={opener} className="hrg-motion-btn hrg-motion-film-link" type="button" onClick={openFilm}><Play size={13} fill="currentColor" aria-hidden="true" /> Watch the film</button>
            </div>
          </div>
          <figure className="hrg-motion-visual">
            <div className="hrg-motion-frame"><img src="/assets/hero.webp" alt="Panelized home design with pale siding and tall windows" width="1360" height="850" /></div>
            <figcaption className="hrg-motion-label"><span>Panelized prefab concept</span></figcaption>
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
          <div><strong id="hrg-motion-film-title">HRG Prefab / The film</strong></div>
          <button type="button" className="hrg-motion-btn" aria-label="Close film" onClick={() => dialog.current?.close()}><X size={15} aria-hidden="true" /> Close</button>
        </div>
        {filmOpen && <figure><HeroFilm /></figure>}
      </dialog>
      {afterHero}
    </>
  );
}
