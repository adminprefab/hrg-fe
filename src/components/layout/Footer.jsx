import React from "react";
import { Link } from "react-router-dom";
import BrandMark from "./BrandMark";

const SITE_LINKS = [
  { label: "Planning guides", to: "/guides" },
  { label: "Compare prefab options", to: "/guides/compare-prefab-adu-companies" },
  { label: "Use your own contractor", to: "/guides/prefab-adu-kits-own-contractor" },
  { label: "FAQs", to: "/faq" },
  { label: "How it works", to: "/how-it-works" },
  { label: "Services", to: "/services" },
  { label: "Builder material packages", to: "/builders" },
  { label: "Most Popular", to: "/adu-models" },
  { label: "Builds", to: "/collection" },
  { label: "Finishes", to: "/finishes" },
  { label: "Best Sellers", to: "/best-sellers" },
  { label: "Pools", to: "/pools" },
  { label: "Financing", to: "/financing" },
  { label: "Why HRG", to: "/why-hrg" },
  { label: "Our Work", to: "/references" },
  { label: "Project Builder", to: "/project-builder" },
  { label: "Contact", to: "/contact" },
];

const CONTACTS = [
  { phone: "909.274.0272", email: "sales@hrgprefab.com" },
  { phone: null, email: "jason@hrgprefab.com" },
  { phone: null, email: "michael@hrgprefab.com" },
];

export default function Footer() {
  return (
    <footer className="hrg-footer bg-brand-dark text-white/70">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20 grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
        <div>
          <Link to="/" className="inline-flex mb-5 text-white" aria-label="HRG Prefab home"><BrandMark /></Link>
          <p className="text-sm leading-relaxed max-w-xs">
            Prefab additions &amp; ADUs, engineered off-site and assembled on your property.
          </p>
        </div>

        <div>
          <h4 className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-4">Menu</h4>
          <ul className="space-y-2 text-sm text-white">
            {SITE_LINKS.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="hover:text-primary transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="https://selections.hrgprefab.com" className="text-primary hover:underline">
                Finish selections
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-4">Call</h4>
          <ul className="space-y-3 text-sm text-white">
            {CONTACTS.filter((c) => c.phone).map((c) => (
              <li key={c.email}>
                <a href={`tel:+1${c.phone.replace(/\D/g, "")}`} className="hover:text-primary transition-colors">
                  {c.phone}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-4">Email</h4>
          <ul className="space-y-3 text-sm text-white">
            {CONTACTS.map((c) => (
              <li key={c.email}>
                <a href={`mailto:${c.email}`} className="hover:text-primary transition-colors">
                  {c.email}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-primary text-xs font-bold uppercase tracking-[0.2em] mb-4">Visit</h4>
          <ul className="space-y-2 text-sm text-white">
            <li>
              <span className="block text-xs text-white/50">An extension of</span>
              <a href="https://thehomeremodelgroup.com" className="text-primary font-semibold underline underline-offset-4 decoration-primary/40 hover:decoration-primary transition-colors">
                The Home Remodel Group
              </a>
            </li>
            <li>Mon – Fri, 8am – 5pm</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-6">
          <p className="text-xs text-white/65">
            © {new Date().getFullYear()} HRG Prefab. Expected Project Budgets are planning
            estimates, not contracts or bids.
          </p>
          <nav aria-label="Policies" className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-white/85">
            <Link to="/materials-warranty" className="py-2 underline-offset-4 hover:underline">Materials warranty</Link>
            <Link to="/terms-conditions" className="py-2 underline-offset-4 hover:underline">Terms &amp; conditions</Link>
            <Link to="/privacy-policy" className="py-2 underline-offset-4 hover:underline">Privacy policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
