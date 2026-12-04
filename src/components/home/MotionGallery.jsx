import React from "react";
import { Link } from "react-router-dom";

const directions = [
  ["prefab-two-bedroom", "Two-bedroom concept"],
  ["prefab-pool-courtyard", "Courtyard and pool"],
  ["adu-deck", "Indoor-outdoor living"],
  ["prefab-garden-studio", "Garden studio"],
  ["adu-studio", "Compact footprint"],
  ["adu-office", "Separate workspace"],
  ["adu-batten", "Board-and-batten exterior"],
];

export default function MotionGallery() {
  return <section className="hrg-motion-gallery" aria-labelledby="hrg-motion-gallery-title">
    <div className="hrg-motion-wrap">
      <p className="hrg-motion-label">06 / Portfolio</p>
      <h2 id="hrg-motion-gallery-title">Find your starting point.</h2>
      <p className="hrg-motion-lead">From compact plans to larger homes and additions, start with how you want to live. Explore a few design directions below.</p>
      <div className="hrg-motion-gallery-grid">
        {directions.map(([key,title]) => <figure key={key} className="hrg-motion-visual">
          <div className="hrg-motion-frame">
            <img src={`/references/${key}.webp`} alt={title} width="1000" height="800" loading="lazy" decoding="async" />
            <span className="hrg-motion-badge">Illustrative concept</span>
          </div>
          <figcaption className="hrg-motion-label">{title}</figcaption>
        </figure>)}
      </div>
      <Link className="hrg-motion-inline" to="/references">See architectural references</Link>
    </div>
  </section>;
}
