import { buildProject, money, PRICING } from '@/lib/projectPricing';
import { priceRange } from '@/lib/finishPricing';
import {createLead,sendLeadEmail,trackLead} from "@/lib/leadEmail";
export function mountQuoteCart(section, initial = {}) {
const abort=new AbortController();
const on=(target,event,fn)=>target.addEventListener(event,fn,{signal:abort.signal});
const $=(s)=>section.querySelector(s);
const $$=(s)=>[...section.querySelectorAll(s)];
const selected=new Set();
const c=$('#q-form');
const input=(id)=>$('#q-'+id);
const val=(id)=>input(id).value.trim();
let current=1;
const names={materials:'Prefab materials and delivery',planning:'Plans and permits',site:'Site work and assembly'};
const copy=(id,text)=>{input(id).textContent=text;};
function go(step) {
  current=step;
  $$('[data-q-step]').forEach(el=>{
    if(Number(el.dataset.qStep)===step)el.setAttribute('aria-current','step');
    else el.removeAttribute('aria-current');
  });
  for(let i=1;i<=3;i++)input('stage-'+i).hidden=i!==step;
  input('draft').hidden=true;
  if(step===1 && !input('goal').value)input('goal').selectedIndex=0;
  if(step===3)review();
  input(['','property-title','scope-title','review-title'][step]).focus();
}
const values=()=>({
  street:val('address'), city:val('city'), state:val('state').toUpperCase(), zip:val('zip'),
  address:[val('address'),val('city'),val('state').toUpperCase()+' '+val('zip')].join(', '),
  project:val('type'), sf:Number(val('size')), slope:val('slope'), plumbing:val('plumbing'),
  drawings:val('drawings'), permits:val('permits')
});
function budget(data){
  if(!data.sf || data.sf<PRICING.sfMin || data.sf>PRICING.sfLargeMax)return [];
  const work=buildProject({sf:data.sf,plumbing:data.plumbing||'Yes',landDevAnswers:{lot_slope:data.slope,has_drawings:data.drawings,has_permits:data.permits},materials:selected.has('materials'),siteWork:selected.has('site')});
  const lines=[];
  if(selected.has('materials'))lines.push(['Prefab materials',work.mats],['Delivery allowance',work.del]);
  if(selected.has('planning'))work.landDev.forEach((line)=>lines.push([line.label,line.amount]));
  if(selected.has('site')){
    lines.push(['Contractor site work and assembly',work.siteWork.base]);
    if(work.siteWork.slope)lines.push(['Slope allowance until your site is confirmed',work.siteWork.slope]);
    if(work.siteWork.credit)lines.push(['No-plumbing adjustment',work.siteWork.credit]);
  }
  return lines;
}
function review(){
  const d=values(), lines=budget(d);
  const subtotal=lines.reduce((n,row)=>n+row[1],0);
  const range=priceRange(subtotal);
  const bounds=lines.length? (subtotal ? money(range.low)+'–'+money(range.high) : 'No allowance for selected items') : 'Size needed';
  copy('property-summary',d.project+' · '+(d.sf?d.sf.toLocaleString()+' sq ft · ':'')+d.address);
  copy('range',bounds);
  const l=input('line-items');
  l.replaceChildren();
  const entries=lines.length?lines:[...selected].map(key=>[names[key],null]);
  entries.forEach(([label,amount])=>{
    const row=document.createElement('li'), title=document.createElement('span'), cost=document.createElement('strong');
    title.textContent=label;cost.textContent=amount===null?'Needs review':amount===0?'Already in hand':money(amount);
    row.append(title,cost);l.append(row);
  });
  return {d,entries,bounds,subtotal};
}
on(c,'submit',ev=>{
  ev.preventDefault();
  if(current!==1||!c.reportValidity() || !val('address') || !val('city'))return;
  go(2);
});
$$('[data-scope]').forEach(b=>on(b,'click',()=>{
  const key=b.dataset.scope;
  if(selected.has(key))selected.delete(key);else selected.add(key);
  const active=selected.has(key);
  b.setAttribute('aria-pressed',String(active));
  b.setAttribute('aria-label',(active?'Remove ':'Add ')+names[key].toLowerCase());
  b.textContent=active?'Added · Remove':'Add to quote';
  input('review').disabled=!selected.size;
  copy('scope-status',selected.size?selected.size+' '+(selected.size===1?'item':'items')+' in your quote cart.':'No items added.');
}));
$$('[data-go-step]').forEach(b=>on(b,'click',()=>go(Number(b.dataset.goStep))));
on(input('review'),'click',()=>{if(selected.size)go(3);});
on(input('goal'),'change',()=>{input('draft').hidden=true;});
on(input('prepare'),'click',()=>{
  if(!selected.size)return;
  const {d,entries,bounds}=review();
  const title=val('goal')+' request';
  copy('draft-title',title+' prepared');
  input('draft-text').value=[title,d.address,d.project+' · '+(d.sf?d.sf+' sq ft':'size to confirm'),
    ...entries.map(([label,amount])=>label+' — '+(amount===null?'Needs review':money(amount))),
    'Starting budget for selected items: '+bounds,'Subject to property and local review. Not a construction quote.'].join('\n');
  copy('copy-status','');copy('send-status','');input('draft').hidden=false;input('name').focus();
});
on(input('copy'),'click',async()=>{
  const f=input('draft-text');
  try{await navigator.clipboard.writeText(f.value);copy('copy-status','Copied.');}
  catch{f.focus();f.select();copy('copy-status','Text selected. Copy it using your device controls.');}
});

let sending=false;
let sent=false;
const types={'New prefab home':'Standalone home','Home addition':'Attached Addition','Backyard home / ADU':'Backyard ADU','Another prefab project':'Something else','Not sure yet':'Not sure yet'};
on(input('send'),'click',async()=>{
  if(sending||sent||!selected.size)return;
  const full_name=val('name'), email=val('email'), phone=val('phone');
  if(!full_name||!email||!input('email').validity.valid){
    copy('send-status','Enter your name and a valid email address.');
    input(!full_name?'name':'email').focus();
    return;
  }
  const {d,entries,bounds,subtotal}=review();
  const requestType=val('goal');
  const details=[`Requested: ${requestType}`,`Project: ${d.project}`,`Scopes: ${[...selected].map(k=>names[k]).join('; ')}`,...entries.map(([label,amount])=>`${label}: ${amount === null ? 'Needs review' : money(amount)}`),`Starting budget: ${bounds}`,'Local requirements and contractor costs have not been verified.'].join('\n');
  const has=(name)=>selected.has(name);
  const part=(name)=>entries.find(([label])=>name===label)?.[1]??undefined;
  sending=true;input('send').disabled=true;copy('send-status','Sending your request…');
  try{
    await createLead({full_name,email,phone:phone||undefined,property_address:d.street,city:d.city,city_state:`${d.city}, ${d.state}`,zip_code:d.zip,project_type:types[d.project],final_sf:d.sf||undefined,
      plumbing:d.plumbing||undefined,scope_materials:has('materials'),scope_land_dev:has('planning'),scope_site_work:has('site'),expected_budget:d.sf?subtotal:undefined,
      materials_estimate:part('Prefab materials'),delivery_estimate:part('Delivery allowance'),message:details,lead_flow:'Project Quote Cart'});
    sent=true;copy('send-status','Your request was sent to HRG. Nothing was charged.');
    input('send').textContent='Request sent';
    await sendLeadEmail({full_name,email,phone:phone||'-',property_address:d.address,final_sf:d.sf||'-',scope_materials:has('materials')?'Yes':'No',scope_land_dev:has('planning')?'Yes':'No',
      scope_site_work:has('site')?'Yes':'No',expected_budget:d.sf?money(subtotal):'Size to confirm',lead_flow:'Project Quote Cart',details});
    trackLead({content_name:'Project Quote Cart'});
  }catch{
    copy('send-status','We couldn’t confirm delivery. Please try again.');
    input('send').disabled=false;
  }finally{sending=false;}
});
if(initial.projectType)input('type').value=initial.projectType;
if(initial.sf)input('size').value=initial.sf;
for(const field of ['slope','plumbing','drawings','permits']) {
  if(initial.siteAnswers?.[field]) input(field).value=initial.siteAnswers[field];
}
input('enabled').disabled=false;
for(const name of initial.scope||[]) {
  const control=section.querySelector(`[data-scope="${name}"]`);
  if(control)control.click();
}
return ()=>abort.abort();
}
