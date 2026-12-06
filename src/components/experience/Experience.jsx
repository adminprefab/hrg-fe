import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { estimatePreset, estimateResult, projectExamples, projectTypes } from '@/lib/experience';
import { money } from '@/lib/projectPricing';
import './experience.css';

const mainExamples=[projectExamples[1],projectExamples[2],projectExamples[0]];
const scopes=[['materials','Prefab materials & delivery','The delivered material package.'],['planning','Plans & permits','Design, engineering and permit coordination.'],['site','Site work & assembly','A planning allowance for your separately hired contractor.']];
function HeroTitle({label,title,accent,children}) {
  return <div className="hrgx-intro"><p className="hrgx-label">{label}</p><h1>{title} <em>{accent}</em></h1>{children}</div>;
}
export function WorkIntro({label='Our work'}) {
  return <section className="hrgx hrgx-block"><HeroTitle label={label} title="See the space." accent="Then test a budget.">
    <p>From a quiet studio to a home for the whole family. Explore the portfolio, walk through a design, or start with the size of an example you like.</p>
    <div className="hrgx-actions"><a href="#examples" className="hrgx-button">Browse examples</a><Link className="hrgx-button outline" to="/references#home-tour">Walk through a design</Link></div>
  </HeroTitle></section>;
}
export function Examples({featured=false}) {
  return <section className="hrgx hrgx-block" id={featured?'portfolio-highlights':'examples'}>
    <div className="hrgx-section-title"><div><p className="hrgx-label">{featured?'From the portfolio':'Project examples'}</p><h2>Find a space <em>you can picture.</em></h2></div>{featured?
      <Link className="hrgx-link" to="/references">View the full portfolio</Link>:<p>Start with the example’s approximate size. This estimates a similar scope, not what the pictured project cost.</p>}</div>
    <div className="hrgx-grid">{(featured?mainExamples:projectExamples).map(p=>
      <article className="hrgx-work" key={p.id}><img src={p.img} width="760" height="570" alt={p.title} loading="lazy" decoding="async"/><div>
      <h3>{p.title}</h3><p>{p.rooms}{p.type?` · About ${p.sf.toLocaleString('en-US')} sq ft`:''}</p>
      {!featured&&<details><summary>About this example</summary><p>{p.description}</p></details>}
      {p.type?<Link className="hrgx-link" to={`/project-builder?example=${p.id}#estimate`}>Price something like this</Link>:<Link className="hrgx-link" to="/pools">Explore pool options</Link>}</div></article>)}</div>
    {featured&&<Link to="/references#home-tour" className="hrgx-link">Take the Courtyard One walkthrough</Link>}
  </section>;
}
export function HomeQuickStart() {
  return <section className="hrgx hrgx-block hrgx-quick" id="quick-estimate">
    <div><p className="hrgx-label">Build my project</p><h2>What are you <em>making room for?</em></h2><p>Pick a project and a rough size. Adjust either in the calculator.</p></div>
    <form action="/project-builder#estimate" className="hrgx-panel"><label>Project type<select name="type">{Object.entries(projectTypes).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label><label>Approximate size (sq ft)<input name="sf" type="number" min="100" max="20000" step="1" inputMode="numeric" placeholder="e.g. 800"/></label><button className="hrgx-button">Get a starting estimate</button></form>
  </section>;
}
export function StartingBudget() {
  const location=useLocation();
  return <Estimator key={location.search} search={location.search}/>;
}
function Estimator({search}) {
  const preset=estimatePreset(search);
  const [type,setType]=useState(preset.type||'home'), [size,setSize]=useState(preset.sf);
  const [selected,setSelected]=useState(preset.scope.length?preset.scope:['materials']);
  const [city,setCity]=useState(''), [site,setSite]=useState({...preset.siteAnswers,plumbing:preset.siteAnswers.plumbing||'Yes'});
  const result=estimateResult({size,materials:selected.includes('materials'),planning:selected.includes('planning'),site:selected.includes('site'),...site});
  const range=!selected.length?'Choose something to price':result?.display||'Add a size (100–20,000 sq ft)';
  const params=new URLSearchParams({type,sf:result?size:'',scope:selected.join(','),slope:site.slope,plumbing:site.plumbing,drawings:site.drawings,permits:site.permits});
  const cart=`/project-builder?${params}#quote`;
  const focus=(event)=>{
    const id=event.currentTarget.hash.slice(1);
    document.getElementById(id)?.querySelector('h2')?.focus({preventScroll:true});
  };
  return <section className="hrgx hrgx-block hrgx-builder" id="estimate">
    <HeroTitle label="Build my project" title="A starting budget." accent="On your terms.">
      <p>Get a planning range without sharing your email. See what’s included, then decide if you want a site-specific proposal.</p>
      <p>HRG coordinates the agreed plans, permits and prefab materials delivery. The licensed contractor you hire handles construction.</p>
      <div className="hrgx-actions"><Link className="hrgx-link" to="/references">Browse examples</Link><a href="/project-builder#quote" className="hrgx-link">Go to quote request</a></div>
      {preset.example&&<p className="hrgx-prefill">Starting from {preset.example.title} · about {preset.example.sf.toLocaleString('en-US')} sq ft. Change the size or scope below.</p>}
    </HeroTitle>
    <div className="hrgx-calculator"><form className="hrgx-steps" onSubmit={e=>e.preventDefault()}>
      <section className="hrgx-panel"><p className="hrgx-label">Step 1 of 3</p><h2>What are you building?</h2><label>Project type<select value={type} onChange={e=>setType(e.target.value)}>{Object.entries(projectTypes).map(([k,n])=><option value={k} key={k}>{n}</option>)}</select></label><label>Approximate size (sq ft)<input type="number" min="100" max="20000" step="1" inputMode="numeric" placeholder="e.g. 800" value={size} onChange={e=>setSize(e.target.value)}/></label><a href="#estimate-location" onClick={focus} className="hrgx-button outline">Continue to location</a></section>
      <section className="hrgx-panel" id="estimate-location"><p className="hrgx-label">Step 2 of 3</p><h2 tabIndex={-1}>Where are you building?</h2><label>City and state (optional)<input maxLength="120" value={city} onChange={e=>setCity(e.target.value)} placeholder="e.g. Los Angeles, CA"/></label><p className="hrgx-note">Location is for your notes here; the calculator doesn’t look up local rules or fees.</p>
      <details><summary>Adjust for site details you already know</summary>{[
        ['slope','Building area',[['','Not sure'],['Flat','Mostly flat'],['Slope','Sloped']]],
        ['plumbing','Does it need plumbing?',[['Yes','Yes / not sure'],['No','No']]],
        ['drawings','Do you have drawings?',[['','Not yet / not sure'],['Yes','Yes']]],
        ['permits','Do you have permits?',[['','Not yet / not sure'],['Yes','Yes']]],
      ].map(([key,label,opts])=><label key={key}>{label}<select value={site[key]} onChange={e=>setSite({...site,[key]:e.target.value})}>{opts.map(([k,l])=><option key={k} value={k}>{l}</option>)}</select></label>)}</details>
      <a href="#estimate-scope" onClick={focus} className="hrgx-button outline">Continue to scope</a></section>
      <section className="hrgx-panel" id="estimate-scope"><p className="hrgx-label">Step 3 of 3</p><h2 tabIndex={-1}>What should we price?</h2><fieldset><legend className="hrgx-note">Select one or more. This is not a purchase.</legend>{scopes.map(([key,label,note])=><label key={key} className="hrgx-scope"><input type="checkbox" checked={selected.includes(key)} onChange={e=>setSelected(e.target.checked?[...selected,key]:selected.filter(x=>x!==key))}/><span><strong>{label}</strong><br/>{note}</span></label>)}</fieldset><a href="#estimate-result" onClick={focus} className="hrgx-button">See my estimate</a></section>
    </form><section className="hrgx-panel hrgx-result" id="estimate-result"><p className="hrgx-label">Your estimate</p><h2 tabIndex={-1}>Starting range</h2><p>{[projectTypes[type],result?Number(size).toLocaleString('en-US')+' sq ft':'',city.trim()].filter(Boolean).join(' · ')}</p><strong className="hrgx-price" aria-live="polite">{range}</strong>
    <ul>{result?.rows.map(([name,amount])=><li key={name}><span>{name}</span><strong>{amount===0?'Already in hand':money(amount)}</strong></li>)}</ul>
    <p className="hrgx-note">Not a bid or parcel review. Site conditions, final fees and contractor pricing need to be confirmed.</p>
    <Link className="hrgx-button outline" to={cart}>Request a site-specific proposal</Link></section></div>
  </section>;
}
export function ProjectTrackingSample() {
  const [reviewed,setReviewed]=useState(false);
  return <section className="hrgx hrgx-block hrgx-quick" id="tracking"><div><p className="hrgx-label">Project tracking preview</p><h2>Know where <em>you stand.</em></h2><p>See how a client could check milestones, find the next decision and follow the project in one place.</p><p className="hrgx-note">This is a sample, not a live portal or a client record.</p></div><div className="hrgx-panel"><p className="hrgx-label">Sample project · Cedar Court</p><h3>Your next step</h3><p>Review the layout so the team can finish its permit checklist.</p><details><summary>Review sample layout decision</summary><p>Check the entry, bedroom and patio. This sample doesn’t authorize work.</p><button className="hrgx-button outline" type="button" onClick={()=>setReviewed(true)} disabled={reviewed}>{reviewed?'Reviewed':'Mark reviewed in demo'}</button></details><ol className="hrgx-milestones"><li>Project setup <strong>Complete</strong></li><li>Layout review <strong aria-live="polite">{reviewed?'Reviewed':'In progress'}</strong></li><li>Plans and permits <strong>Upcoming</strong></li></ol></div></section>;
}
