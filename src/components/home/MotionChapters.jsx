import React, { useEffect, useRef, useState } from "react";

const chapters = [
  { key: "featured", label: "03 / Featured ADU", title: "Inside meets outside.", slider: "Explore view", image: "/references/adu-deck.webp", alt: "Conceptual orbit around an ADU with sliding glazing and a deck",
    detail: "An ADU, or accessory dwelling unit, is a separate home on the same property. This concept opens the living room onto a deck to show how a small footprint can live larger.", steps: ["Front", "Deck", "Open glazing"] },
  { key: "assembly", label: "04 / How it works", title: "From foundation to front door.", slider: "Explore build", image: "/references/prefab-two-bedroom.webp", alt: "Conceptual foundation, wall panels and roof shown in assembly order",
    detail: "Prefab wall panels are assembled on site. HRG can coordinate plans, engineering, permits, materials and delivery. The licensed contractor you hire separately handles construction.", steps: ["Foundation", "Wall panels", "Finish"] },
  { key: "pricing", label: "05 / Understand pricing", title: "Know what goes into the price.", slider: "Explore layers", image: "/assets/hero.webp", alt: "Conceptual exploded view separating the foundation, deck, panels and roof",
    detail: "Materials and delivery are only part of the budget. Planning, permits, site work, utilities and your contractor’s labor are separate pieces to account for.",
    note: "Site conditions, approvals and local bids affect cost. An early estimate is not a construction quote.", steps: ["Assembled", "Panels", "Separated layers"] },
];

function Chapter({ data }) {
  const section = useRef(null);
  const frame = useRef(null);
  const canvas = useRef(null);
  const controlPoint = useRef(null);
  const [ready, setReady] = useState(false);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const block = section.current;
    const stage = frame.current;
    const display = canvas.current;
    let visible = false;
    let disposed = false;
    let drawn = false;
    let raf = 0;
    let drawPrefab;
    let p = 0;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const draw = () => {
      raf=0;
      if (disposed || !drawPrefab || !visible) return;
      drawPrefab(display, stage, data.key, p);
      if(!drawn){drawn=true;setReady(true);}
    };
    const schedule = () => { if (!raf && visible) raf=requestAnimationFrame(draw); };
    const setProgress = (n) => {
      p=Math.max(0,Math.min(1,n));
      setValue(Math.round(p*100));
      schedule();
    };
    const onScroll = () => {
      if (!visible || motion.matches) return;
      if (controlPoint.current !== null && Math.abs(window.scrollY-controlPoint.current)<8) return;
      controlPoint.current=null;
      const box = block.getBoundingClientRect();
      const travel = Math.max(1,block.offsetHeight-block.firstElementChild.offsetHeight);
      const top = parseFloat(getComputedStyle(block.firstElementChild).top) || 0;
      setProgress((top-box.top)/travel);
    };
    const onMotion = () => {
      if(motion.matches) setProgress(data.key==="assembly"?1:0);
      else onScroll();
    };
    const onManual = (event) => setProgress(Number(event.detail)/100);
    const load = () => import("./motion-geometry").then((mod) => {
      if (disposed) return;
      drawPrefab=mod.drawPrefab;
      schedule();
    }).catch(() => {});
    let started=false;
    const toggle = (next) => {
      visible=next;
      if(!next)return;
      if(!started){started=true;load();}
      onMotion();
      schedule();
    };
    const observer = "IntersectionObserver" in window ? new IntersectionObserver(([entry]) => toggle(entry.isIntersecting),{rootMargin:"120px 0px"}) : null;
    if(observer) observer.observe(block); else toggle(true);
    const resize = "ResizeObserver" in window ? new ResizeObserver(() => { onScroll(); schedule(); }) : null;
    resize?.observe(stage);
    stage.addEventListener("hrg-manual-progress",onManual);
    motion.addEventListener("change",onMotion);
    window.addEventListener("scroll",onScroll,{passive:true});
    return () => {
      disposed=true;
      observer?.disconnect();resize?.disconnect();
      window.removeEventListener("scroll",onScroll);
      motion.removeEventListener("change",onMotion);
      stage.removeEventListener("hrg-manual-progress",onManual);
      if(raf)cancelAnimationFrame(raf);
    };
  }, [data.key]);

  function selectValue(event) {
    const next=Number(event.target.value);
    controlPoint.current=window.scrollY;
    frame.current.dispatchEvent(new CustomEvent("hrg-manual-progress",{detail:next}));
  }

  return (
    <section ref={section} className="hrg-motion-chapter hrg-motion-scroll" data-motion-scene={data.key} id={`home-${data.key}`} aria-labelledby={`hrg-motion-title-${data.key}`}>
      <div className="hrg-motion-sticky">
        <div className="hrg-motion-wrap hrg-motion-chapter-grid">
          <div>
            <p className="hrg-motion-label">{data.label}</p>
            <h2 id={`hrg-motion-title-${data.key}`}>{data.title}</h2>
            <p className="hrg-motion-lead">{data.detail}</p>
            {data.note && <p className="hrg-motion-note">{data.note}</p>}
          </div>
          <div>
            <div className="hrg-motion-frame hrg-motion-canvas-frame" ref={frame}>
              {!ready && <img src={data.image} alt="" loading="lazy" decoding="async" />}
              <canvas ref={canvas} role="img" aria-label={data.alt} style={{visibility:ready?"visible":"hidden"}} />
              {ready && <span className="hrg-motion-badge">Illustrative concept</span>}
            </div>
            <div className="hrg-motion-tour-slider">
              <label className="hrg-motion-label" htmlFor={`hrg-motion-scrub-${data.key}`}>{data.slider}</label>
              <input id={`hrg-motion-scrub-${data.key}`} type="range" min="0" max="100" value={value} aria-valuetext={`${value} percent`} onChange={selectValue} />
              <span className="hrg-motion-label" aria-hidden="true">{value}%</span>
            </div>
            <ol className="hrg-motion-steps">
              {data.steps.map((step,i)=><li key={step} className={i===Math.min(2,Math.floor(value*3/100))?"active":undefined}>{step}</li>)}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function MotionChapters() {
  return chapters.map((data)=><Chapter key={data.key} data={data} />);
}
