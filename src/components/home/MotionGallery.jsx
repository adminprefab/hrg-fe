import React from "react";
import { Link } from "react-router-dom";

const directions = [
  ["prefab-two-bedroom", "Two-bedroom concept"],
  ["prefab-pool-courtyard", "Courtyard and pool"],
  ["prefab-garden-studio", "Garden studio"],
  ["adu-studio", "Compact footprint"],
  ["adu-office", "Separate workspace"],
  ["adu-batten", "Board-and-batten exterior"],
];

export default function MotionGallery() {
  return <section className="hrg-motion-gallery" aria-labelledby="hrg-motion-gallery-title">
    <div className="hrg-motion-wrap">
      <p className="hrg-motion-label">Design ideas</p>
      <h2 id="hrg-motion-gallery-title">Find what feels like you.</h2>
      <p className="hrg-motion-lead">From compact plans to larger homes and additions, start with how you want to live. These design studies show what prefab can look like. Images and motion show design ideas, not completed projects.</p>
      <div className="hrg-motion-gallery-grid">
        {directions.map(([key,title]) => <figure key={key} className="hrg-motion-visual">
          <div className="hrg-motion-frame">
            <img src={`/references/${key}.webp`} alt={title} width="1000" height="800" loading="lazy" decoding="async" />
          </div>
          <figcaption className="hrg-motion-label">{title}</figcaption>
        </figure>)}
      </div>
      <Link className="hrg-motion-inline" to="/references">See architectural references</Link>
    </div>
  </section>;
}
