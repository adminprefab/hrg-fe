import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { PRICING, money } from "@/lib/projectPricing";
import { PBFinishLink } from "./PBPlanOptions";

const steps = [
  { id: "build", label: "Starting option" },
  { id: "project-details", label: "Property and size", next: "project-plumbing", action: "Continue to plumbing" },
  { id: "project-plumbing", label: "Plumbing", next: "project-scopes", action: "Continue to services" },
  { id: "project-scopes", label: "Services", next: "project-budget", action: "View project budget" },
  { id: "project-budget", label: "Project budget" },
  { id: "virtual-build", label: "3D preview" },
  { id: "proceed", label: "Project review" },
];

export default function PBHomeBuilder({ sf, estimate, setPackage, submitted, details, plumbing, scopes, budget, preview, review }) {
  const { hash, search } = useLocation();
  const navigate = useNavigate();
  const anchor = hash.slice(1);
  const stepId = anchor === "project-size" ? "project-details" : anchor;
  const step = steps.find(({ id }) => id === stepId) || steps[0];
  const choosing = !submitted && step.id === "build";
  const hasSize = sf >= PRICING.sfMin;

  // Hash links also open the right panel on direct entry and browser Back.
  useEffect(() => {
    if (!anchor || (step.id === "build" && anchor !== "build")) return;
    const target = document.getElementById(submitted ? "proceed" : anchor);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [anchor, step.id, submitted]);

  function start(mode) {
    setPackage(mode);
    navigate({ search, hash: "#project-details" });
  }

  const panels = {
    "project-details": details,
    "project-plumbing": plumbing,
    "project-scopes": scopes,
    "project-budget": (
      <>
        {budget}
        <a className="hrg-builder-text-link" href="#virtual-build">Preview this project in 3D</a>
        <PBFinishLink />
      </>
    ),
  };

  return (
    <section id="build" tabIndex={-1} className="hrg-guided-builder" aria-label="Project Builder">
      <div className="hrg-wrap">
        {choosing && (
          <>
            <h2 className="hrg-builder-title">Start your project.</h2>
            <div role="group" aria-label="Choose your project starting point" className="hrg-builder-options">
              <button type="button" onClick={() => start("materials")}>
                <strong>Materials only</strong>
                <span>Prefab materials at {money(PRICING.materialsRate)}/sq ft. Delivery is separate.</span>
              </button>
              <button type="button" onClick={() => start("turnkey")}>
                <strong>Turnkey planning</strong>
                <span>HRG coordinates planning and delivery. Your licensed contractor builds.</span>
              </button>
            </div>
            <a href="/materials-warranty" className="hrg-builder-text-link">Materials warranty</a>
          </>
        )}
        <div className="hrg-guided-body">
          {!choosing && !submitted && (
            <>
              <div className="hrg-builder-toolbar">
                <a href={hasSize ? "#project-budget" : "#project-size"}>
                  <span>Preliminary budget</span>
                  <strong>{hasSize ? money(estimate.total) : "Enter a size"}</strong>
                </a>
                <details key={anchor} className="hrg-builder-edit" onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    event.currentTarget.open = false;
                    event.currentTarget.querySelector("summary").focus();
                  }
                }}>
                  <summary>Edit answers</summary>
                  <nav aria-label="Edit project answers">
                    {steps.map(({ id, label }) => (
                      <a key={id} href={`#${id}`} aria-current={step.id === id ? "step" : undefined}
                        onClick={(event) => { event.currentTarget.closest("details").open = false; }}>
                        {label}
                      </a>
                    ))}
                  </nav>
                </details>
              </div>
              {step.id === "virtual-build" ? preview : step.id !== "proceed" && (
                <div key={step.id} id={step.id} tabIndex={-1} className="hrg-guided-step space-y-6">
                  {panels[step.id]}
                  {step.next && <a href={`#${step.next}`} className="hrg-button hrg-button-primary">{step.action}</a>}
                </div>
              )}
            </>
          )}
          <div id="proceed" tabIndex={-1} className="hrg-guided-review" hidden={!submitted && step.id !== "proceed"}>
            {review}
          </div>
        </div>
      </div>
    </section>
  );
}
