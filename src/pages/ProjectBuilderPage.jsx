import React from "react";
import { StartingBudget } from "@/components/experience/Experience";
import PBSectionNav from "@/components/projectbuilderpage/PBSectionNav";
import PBWhatWeHandle from "@/components/projectbuilderpage/PBWhatWeHandle";
import AdvancedBuilder from "@/components/projectbuilderpage/AdvancedBuilder";
import QuoteCart from "@/components/projectbuilderpage/QuoteCart";
import PBHowItWorks from "@/components/projectbuilderpage/PBHowItWorks";

export default function ProjectBuilderPage() {
  return (
    <div className="bg-background pb-20">
      <StartingBudget />
      <PBSectionNav />
      <QuoteCart />
      <AdvancedBuilder />
      <PBWhatWeHandle />
      <PBHowItWorks />
    </div>
  );
}