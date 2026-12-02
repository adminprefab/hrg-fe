import test from "node:test";
import assert from "node:assert/strict";
import { conceptSpec } from "../src/components/virtual-build/conceptSpec.js";

test("selected area is conserved across one, two and linked masses", () => {
  for (const squareFeet of [100, 800, 1400, 20000]) {
    for (const stories of [1, 2, 3]) {
      for (const [configuration, count] of [["detached", 1], ["two-residence", 2], ["attached", 2]]) {
        const spec = conceptSpec({ squareFeet, stories, configuration });
        assert.equal(spec.volumes.length, count);
        assert(spec.volumes.every(v => Number.isFinite(v.w) && Number.isFinite(v.d) && v.w > 0 && v.d > 0));
        const combined = spec.volumes.reduce((sum, v) => sum + v.w * v.d, 0) * stories;
        assert(Math.abs(combined - squareFeet * 0.092903) < 1e-7);
      }
    }
  }
});

test("room, style and finish inputs survive normalization without inventing an unsupported plan", () => {
  const small = conceptSpec({ squareFeet: 100, stories: 2, bedrooms: 0, bathrooms: 0 });
  assert.equal(small.bed, 0);
  assert.equal(small.bath, 0);
  assert.equal(small.floorPlanSupported, false);
  const common = { squareFeet: 1600, stories: 2, bedrooms: 3, bathrooms: 2 };
  const standard = conceptSpec(common);
  const farmhouse = conceptSpec({ ...common, style: "farmhouse", finish: "charcoal" });
  assert.equal(standard.floorPlanSupported, true);
  assert.notEqual(farmhouse.roof, standard.roof);
  assert.notEqual(farmhouse.skin.color, standard.skin.color);
  assert.equal(conceptSpec({ ...common, configuration: "two-residence" }).floorPlanSupported, false);
});
