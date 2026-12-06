import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import BrandMark from "./BrandMark";

const primary = [
  { label: "Our work", to: "/references" },
  { label: "How it works", to: "/how-it-works" },
  { label: "For builders", to: "/builders" },
];
const explore = [
  { label: "Most popular models", to: "/adu-models" },
  { label: "All builds", to: "/collection" },
  { label: "Finishes", to: "/finishes" },
  { label: "Best sellers", to: "/best-sellers" },
  { label: "Pools", to: "/pools" },
  { label: "Financing", to: "/financing" },
  { label: "Why HRG", to: "/why-hrg" },
  { label: "Contact", to: "/contact" },
];
const selections = "https://selections.hrgprefab.com";
const item = ({ isActive }) => "hrg-nav-link" + (isActive ? " hrg-nav-active" : "");

export default function Navbar() {
  const [exploreOpen, setExploreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => {
    setExploreOpen(false);
    setMobileOpen(false);
  }, [pathname, hash]);
  return (
    <header className="hrg-header" onKeyDown={event => {
      if (event.key === "Escape") {
        const trigger = event.target.closest(".hrg-explore, .hrg-mobile-nav");
        if (trigger) document.getElementById(trigger.id === "hrg-mobile-menu" ? "hrg-menu-toggle" : "hrg-explore-toggle")?.focus();
        setExploreOpen(false);
        setMobileOpen(false);
      }
    }}>
      <nav aria-label="Main navigation" className="hrg-wrap hrg-nav">
        <Link to="/" aria-label="HRG Prefab home" className="hrg-brand-link"><BrandMark /></Link>
        <div className="hrg-nav-main">
          {primary.map(({label, to}) => <NavLink key={to} to={to} className={item}>{label}</NavLink>)}
          <div className="hrg-explore" onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) setExploreOpen(false);
          }}>
            <button type="button" id="hrg-explore-toggle" className="hrg-nav-link" aria-controls="hrg-explore-menu" aria-expanded={exploreOpen} onClick={() => setExploreOpen(!exploreOpen)}>
              Explore <ChevronDown size={14} aria-hidden="true" />
            </button>
            <div id="hrg-explore-menu" className="hrg-explore-menu" hidden={!exploreOpen}>
              {explore.map(({label, to}) => <NavLink key={to} to={to} className={item} onClick={() => setExploreOpen(false)}>{label}</NavLink>)}
            </div>
          </div>
        </div>
        <div className="hrg-nav-actions">
          <div className="hrg-desktop-aux"><ThemeToggle /><a className="hrg-nav-link" href={selections}>Finish selections</a></div>
          <Link className="hrg-button hrg-button-primary hrg-header-cta" to="/#quote">Build my project <ArrowUpRight size={15} aria-hidden="true" /></Link>
          <button className="hrg-menu-toggle" id="hrg-menu-toggle" type="button" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} aria-controls="hrg-mobile-menu" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>
      <div id="hrg-mobile-menu" className="hrg-mobile-nav" hidden={!mobileOpen}>
        <div className="hrg-wrap hrg-mobile-links">
          {[...primary, ...explore].map(({label, to}) => <NavLink key={to} to={to} className={item} onClick={() => setMobileOpen(false)}>{label}</NavLink>)}
          <a className="hrg-nav-link" href={selections}>Finish selections</a>
          <div><ThemeToggle /></div>
        </div>
      </div>
    </header>
  );
}
