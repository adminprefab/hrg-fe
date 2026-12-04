import React from "react";
import { Link } from "react-router-dom";

const ANCHOR_LINKS = [
  { label: "What We Handle", href: "#scopes" },
  { label: "Project Builder", href: "#quote" },
  { label: "Virtual Build", href: "#virtual-build" },
  { label: "How It Works", href: "#how" },
];

export default function PBSectionNav({ home = false }) {
  const linkClass =
    "text-xs font-bold uppercase tracking-[0.15em] text-foreground/60 hover:text-primary transition-colors";

  return (
    <nav aria-label="On this page" className="hrg-section-nav">
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-2 py-4">
        {(home ? [ANCHOR_LINKS[1], { label: "Portfolio", href: "#portfolio" }, ANCHOR_LINKS[0], ANCHOR_LINKS[3]] : ANCHOR_LINKS).map((l) => (
          <a key={l.label} href={l.href} className={linkClass}>
            {l.label}
          </a>
        ))}
        <Link to="/contact" className={linkClass}>
          Contact
        </Link>
      </div>
    </nav>
  );
}