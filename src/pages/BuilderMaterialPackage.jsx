import React, { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import "./builder-material-package.css";

const salesEmail = "sales@hrgprefab.com";
const quoteItems = [
  ["Material schedule", "Quantities and specifications tied to the plan revision. We identify allowances, exclusions and proposed substitutions."],
  ["Delivered package price", "The package subtotal and freight to each site, including how we treat unloading and taxes. For multi-unit projects we also show delivered material cost per door."],
  ["Delivery by phase", "A proposed delivery sequence matched to your build schedule. A second address gets its own freight and site-access review."],
  ["Local review", "We flag items that need engineering or product documents. Your project team handles permits and approvals with the local authority."],
];

function PricingRequest() {
  const [compare, setCompare] = useState(false);
  const [shareLink, setShareLink] = useState(false);
  const [draft, setDraft] = useState(null);
  const [copyStatus, setCopyStatus] = useState("");
  const textArea = useRef(null);
  const resultHeading = useRef(null);
  const firstSite = useRef(null);

  function prepareDraft(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = key => String(data.get(key) || "").trim();
    const site = value("site");
    if (!site) {
      firstSite.current.setCustomValidity("Enter the address or city and state.");
      firstSite.current.reportValidity();
      return;
    }
    if (shareLink && !/^https?:\/\//i.test(value("planUrl"))) {
      form.elements.planUrl.setCustomValidity("Enter an http or https plan link.");
      form.elements.planUrl.reportValidity();
      return;
    }
    const secondSite = compare && value("secondSite");
    const subject = "Builder material package | " + site;
    const body = [
      "HRG team,",
      secondSite
        ? "Please price the same plan set at these two sites and show where freight, scope and local review items differ."
        : "Please price the materials on these plans for delivery to this site.",
      "Job location: " + site,
      secondSite && "Comparison location: " + secondSite,
      value("revision") && "Plan revision: " + value("revision"),
      shareLink ? "Plan link: " + value("planUrl") : "Plans: attached to this email.",
      "Wall preference: " + (value("wall") || "Use my plans"),
      value("timing") && "Procurement timing: " + value("timing"),
    ].filter(item => item !== false && item !== "").join("\r\n");
    const href = "mailto:" + salesEmail + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    setDraft({ href, text: "To: " + salesEmail + "\nSubject: " + subject + "\n\n" + body });
    setCopyStatus("");
    window.requestAnimationFrame(() => resultHeading.current?.focus());
  }

  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(draft.text);
      setCopyStatus("Request copied.");
    } catch {
      textArea.current.focus();
      textArea.current.select();
      setCopyStatus("The request is selected. Use your device’s Copy command.");
    }
  }

  return (
    <section id="builder-price" className="bp-intake">
      <div>
        <p className="bp-kicker">Request pricing</p>
        <h2>Price my plans <em>for this site.</em></h2>
        <p>Send your plan set and the job address. City and state are enough for a preliminary comparison.</p>
        <a className="bp-mail" href={"mailto:" + salesEmail}>{salesEmail}</a>
      </div>
      <div>
        <form hidden={Boolean(draft)} onSubmit={prepareDraft}>
          <label>Project location<input ref={firstSite} name="site" required maxLength={200} placeholder="Street address or city and state" onInput={event => event.currentTarget.setCustomValidity("")} /></label>
          <button className="bp-text-button" type="button" aria-controls="bp-site-b" aria-expanded={compare} onClick={() => setCompare(!compare)}>{compare ? "Remove second site" : "Compare a second site"}</button>
          <label id="bp-site-b" hidden={!compare}>Second location<input name="secondSite" disabled={!compare} maxLength={200} placeholder="Street address or city and state" /></label>
          <fieldset><legend>How will you share the plans?</legend>
            <label><input type="radio" name="source" checked={!shareLink} onChange={() => setShareLink(false)} /> Attach to my email</label>
            <label><input type="radio" name="source" checked={shareLink} onChange={() => setShareLink(true)} /> Share a plan link</label>
          </fieldset>
          <label hidden={!shareLink}>Plan link<input type="url" name="planUrl" placeholder="https://…" maxLength={1500} disabled={!shareLink} required={shareLink} onInput={event => event.currentTarget.setCustomValidity("")} /></label>
          <details><summary>Revision, wall preference and timing (optional)</summary>
            <label>Plan revision<input name="revision" maxLength={90} placeholder="Revision or drawing date" /></label>
            <label>Wall preference<select name="wall" defaultValue=""><option value="">Use my plans</option><option>Help me compare wall systems</option><option>Open-panel SIP</option><option>Closed-panel SIP</option><option>Light-gauge steel wall panels</option></select></label>
            <label>Procurement timing<input name="timing" maxLength={90} placeholder="When do you expect to buy?" /></label>
          </details>
          <p className="bp-hint">Review the draft, then open your email app or copy the request. {shareLink ? "Your plan link will be included." : "Attach your drawings before sending."}</p>
          <button className="bp-cta" type="submit">Prepare my email draft <ArrowUpRight size={17} /></button>
        </form>
        {draft && <div className="bp-result">
          <h3 tabIndex={-1} ref={resultHeading}>Your request is ready.</h3>
          <p>{shareLink ? "Review your details" : "Attach your drawings"} in your email app and send to {salesEmail}. If the app stays closed, copy the request below.</p>
          <button type="button" onClick={() => window.open(draft.href, "_blank", "noopener,noreferrer")} className="bp-cta">Open email app <ArrowUpRight size={17} /></button>
          <label>Request text<textarea readOnly rows={6} ref={textArea} value={draft.text} /></label>
          <button type="button" onClick={copyRequest} className="bp-text-button">Copy request</button>
          <span role="status">{copyStatus}</span>
          <button type="button" className="bp-text-button" onClick={() => { setDraft(null); window.requestAnimationFrame(() => firstSite.current?.focus()); }}>Edit project details</button>
        </div>}
      </div>
    </section>
  );
}

