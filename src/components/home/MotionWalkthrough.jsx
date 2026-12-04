import React, { useEffect, useRef, useState } from "react";

const rooms = [
  { name: "Entry", key: "entry", alt: "Covered cedar entry and wide glazed door" },
  { name: "Living", key: "living", alt: "Linen sofa and oak table by a wide garden window" },
  { name: "Kitchen", key: "kitchen", alt: "Green cabinets, open oak shelves and a round dining table" },
  { name: "Bedroom", key: "bedroom", alt: "Oak bed and layered linen next to a shaded garden window" },
];

export default function MotionWalkthrough() {
  const [room, setRoom] = useState(0);
  const [mode, setMode] = useState("finished");
  const [failed, setFailed] = useState("");
  const group = useRef(null);
  const imageKey = room + "-" + mode;
  const selectRoom = (index) => setRoom(index);

  useEffect(() => {
    const node = group.current;
    if (!node || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      // Warm the next still only after the viewer approaches this section.
      const image = new Image();
      image.src = "/virtual-build/courtyard/living-finished.webp";
      observer.disconnect();
    }, { rootMargin: "100px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hrg-motion-chapter" id="home-tour" aria-labelledby="hrg-motion-tour-title">
      <div className="hrg-motion-wrap hrg-motion-chapter-grid">
        <div>
          <p className="hrg-motion-label">02 / Virtual Build</p>
          <h2 id="hrg-motion-tour-title">See it before you build it.</h2>
          <p className="hrg-motion-lead">Walk through Courtyard One, one of our illustrative concepts. Switch between the model and finished rooms to see what the lines on a drawing can become.</p>
          <div className="hrg-motion-actions hrg-motion-tour-actions"><a className="hrg-motion-inline" href="#build">Start Project Builder</a><a className="hrg-motion-inline" href="#virtual-build">Preview your layout in 3D</a></div>
        </div>
        <div ref={group} className="hrg-motion-tour">
          <div className="hrg-motion-frame">
            {failed!==imageKey ? <img key={imageKey} src={`/virtual-build/courtyard/${rooms[room].key}-${mode}.webp`} width="1120" height="700"
              alt={mode === "model" ? `Courtyard One ${rooms[room].name.toLowerCase()} model` : rooms[room].alt}
              onError={() => setFailed(imageKey)} loading="lazy" decoding="async" /> : <p className="hrg-motion-image-error" role="status">This view couldn’t load. Choose another room or view style.</p>}
            <span className="hrg-motion-badge">Illustrative concept</span>
          </div>
          <div className="hrg-motion-tour-slider">
            <label htmlFor="hrg-motion-room" className="hrg-motion-label">Explore view</label>
            <input type="range" id="hrg-motion-room" aria-valuetext={rooms[room].name} min="0" max="3" value={room} onChange={(event) => selectRoom(Number(event.target.value))} />
            <span className="hrg-motion-label" aria-hidden="true">0{room + 1}/04</span>
          </div>
          <div className="hrg-motion-room-buttons" role="group" aria-label="Courtyard One viewpoints">
            {rooms.map(({name,key}, i) => <button key={key} type="button" aria-pressed={room === i} onClick={() => selectRoom(i)}>{name}</button>)}
            <button type="button" className="hrg-motion-mode" aria-pressed={mode === "model"} onClick={() => setMode((current) => current === "model" ? "finished" : "model")}>
              {mode === "model" ? "Show finished" : "Show model"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
