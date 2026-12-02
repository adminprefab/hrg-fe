import assert from 'node:assert/strict';import {prepare,simulate,publish,submitLive} from '../scripts/virtual-build-production.mjs';
const input={projectId:'portfolio',revision:'public-reference',source:{id:'adu-batten',visibility:'public',approved:true},view:'exterior'};
assert.equal(simulate(prepare(input)).output,null);assert.throws(()=>prepare({...input,source:{...input.source,visibility:'private'}}));assert.throws(()=>prepare({...input,revision:''}));assert.throws(publish);assert.throws(submitLive);console.log('5 sandbox checks passed');
