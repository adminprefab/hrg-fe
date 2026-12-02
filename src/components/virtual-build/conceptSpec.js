const clamp = (x, min, max, fallback) => x === null || x === undefined || x === "" || !Number.isFinite(Number(x)) ? fallback : Math.min(max, Math.max(min, Number(x)));
const clean = (x) => typeof x === "string" ? x.toLowerCase().trim() : "";

export function conceptSpec({ squareFeet, bedrooms, bathrooms, stories, configuration, style, finish } = {}) {
  const area = Math.round(clamp(squareFeet, 100, 20000, 800));
  const levels = Math.round(clamp(stories, 1, 3, 1));
  const bed = Math.round(clamp(bedrooms, 0, 12, 2));
  const bath = clamp(bathrooms, 0, 12, 1);
  const building = clean(configuration);
  const arch = clean(style);
  const exterior = clean(finish);
  const pair = /detached.*(pair|two)|two.*detached|two[- ]residence|separate|compound/.test(building);
  const duplex = !pair && /duplex|two[- ]unit|semi[- ]detached/.test(building);
  const linked = !pair && !duplex && /attached|house.*adu|home.*adu/.test(building);
  const ratio = /linear|long|narrow/.test(building) ? 2.1 : /compact|square/.test(building) ? 1.05 : /craftsman|farm|traditional/.test(arch) ? 1.23 : 1.46;
  const baseArea = area * 0.092903 / levels;
  const typology = pair ? "Two detached volumes" : duplex ? "Side-by-side duplex" : linked ? "Linked volumes" : "Single volume";
  const size = (a, aspect) => [Math.sqrt(a * aspect), Math.sqrt(a / aspect)];
  const [w, d] = size(pair || duplex ? baseArea / 2 : linked ? baseArea * 0.74 : baseArea, ratio);
  const [w2, d2] = linked ? size(baseArea * 0.26, 1.05) : [w, d];
  const volumes = pair || duplex
    ? [{ w, d, x: -(w + (pair ? 2.4 : 0)) / 2, z: 0 }, { w, d, x: (w + (pair ? 2.4 : 0)) / 2, z: 0 }]
    : linked ? [{ w, d, x: -w2 / 2, z: 0 }, { w: w2, d: d2, x: w / 2, z: (d - d2) / 2 }]
    : [{ w, d, x: 0, z: 0 }];
  const roof = /farm|craftsman|traditional|cottage|coastal|scandinav|gabl|mediterranean|spanish|tudor|classic/.test(arch) ? "gable"
    : /mid.century|butterfly|shed|shed roof/.test(arch) ? "shed" : "flat";
  const skin = /sage/.test(exterior) ? { label: "Sage siding", color: "#7d9074", siding: true }
    : /cedar|timber|wood|oak|warm|natural/.test(exterior) ? { label: "Natural wood", color: "#986e50", siding: true }
    : /charcoal|dark|black|metal/.test(exterior) ? { label: "Charcoal siding", color: "#454e47", siding: true }
    : /fiber|lap|panel/.test(exterior) ? { label: "Fiber cement", color: "#8c9285", siding: true }
    : /stone|brick/.test(exterior) ? { label: "Stone-tone exterior", color: "#b7a68b", siding: true }
    : { label: "Light stucco", color: "#dfd8c7", siding: false };
  const architecture = /coastal/.test(arch) ? "Coastal" : roof === "gable" ? (/farm/.test(arch) ? "Farmhouse" : "Pitched roof") : roof === "shed" ? "Shed roof" : "Modern";
  const floorPlanSupported = volumes.length === 1 && levels <= 2 && bed <= 6 && bath <= 4
    && area >= Math.max(250 * levels, 220 + bed * 85 + Math.ceil(bath) * 32);
  return { area, levels, bed, bath, volumes, typology, architecture, roof, skin, floorPlanSupported };
}
