import { Component, lazy, Suspense, useState } from "react";
import { Box, ArrowDown, ArrowRight } from "lucide-react";
import { money, PRICING } from "@/lib/projectPricing";

const ConceptPreview = lazy(() => import("../virtual-build/ConceptPreview"));

class PreviewBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? (
      <p role="status" className="py-6 text-sm">The model couldn’t load. Your preliminary budget and project review are still available.</p>
    ) : this.props.children;
  }
}

export const CONFIGURATIONS = [
  ["detached", "Detached home"],
  ["attached", "Attached home"],
  ["two-residence", "Two residences"],
];
export const STYLES = [
  ["modern", "Modern"],
  ["farmhouse", "Farmhouse"],
  ["coastal", "Coastal"],
];
export const FINISHES = [
  ["sage", "Sage siding"],
  ["timber", "Natural timber"],
  ["chalk", "Chalk white"],
  ["charcoal", "Charcoal siding"],
];

export const defaultConcept = {
  bedrooms: 2,
  bathrooms: 1,
  stories: 1,
  configuration: "detached",
  style: "modern",
  finish: "sage",
};

export function conceptDetails(concept, plumbing) {
  const label = (list, value) => list.find(([key]) => key === value)?.[1] || value;
  const baths = plumbing === "No" ? 0 : concept.bathrooms;
  return `Virtual Build concept: ${label(CONFIGURATIONS, concept.configuration)}; ${concept.bedrooms} bed, ${baths} bath, ${concept.stories} ${concept.stories === 1 ? "story" : "stories"}; ${label(STYLES, concept.style)}; ${label(FINISHES, concept.finish)}. Concept preferences only, not included selections or a quote.`;
}

const numbers = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => [i + from, i + from]);

function SelectField({ field, label, value, options, onChange, numeric, disabled }) {
  return (
    <div className="block min-w-0 text-sm font-semibold text-foreground">
      <label htmlFor={`virtual-build-${field}`} className="block mb-1.5">{label}</label>
      <select
        id={`virtual-build-${field}`}
        value={value}
        onChange={(event) => onChange(field, numeric ? Number(event.target.value) : event.target.value)}
        disabled={disabled}
        className="w-full min-h-11 rounded-md bg-card border border-border px-2.5 text-base text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60"
      >
        {options.map(([key, name]) => <option key={key} value={key}>{name}</option>)}
      </select>
    </div>
  );
}

export default function PBVirtualBuild({ sf, estimate, plumbing, concept, onChange, onOpen, onExample, submitted }) {
  const [open, setOpen] = useState(false);
  const ready = sf >= PRICING.sfMin;
  const baths = plumbing === "No" ? 0 : concept.bathrooms;
  const togglePreview = () => {
    if (open) {
      setOpen(false);
      return;
    }
    if (!ready) onExample();
    onOpen();
    setOpen(true);
  };
  const shared = { onChange };

  return (
    <section id="virtual-build" tabIndex={-1} aria-labelledby="virtual-build-title" className="scroll-mt-32 overflow-hidden rounded-xl border border-border bg-card">
      <div className="bg-primary text-primary-foreground p-5 sm:p-8">
        <p className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold">
          <Box size={15} aria-hidden="true" /> HRG Virtual Build
        </p>
        <h2 id="virtual-build-title" className="text-3xl sm:text-4xl font-heading mt-3">Design it. Visualize it. Build it.</h2>
        <p className="mt-3 text-sm sm:text-base leading-relaxed">Configure your future home, explore your conceptual 3D preview and discover what it could cost to build.</p>
      </div>
      <div className="px-4 py-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-foreground/65">Your Project Builder selections</p>
            <p className="mt-1 font-heading text-xl">{ready ? `${sf.toLocaleString("en-US")} sq. ft.` : "Choose your square footage first"}</p>
          </div>
          {ready && (
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-foreground/65">Preliminary budget</p>
              <p className="mt-1 text-xl tabular-nums font-semibold text-primary">{money(estimate.total)}</p>
            </div>
          )}
        </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
            <button
              type="button"
              onClick={togglePreview}
              aria-expanded={open}
              aria-controls="virtual-build-options"
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-4 text-sm font-bold text-primary-foreground hover:bg-primary/90"
            >
              {open ? "Hide preview" : ready ? "Explore my free 3D preview" : "Try an 800 sq. ft. example"} <ArrowRight size={16} aria-hidden="true" />
            </button>
            {!ready && <a href="#project-size" className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4">Choose a different size</a>}
          </div>
        <div id="virtual-build-options" hidden={!open}>
          {open && ready && (
            <>
              <div className="mt-5 mb-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
                <SelectField {...shared} field="bedrooms" label="Bedrooms" value={concept.bedrooms} options={numbers(0, 6)} numeric />
                <SelectField {...shared} field="bathrooms" label="Bathrooms" value={baths} options={numbers(0, 5)} numeric disabled={plumbing === "No"} />
                <SelectField {...shared} field="stories" label="Stories" value={concept.stories} options={numbers(1, 3)} numeric />
                <SelectField {...shared} field="configuration" label="Configuration" value={concept.configuration} options={CONFIGURATIONS} />
                <SelectField {...shared} field="style" label="Architectural style" value={concept.style} options={STYLES} />
                <SelectField {...shared} field="finish" label="Exterior finish" value={concept.finish} options={FINISHES} />
              </div>
              {plumbing === "No" && <p className="mb-3 text-sm text-foreground/75">Bathrooms are off because you selected no plumbing.</p>}
              {concept.configuration === "two-residence" && <p className="mb-3 text-sm text-foreground/75">Square footage, bedrooms and bathrooms are totals across both residences.</p>}
              <PreviewBoundary>
                <Suspense fallback={<p role="status" className="py-12 text-center text-sm">Preparing your conceptual preview…</p>}>
                  <ConceptPreview {...concept} squareFeet={sf} bathrooms={baths} />
                </Suspense>
              </PreviewBoundary>
            </>
          )}
          {open && !ready && <p className="mt-3 text-sm text-foreground/75">Enter at least {PRICING.sfMin} sq. ft. to restore your preview. <a className="text-primary underline" href="#project-size">Back to size</a></p>}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-foreground/75">
          Concept visualization only. This preview is not a site-specific design, a permit plan or a construction drawing. The free budget uses your selected Project Builder scope. Visual options do not change that estimate or guarantee what is included.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-border pt-3">
          {!submitted && <a href="#proceed" className="inline-flex items-center min-h-11 gap-1.5 text-sm font-bold text-primary underline underline-offset-4">Continue to project review <ArrowDown size={15} aria-hidden="true" /></a>}
          <a href="/contact" className="inline-flex items-center min-h-11 text-sm font-semibold text-primary underline underline-offset-4">Ask about custom visualization</a>
        </div>
        <p className="text-xs leading-relaxed text-foreground/70">Project Builder, preliminary estimates and conceptual 3D previews are free. Custom visualization is a premium service. Detailed site-specific Virtual Build is available with applicable preconstruction services.</p>
      </div>
    </section>
  );
}
