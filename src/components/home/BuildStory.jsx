import React, { useEffect, useRef } from "react";
import { mountBuildStory } from "./build-story-controller";
import "./build-story.css";

export default function BuildStory() {
  const root = useRef(null);
  useEffect(() => mountBuildStory(root.current.querySelector(".bs-exhibit")), []);
  return (
<section ref={root} className="build-story" id="how-it-works" aria-labelledby="build-story-title">
  <div className="shell">
    <header className="bs-intro">
      <div><p className="bs-eyebrow">How prefab comes together</p><h2 id="build-story-title">From the ground up.</h2></div>
      <p className="lead">See one design take shape. Pick a step, drag the timeline, or play it from start to finish.</p>
    </header>
    <div className="bs-exhibit" data-bstage="0">
      <div className="bs-visual">
        <div className="bs-screen">
          <img src="/references/adu-deck.webp" width="1000" height="800" alt="A finished home concept with dark glazing, a timber deck and a covered cedar entry" loading="lazy" decoding="async" />
          <video src="/assets/hrg-deck-reveal.mp4" muted playsInline preload="none" aria-hidden="true"></video>
          <svg className="bs-overlay" viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <pattern id="bs-grid" patternUnits="userSpaceOnUse" width="27" height="27" patternTransform="skewX(-27)"><path d="M27 0H0V27" stroke="#b3f3e2" strokeWidth="1.25" fill="none"/></pattern>
              <pattern id="bs-ribs" patternUnits="userSpaceOnUse" width="40" height="40" patternTransform="skewY(-7)"><path d="M0 0V40" stroke="#ffd89d" strokeWidth="2.5" fill="none"/></pattern>
            </defs>
            <g className="bs-foundation">
              <path d="M2 471 99 456 838 516 836 542 808 571 2 497Z" fill="#28614d" fillOpacity=".62"/>
              <path d="M2 471 99 456 838 516 836 542 808 571 2 497Z" fill="url(#bs-grid)"/>
              <path pathLength="100" className="bs-trace" d="M2 471 99 456 838 516 836 542 808 571 2 497Z M4 472 811 549 834 521" fill="none" stroke="#d3ffeb" strokeWidth="3" strokeLinejoin="round"/>
              <path d="M331 510 324 584H171" stroke="#d3ffeb" strokeWidth="1.5" fill="none"/>
            </g>
            <g className="bs-panels">
              <path d="M99 241 250 261 250 466 100 463Z" fill="#bd855b" fillOpacity=".58"/>
              <path d="M99 241 250 261 250 466 100 463Z" fill="url(#bs-ribs)"/>
              <path d="M819 167 869 115 946 223 949 440 836 530 815 524Z" fill="#d2b38a" fillOpacity=".32"/>
              <path d="M819 167 869 115 946 223 949 440 836 530 815 524Z" fill="url(#bs-ribs)"/>
              <path pathLength="100" className="bs-trace" d="M100 463V242L252 261V467ZM819 167 869 115 946 223 949 440 836 530 815 524ZM353 279 776 252 774 489 353 456Z M447 274V467 M553 267V474 M654 262V481" fill="none" stroke="#ffe2aa" strokeWidth="3" strokeLinejoin="round"/>
              <path d="M206 363 262 301H309" stroke="#ffd89d" strokeWidth="1.5" fill="none"/>
            </g>
          </svg>
          <button type="button" className="bs-point" aria-label="Read about the foundation" aria-expanded="false" aria-controls="bs-tip"><span aria-hidden="true">+</span></button>
          <div className="bs-tip" id="bs-tip" hidden><strong id="bs-tip-title"></strong><p id="bs-tip-text"></p></div>
          <span className="bs-frame-caption" id="bs-frame-caption">Foundation</span>
        </div>
        <div className="bs-transport">
          <button type="button" className="bs-play" id="bs-play"><span aria-hidden="true">▶</span><span id="bs-play-text">Play the reveal</span></button>
          <label className="sr" htmlFor="bs-timeline">Build timeline</label>
          <input id="bs-timeline" type="range" min="0" max="100" defaultValue="0" aria-valuetext="Foundation" />
          <span className="bs-position" id="bs-position" aria-hidden="true">01 / 03</span>
        </div>
      </div>
      <div className="bs-sidebar">
        <div className="bs-chapters" role="group" aria-label="Choose a build stage">
          <button type="button" aria-pressed="true" data-bs-step="0"><span>01</span> Foundation</button>
          <button type="button" aria-pressed="false" data-bs-step="1"><span>02</span> Wall panels</button>
          <button type="button" aria-pressed="false" data-bs-step="2"><span>03</span> Finished home</button>
        </div>
        <div className="bs-note" aria-live="polite" aria-atomic="true"><h3 id="bs-note-title">It starts with your site.</h3><p id="bs-note-text">Your contractor prepares the site and builds the foundation to the approved plans.</p></div>
        <a className="bs-link" href="#quote">Build my project</a>
      </div>
    </div>
    <div className="bs-footer"><p>Design study, not construction footage. Your licensed contractor handles construction.</p><p>Budget depends on your site and scope. Get a starting range in Project Builder.</p></div>
  </div>
</section>
  );
}
