import test from 'node:test';
import assert from 'node:assert/strict';
import { buildProject } from '../src/lib/projectPricing.js';

test('standard 800 square foot materials and delivery are consistent across scopes', () => {
  const materials = buildProject({ sf: 800, plumbing: 'Yes', siteWork: false });
  const turnkey = buildProject({ sf: 800, plumbing: 'Yes', siteWork: true });
  assert.equal(materials.mats, 80000);
  assert.equal(materials.del, 17600);
  assert.equal(materials.total, 127600);
  assert.equal(turnkey.mats + turnkey.del, 97600);
  assert.equal(turnkey.total, 250600);
});

test('no budget is shown before a valid project size', () => {
  assert.equal(buildProject({ sf: 0, siteWork: true }).total, 0);
});