export default function BuilderMaterialPackage() {
  return <article className="builder-package">
    <section className="bp-hero">
      <div><p className="bp-kicker">HRG Builder Material Package</p><h1>Same plans.<em>Different jurisdiction.</em></h1>
        <p>A material schedule and delivered package price for the build you’re buying. Comparing two sites? Start with the same plan set.</p>
        <a className="bp-cta" href="#builder-price">Price my plans for this site <ArrowUpRight size={17} /></a>
      </div>
      <img src="/assets/builder-package/duplex.webp" alt="White architectural model of a duplex with paired entrances" width={1350} height={900} fetchPriority="high" />
    </section>
    <section className="bp-quote"><p className="bp-kicker">Inside the quote</p><h2>What lands <em>on site.</em></h2>
      <p>HRG supplies the agreed materials and coordinates delivery. Your team handles site work, foundations, utilities, installation, permits and inspections.</p>
      <dl>{quoteItems.map(([term, description]) => <div key={term}><dt>{term}</dt><dd>{description}</dd></div>)}</dl>
    </section>
    <section className="bp-systems">
      <img src="/assets/builder-package/plan-study.webp" alt="Architectural drawings laid out for a plan revision review" width={1350} height={900} loading="lazy" />
      <div><p className="bp-kicker">Wall systems</p><h2>Start with <em>the drawings.</em></h2>
        <p>We quote the specified wall system. If you request another option, we identify it as a proposed alternate.</p>
        <h3>Structural insulated panels</h3><p>Open-panel and closed-panel configurations are reviewed against the plans and supplier details.</p>
        <h3>Light-gauge steel wall panels</h3><p>We price the assembly where project engineering and local documentation support its use.</p>
      </div>
    </section>
    <PricingRequest />
  </article>;
}
