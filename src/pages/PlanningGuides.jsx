import React from "react";
import { Link, useParams } from "react-router-dom";
import PageHero from "@/components/shared/PageHero";
import { planningGuides } from "@/lib/planningGuides";
import PageNotFound from "@/lib/PageNotFound";
export default function PlanningGuides() {
 const { slug } = useParams();
 const guide = planningGuides.find(g => g.slug === slug);
 const updated = guide && new Intl.DateTimeFormat("en-US", {
   month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
 }).format(new Date(guide.dateModified || guide.datePublished || "2026-11-13"));
 if (slug && !guide) return <PageNotFound />;
 return <><PageHero image={null} breadcrumb="Planning guides" label="Plan with clarity" title={guide?.title || "A clearer path to your prefab project."} subtitle={guide?.intro || "Compare costs, project scopes and property requirements before choosing your next step."} />
 <section className="py-16 bg-brand-cream"><div className="max-w-3xl mx-auto px-6">
 {guide ? <article><p className="text-sm text-foreground/60 mb-8">By HRG Prefab · Updated {updated}</p>{guide.video && <figure className="mb-12">
   <video className="w-full aspect-video rounded-lg border border-border bg-background" controls playsInline preload="none" poster={guide.video.poster} aria-label={guide.video.label}>
     <source src={guide.video.src} type="video/mp4" />
     <track kind="captions" src={guide.video.captions} srcLang="en" label="English" default />
   </video>
   <figcaption className="mt-3 text-sm text-foreground/60">{guide.video.label}</figcaption>
 </figure>}{guide.related?.map(([id, text]) => <p key={id} className="mb-8"><Link className="font-semibold underline underline-offset-4" to={`/guides/${id}`}>{text}</Link></p>)}{guide.budgetRows &&<section className="mb-10">
   <h2 className="font-heading text-2xl font-semibold mb-4">Backyard home examples by size</h2>
   <p className="mb-4 text-foreground/80">Materials plus delivery only. These are planning examples, not installed prices.</p>
   <dl className="grid gap-4 sm:grid-cols-2">
     {guide.budgetRows.map(([size, materials, delivery, subtotal]) => <div key={size} className="rounded-lg border border-border bg-background p-4">
       <dt className="font-heading text-xl font-semibold">{size.toLocaleString("en-US")} sq. ft.</dt>
       <dd className="mt-1">{materials} materials + {delivery} delivery</dd>
       <dd className="mt-2 font-semibold">{subtotal} materials + delivery</dd>
     </div>)}
   </dl>
 </section>}{guide.sections.map(([title, paragraphs]) => <section className="mb-12" key={title}><h2 className="font-heading text-2xl font-semibold mb-4">{title}</h2>{paragraphs.map(p => <p className="mb-4 leading-relaxed text-foreground/80" key={p}>{p}</p>)}</section>)}{guide.sources?.length ? <section className="mb-12"><h2 className="font-heading text-2xl font-semibold mb-4">Official sources</h2><p className="mb-4">{guide.sourceNote || "Reviewed November 15, 2026. Confirm current scope with each provider."}</p><ul className="list-disc pl-6 space-y-2">{guide.sources.map(([label,href])=><li key={href}><a className="underline break-words" href={href}>{label}</a></li>)}</ul></section> : null}
 {["prefab-adu-cost", "prefab-adu-kits-own-contractor", "san-diego-backyard-home-planning", "los-angeles-backyard-home-planning", "inland-empire-backyard-home-planning", "miami-dade-backyard-home-planning"].includes(guide.slug) &&
    <p className="mb-10"><Link className="underline" to="/project-builder?type=adu#estimate">Get a starting backyard home estimate</Link><br/><a className="underline" href="/project-builder#build">Use the advanced calculator</a></p>}
 </article> : null}
 {(!guide || guide.slug.endsWith("backyard-home-planning")) && <nav aria-label="Regional backyard home guides" className="mb-12 rounded-xl border border-border bg-background p-5 md:p-7">
   <h2 className="font-heading text-2xl font-semibold mb-2">Planning in your area</h2>
   <p className="mb-5 text-foreground/80">Different permit offices review different addresses. Pick a local guide as a starting point. HRG serves the contiguous 48 states, subject to local requirements and service availability.</p>
   <ul className="grid gap-3 sm:grid-cols-2">
     {[
       ["los-angeles-backyard-home-planning", "Los Angeles"],
       ["inland-empire-backyard-home-planning", "Inland Empire"],
       ["san-diego-backyard-home-planning", "San Diego"],
       ["miami-dade-backyard-home-planning", "Unincorporated Miami-Dade"]
     ].filter(([id]) => id !== slug).map(([id, label]) => <li key={id}><Link className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4" to={`/guides/${id}`}>{label}</Link></li>)}
   </ul>
 </nav>}
 <nav aria-label="Planning guides" className="space-y-6">{planningGuides.filter(g=>g.slug !== slug && (guide || !g.slug.endsWith("backyard-home-planning"))).map(g=><article key={g.slug}><h2 className="font-heading text-xl font-semibold"><Link className="underline" to={`/guides/${g.slug}`}>{g.title}</Link></h2><p className="mt-2 text-foreground/70">{g.description}</p></article>)}</nav>
 <aside className="mt-12 border-t border-border pt-8"><h2 className="font-heading text-2xl font-semibold mb-4">Start with your property.</h2><p className="mb-6">Tell us your address, preferred size and target budget. We will help identify the next step.</p><div className="flex flex-wrap gap-5"><Link className="bg-brand-dark text-white px-6 py-3 rounded" to="/see-what-fits">Check my property</Link><Link className="underline py-3" to="/collection">Explore floor plans</Link><Link className="underline py-3" to="/faq">Project FAQs</Link></div></aside>
 </div></section></>;
}
