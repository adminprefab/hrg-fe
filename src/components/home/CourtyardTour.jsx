import React, { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const rooms = [
  { key: "entry", name: "Entry", note: "A covered threshold, with room to pause before you step inside.", alt: "Cedar entry, wide glazed door and a paved garden path at the Courtyard One concept." },
  { key: "living", name: "Living", note: "A window wall brings the backyard into the main room.", alt: "Oat linen sofa and round oak table in the open living room, beside a wide garden window." },
  { key: "kitchen", name: "Kitchen", note: "A single wall of cabinets leaves more space for a table and everyday living.", alt: "Moss-green cabinets, oak shelves and a small round dining table in the open kitchen." },
  { key: "bedroom", name: "Bedroom", note: "Set behind the main room for privacy, with a view back into the garden.", alt: "Oak bed, layered linen and a shaded garden window in the rear bedroom." },
];

function FloorMap({ active }) {
  const fill = (key) => key === active ? "#d5a972" : "#343b34";
  return (
    <svg viewBox="0 0 145 102" role="img" aria-label={`Floor plan showing ${active} highlighted, entry at left and bedroom at right`}>
      <path d="M7 48H18V78H7Z" fill={fill("Entry")} stroke="#9aab99" strokeWidth="1.3" />
      <path d="M18 27H75V84H18Z" fill={fill("Living")} />
      <path d="M75 27H100V84H75Z" fill={fill("Kitchen")} />
      <path d="M100 43H136V84H100Z" fill={fill("Bedroom")} />
      <path d="M100 27H136V43H100Z" fill="#343b34" />
      <path d="M18 27H136V84H18Z M100 27V31 M100 39V50 M100 61V84 M100 43H136" fill="none" stroke="#bdc9b5" strokeWidth="1.5" />
      <path d="M18 48V78 M114 84h16 M37 84h34 M136 41v33" fill="none" stroke="#ede9d8" strokeWidth="2.6" />
    </svg>
  );
}

export default function CourtyardTour({ onClose }) {
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState("finished");
  const [failed, setFailed] = useState("");
  const room = rooms[index];
  const imageKey = `${room.key}-${mode}`;
  const move = (n) => setIndex((i) => (i + n + rooms.length) % rooms.length);

  return (
    <div className="hrg-courtyard-viewer">
      <div className="hrg-courtyard-toolbar">
        <div role="group" aria-label="View style" className="hrg-courtyard-modes">
          <button type="button" aria-pressed={mode === "finished"} onClick={() => setMode("finished")}>Finished</button>
          <button type="button" aria-pressed={mode === "model"} onClick={() => setMode("model")}>Model</button>
        </div>
        <button type="button" onClick={onClose} className="hrg-courtyard-close">Close tour <span aria-hidden="true">×</span></button>
      </div>
      <div className="hrg-courtyard-scene">
        {failed !== imageKey ? (
          <img
            key={imageKey}
            src={`/virtual-build/courtyard/${imageKey}.webp`}
            width="1120"
            height="700"
            alt={mode === "finished" ? room.alt : `Architectural model of the ${room.name.toLowerCase()} from the same viewpoint.`}
            onError={() => setFailed(imageKey)}
          />
        ) : <p className="hrg-courtyard-unavailable">This view couldn’t load. Choose another room or view style.</p>}
      </div>
      <div className="hrg-courtyard-caption">
        <div aria-live="polite" aria-atomic="true">
          <span className="hrg-courtyard-number">0{index + 1} <span aria-hidden="true">/</span> 04</span>
          <h3>{room.name}</h3>
          <p>{room.note}</p>
        </div>
        <div className="hrg-courtyard-map"><FloorMap active={room.name} /></div>
      </div>
      <div className="hrg-courtyard-controls">
        <button aria-label="Previous room" type="button" onClick={() => move(-1)}><ArrowLeft size={19} aria-hidden="true" /></button>
        <div role="group" aria-label="Choose a room" className="hrg-courtyard-rooms">
          {rooms.map(({ key, name }, i) => (
            <button key={key} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>{name}</button>
          ))}
        </div>
        <button aria-label="Next room" type="button" onClick={() => move(1)}><ArrowRight size={19} aria-hidden="true" /></button>
      </div>
    </div>
  );
}
