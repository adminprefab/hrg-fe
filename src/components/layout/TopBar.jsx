import React from "react";
import { adminContact } from "@/lib/contacts";

export default function TopBar() {
  return (
    <div className="bg-brand-dark text-white/70 text-xs tracking-wide hidden md:block">
      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
        <p className="font-body">
          Prefab additions &amp; ADUs, engineered off-site and assembled on your property.
        </p>
        <div className="flex items-center gap-6">
          <a href={`tel:${adminContact.tel}`} className="hover:text-white transition-colors">
            {adminContact.phone}
          </a>
          <a href="mailto:sales@hrgprefab.com" className="hover:text-white transition-colors">
            sales@hrgprefab.com
          </a>
        </div>
      </div>
    </div>
  );
}