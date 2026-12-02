export const policy=Object.freeze({mode:'sandbox',budgetCents:0,provider:'krea',network:false});
export function prepare({projectId,revision,source,view}){
 if(!projectId||!revision||!source||source.visibility!=='public'||source.approved!==true||!view) throw Error('Approved public source and revision required');
 return {projectId,revision,view,sourceId:source.id,provider:'krea',status:'draft',costCents:0,prompt:`Enhance the supplied ${view} only. Preserve geometry, openings, grading, pool dimensions and camera. Natural daylight, organic landscaping, physically believable materials, neutral color. Reject any architectural deviation.`};
}
export function simulate(job){if(job.status!=='draft')throw Error('Draft required');return {...job,status:'simulated',output:null,notice:'No render generated; no network request made.'};}
export function publish(){throw Error('Publishing disabled in sandbox');}
export function submitLive(){throw Error('Live provider disabled; API contract, credentials and budget approval required');}
