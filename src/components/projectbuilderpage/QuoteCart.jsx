import React,{useEffect,useRef} from "react";
import {useLocation} from "react-router-dom";
import {estimatePreset,projectTypes} from "@/lib/experience";
import {mountQuoteCart} from "./quote-cart-controller";
import "./quote-cart.css";

export default function QuoteCart() {
  const root=useRef(null);
  const {search,hash}=useLocation();
  useEffect(()=>{
    const {type,sf,scope,siteAnswers}=hash==='#quote'?estimatePreset(search):{};
    return mountQuoteCart(root.current,{projectType:projectTypes[type],sf,scope,siteAnswers});
  },[search,hash]);
  return (
<section className="contact q-section" ref={root} id="quote" aria-labelledby="q-title">
  <div className="shell q-shell">
    <div className="q-intro">
      <p className="kicker">Your project</p>
      <h2 id="q-title">Build my project.</h2>
      <p className="lead">Tell us where you’re building and what you’d like priced. Put those pieces into one quote request.</p>
      <p className="q-private">No payment. Nothing is sent until you choose to submit.</p>
    </div>
    <div className="q-card">
      <ol className="q-steps" aria-label="Project Builder steps">
        <li data-q-step="1" aria-current="step">1. Property</li>
        <li data-q-step="2">2. Scope</li>
        <li data-q-step="3">3. Review</li>
      </ol>
      <form id="q-form" autoComplete="off"><fieldset id="q-enabled" disabled>
        <section id="q-stage-1" aria-labelledby="q-property-title">
          <h3 id="q-property-title" tabIndex="-1">Where are you building?</h3>
          <div className="q-fields">
            <label className="q-wide">Project street address<input id="q-address" name="address" autoComplete="street-address" maxLength="160" required /></label>
            <label>City<input id="q-city" name="city" autoComplete="address-level2" maxLength="80" required /></label>
            <label>State<input id="q-state" name="state" autoComplete="address-level1" pattern="[A-Za-z]{2}" maxLength="2" title="Two-letter U.S. state code, such as CA" required /></label>
            <label>ZIP code<input id="q-zip" name="zip" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{5}" maxLength="5" required /></label>
            <label>What are you building?<select id="q-type" name="type" required><option value="">Choose one</option><option>New prefab home</option><option>Home addition</option><option>Backyard home / ADU</option><option>Another prefab project</option><option>Not sure yet</option></select></label>
            <label>Approximate size (sq ft)<input type="number" id="q-size" name="size" min="100" max="20000" step="1" inputMode="numeric" aria-describedby="q-size-note" /></label>
          </div>
          <p id="q-size-note" className="q-note">No size yet? You can still put together a proposal request.</p>
          <details className="q-options"><summary>Add property details if you know them</summary>
            <div className="q-fields">
              <label>Is the building area flat?<select id="q-slope" name="slope"><option value="">Not sure</option><option value="Flat">Yes, mostly flat</option><option value="Slope">No, it slopes</option></select></label>
              <label>Will it need plumbing?<select id="q-plumbing" name="plumbing"><option value="">Not sure</option><option value="Yes">Yes</option><option value="No">No</option></select></label>
              <label>Do you have drawings?<select id="q-drawings" name="drawings"><option value="">Not yet / not sure</option><option value="Yes">Yes</option></select></label>
              <label>Do you have permits?<select id="q-permits" name="permits"><option value="">Not yet / not sure</option><option value="Yes">Yes</option></select></label>
            </div>
          </details>
          <div className="q-actions"><button className="btn primary" type="submit">Choose what to price</button></div>
        </section>
        <section id="q-stage-2" aria-labelledby="q-scope-title" hidden>
          <h3 id="q-scope-title" tabIndex="-1">What would you like priced?</h3>
          <p>Add one item or several. This is a quote cart, not a purchase.</p>
          <ul id="q-choices" className="q-choices">
            <li><div><strong>Prefab materials &amp; delivery</strong><span>The building package delivered to the property.</span></div><button className="btn ghost" type="button" data-scope="materials" aria-pressed="false" aria-label="Add prefab materials and delivery">Add to quote</button></li>
            <li><div><strong>Plans &amp; permits</strong><span>Help with drawings, engineering and permit coordination.</span></div><button className="btn ghost" type="button" data-scope="planning" aria-pressed="false" aria-label="Add plans and permits">Add to quote</button></li>
            <li><div><strong>Site work &amp; assembly</strong><span>A planning allowance for the licensed contractor you hire separately.</span></div><button className="btn ghost" type="button" data-scope="site" aria-pressed="false" aria-label="Add site work and assembly">Add to quote</button></li>
          </ul>
          <p id="q-scope-status" className="q-note" role="status">No items added.</p>
          <div className="q-actions"><button className="btn primary" type="button" id="q-review" disabled>Review my quote cart</button><button className="q-text" type="button" data-go-step="1">Back to property</button></div>
        </section>
        <section id="q-stage-3" aria-labelledby="q-review-title" hidden>
          <h3 id="q-review-title" tabIndex="-1">Review your quote cart.</h3>
          <p id="q-property-summary" className="q-summary"></p>
          <ul id="q-line-items" className="q-lines"></ul>
          <div className="q-budget"><span>Starting budget for selected items</span><strong id="q-range"></strong></div>
          <p className="q-note">Budget uses HRG’s standard rates, your size and your answers. It does not verify what’s allowed at this address. Local fees, site conditions and contractor bids still need review.</p>
          <label className="q-goal">What do you want next?<select id="q-goal"><option>Planning estimate</option><option>Project proposal</option></select></label>
          <div className="q-actions"><button className="btn primary" type="button" id="q-prepare">Prepare my request</button><button className="q-text" type="button" data-go-step="2">Edit quote cart</button></div>
          <div id="q-draft" className="q-draft" hidden>
            <strong id="q-draft-title">Request prepared</strong>
            <p className="q-note">Add your contact details to send the address and selected scope to HRG. This does not place an order or schedule construction.</p>
            <div className="q-fields">
              <label>Name<input id="q-name" maxLength="120" autoComplete="name" /></label>
              <label>Email<input type="email" id="q-email" maxLength="180" autoComplete="email" /></label>
              <label>Phone (optional)<input type="tel" id="q-phone" maxLength="32" autoComplete="tel" /></label>
            </div>
            <label>Request summary<textarea id="q-draft-text" readOnly rows="5"></textarea></label>
            <div className="q-actions"><button className="btn primary" type="button" id="q-send">Send to HRG</button><button className="q-text" type="button" id="q-copy">Copy request</button></div>
            <p id="q-send-status" className="q-note" role="status"></p>
            <p id="q-copy-status" className="q-note" role="status"></p>
          </div>
        </section>
      </fieldset></form>
    </div>
  </div>
</section>
  );
}
