import { buildProject, money, PRICING } from './projectPricing';
import { priceRange } from './finishPricing';

export const projectTypes={home:'New prefab home',addition:'Home addition',adu:'Backyard home / ADU',other:'Another prefab project'};
export const projectExamples=[
  ['studio','Compact studio',600,'Studio / 1 bath','adu','A compact space with oversized glass doors for daylight.',0],
  ['family','Indoor-outdoor family home',1500,'3 bed / 2 bath','home','Large openings and a covered patio connect the living room to the outdoors.',1],
  ['california','California two-bedroom',1000,'2 bed / 2 bath','adu','A flat roof, broad glazing and warm accents keep the form simple.',2],
  ['guest','Poolside guest house',1200,'2 bed / 2 bath','adu','Shaded patios and expansive glass connect the guest space to the yard.',3],
  ['glass','Glass-front studio',750,'Studio / 1 bath','adu','A low roof and floor-to-ceiling glass make room for a quiet retreat.',4],
  ['pool','Prefab pool',480,'Pool dimensions approx. 12 × 40 ft',null,'Factory-built pool with integrated entry steps.',5]
].map(([id,title,sf,rooms,type,description,i])=>({id,title,sf,rooms,type,description,img:`/experience/photos/project-${i}.webp`}));

export function estimatePreset(search) {
  const q=new URLSearchParams(search);
  const example=projectExamples.find(p=>p.id===q.get('example')&&p.type);
  const rawType=example?.type||q.get('type');
  const rawSize=example?.sf??Number(q.get('sf'));
  const type=Object.hasOwn(projectTypes,rawType)?rawType:'';
  const sf=Number.isInteger(rawSize)&&rawSize>=PRICING.sfMin&&rawSize<=PRICING.sfLargeMax?String(rawSize):'';
  const scope=(q.get('scope')||'').split(',').filter(x=>['materials','planning','site'].includes(x));
  const only=(key,options)=>options.includes(q.get(key))?q.get(key):'';
  const siteAnswers={slope:only('slope',['Flat','Slope']),plumbing:only('plumbing',['Yes','No']),drawings:only('drawings',['Yes']),permits:only('permits',['Yes'])};
  return {example,type,sf,scope:[...new Set(scope)],siteAnswers};
}

export function estimateResult({size,materials,planning,site,slope='',plumbing='Yes',drawings='',permits=''}) {
  const sf=Number(size);
  if(!Number.isInteger(sf)||sf<PRICING.sfMin||sf>PRICING.sfLargeMax) return null;
  const p=buildProject({sf,materials,siteWork:site,plumbing,landDevAnswers:{lot_slope:slope,has_drawings:drawings,has_permits:permits}});
  let rows=[];
  if(materials) rows.push(['Prefab materials',p.mats],['Delivery allowance',p.del]);
  if(planning) rows.push(...p.landDev.map(x=>[x.label,x.amount]));
  if(site) {
    rows.push(['Contractor site work and assembly',p.siteWork.base]);
    if(p.siteWork.slope) rows.push(['Slope allowance',p.siteWork.slope]);
    if(p.siteWork.credit) rows.push(['No-plumbing adjustment',p.siteWork.credit]);
  }
  const subtotal=rows.reduce((sum,row)=>sum+row[1],0), range=priceRange(subtotal);
  return {rows,display:subtotal?money(range.low)+' to '+money(range.high):'No allowance for selected items'};
}
