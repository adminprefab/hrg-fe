import React from "react";
import { ArrowUpRight, Box, House } from "lucide-react";
import { PRICING, buildProject, money } from "@/lib/projectPricing";

export default function PBPlanOptions({ data, sf, setPackage }) {
  const scenario = { sf, plumbing: data.plumbing || "Yes", landDevAnswers: data };
  const materialsBudget = buildProject({ ...scenario, siteWork: false });
  const turnkeyBudget = buildProject({ ...scenario, siteWork: true });
  const selected = !data.materials ? null : data.site_work ? "turnkey" : "materials";
  const hasSize = sf >= PRICING.sfMin;
  const options = [
    {
      id: "materials",
      Icon: Box,
      title: "Materials only",
      copy: "Prefab materials and delivery. You manage site work and assembly with your own contractor.",
      budget: hasSize ? money(materialsBudget.mats + materialsBudget.del) : `${money(PRICING.materialsRate * (1 + PRICING.deliveryPct))}/SF delivered`,
      detail: "Materials + delivery subtotal",
    },
    {
      id: "turnkey",
      Icon: House,
      title: "Turnkey planning",
      copy: "Add a planning allowance for site work and assembly. HRG coordinates; your licensed contractor builds.",
      budget: hasSize ? money(turnkeyBudget.total) : "Enter size for budget",
      detail: "Includes applicable planning allowances",
    },
  ];

  return (
    <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card">
      <div className="border-b border-border bg-secondary/40 p-5 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Compare your options</p>
        <h3 className="mt-2 font-heading text-2xl font-bold">Choose what you want HRG to handle.</h3>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-foreground/70">Pick a starting point. The builder updates as you enter your size and refine your plans.</p>
      </div>
      <div role="group" aria-label="Project starting point" className="grid gap-3 p-4 sm:grid-cols-2 sm:p-5">
        {options.map(({ id, Icon, title, copy, budget, detail }) => (
          <button
            key={id}
            type="button"
            onClick={() => setPackage(id)}
            aria-pressed={selected === id}
            className={`flex min-w-0 flex-col items-start rounded-xl border p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${selected === id ? "border-primary bg-primary/5" : "border-border hover:border-primary/70"}`}
          >
            <Icon aria-hidden="true" className="size-5 text-primary" />
            <span className="mt-3 font-heading text-lg font-bold">{title}</span>
            <span className="mt-1 text-sm leading-snug text-foreground/70">{copy}</span>
            <span className="mt-auto pt-4 font-heading text-lg font-bold tabular-nums text-primary">{budget}</span>
            <span className="text-xs text-foreground/70">{detail}</span>
          </button>
        ))}
      </div>
      <p className="px-5 pb-5 text-xs leading-relaxed text-foreground/65 sm:px-7">
        The materials subtotal is separate from land development. If drawings or approvals are still needed, their allowances appear in your project budget. Estimates are for planning, not contractor bids.
      </p>
    </div>
  );
}

export function PBFinishLink() {
  return (
    <div className="rounded-xl border border-border bg-secondary/40 p-5 sm:p-7">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Design studio</p>
      <h3 className="mt-2 font-heading text-xl font-bold">See how the finishes come together.</h3>
      <p className="mt-2 max-w-lg text-sm leading-relaxed text-foreground/70">
        Browse cladding, flooring, cabinets and other finishes. For supported models, selections with confirmed pricing update the Design Studio estimate. These selections do not change the budget on this page.
      </p>
      <a href="/finishes" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary underline underline-offset-4">
        Open Design Studio <ArrowUpRight className="size-4" aria-hidden="true" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  );
}
