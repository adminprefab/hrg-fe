import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { pressCoverage } from "@/lib/pressCoverage";

const guides = [
  { outlet: "The HRG planning guide", headline: "Compare your prefab ADU options", url: "/guides/compare-prefab-adu-companies" },
  { outlet: "The HRG planning guide", headline: "Can I use my own contractor?", url: "/guides/prefab-adu-kits-own-contractor" },
  { outlet: "The HRG planning guide", headline: "Start with your property", url: "/see-what-fits" },
  { outlet: "The HRG planning guide", headline: "How a prefab build comes together", url: "/how-it-works" },
];

export default function PublicationCarousel() {
  const carousel = useRef(null);
  const published = pressCoverage.length > 0;
  const stories = published ? pressCoverage : guides;
  function move(direction) {
    const row = carousel.current;
    if (!row) return;
    const gap = Number.parseFloat(getComputedStyle(row).columnGap) || 0;
    const amplitude = (row.querySelector("li")?.getBoundingClientRect().width || 240) + gap;
    const max = row.scrollWidth - row.clientWidth;
    if (max <= 1) return;
    const next = direction > 0 && row.scrollLeft >= max - 1 ? 0
      : direction < 0 && row.scrollLeft <= 1 ? max : row.scrollLeft + amplitude * direction;
    row.scrollTo({ left: next, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <section id="publications" className="hrg-reading" aria-labelledby="hrg-reading-title">
      <div className="hrg-wrap hrg-reading-glass">
        <div className="hrg-reading-head">
          <div>
            <p className="hrg-kicker"><span />{published ? "PRESS" : "THE HRG JOURNAL"}</p>
            <h2 id="hrg-reading-title">{published ? "As featured in." : "Plan your build."}</h2>
          </div>
          <div className="hrg-carousel-actions">
            <button type="button" onClick={() => move(-1)} aria-controls="hrg-publication-slides" aria-label="Previous article"><ArrowLeft size={18} /></button>
            <button type="button" onClick={() => move(1)} aria-controls="hrg-publication-slides" aria-label="Next article"><ArrowRight size={18} /></button>
          </div>
        </div>
        <ul id="hrg-publication-slides" className="hrg-carousel" ref={carousel} aria-label={published ? "Published coverage" : "Planning resources"}>
          {stories.map(story => {
            const contents = <><span className="hrg-reading-label"><span>{story.outlet}{story.sponsored ? " · Sponsored" : ""}</span><ArrowUpRight size={16} aria-hidden="true" /></span><strong>{story.headline}</strong></>;
            return <li key={story.url}>{published ? <a href={story.url}>{contents}</a> : <Link to={story.url}>{contents}</Link>}</li>;
          })}
        </ul>
      </div>
    </section>
  );
}
