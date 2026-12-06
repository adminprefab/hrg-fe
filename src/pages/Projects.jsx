import React from "react";
import { Link } from "react-router-dom";
import { Examples, WorkIntro } from "@/components/experience/Experience";

export default function Projects() {
  return <>
    <WorkIntro label="Projects" />
    <Examples />
    <section className="hrgx hrgx-block"><Link className="hrgx-button outline" to="/references">See the full portfolio and walkthrough</Link></section>
  </>;
}
