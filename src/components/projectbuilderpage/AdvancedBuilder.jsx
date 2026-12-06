import React,{useEffect,useRef} from "react";
import {useLocation} from "react-router-dom";
import PBBuilderFlow from "./PBBuilderFlow";

const legacy=new Set(["#build","#virtual-build","#proceed","#project-size","#project-budget"]);
export default function AdvancedBuilder({guided=false}) {
  const container=useRef(null);
  const { hash }=useLocation();
  useEffect(()=>{
    if(!legacy.has(hash)||!container.current)return;
    container.current.open=true;
    const frame=requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView({block:"start",behavior:"instant"}));
    return ()=>cancelAnimationFrame(frame);
  },[hash]);
  return <details className="hrg-legacy-builder" ref={container}>
    <summary>Open detailed calculator and 3D preview</summary>
    <PBBuilderFlow guided={guided}/>
  </details>;
}
