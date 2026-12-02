import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Box, Map, RotateCcw } from "lucide-react";
import { conceptSpec } from "./conceptSpec";
import "./virtualBuild.css";

const VIEWS = ["Overview", "Front", "Garden", "Aerial"];
const STORY_HEIGHT = 3.05;

function buildScene(scene, spec) {
  const surfaces = [];
  function material(color, roughness = .9) {
    const item = new THREE.MeshStandardMaterial({ color, roughness });
    surfaces.push(item);
    return item;
  }
  const cladding = material(spec.skin.color);
  const grooves = material(new THREE.Color(spec.skin.color).multiplyScalar(.78));
  const roof = material("#393e36");
  const trim = material("#293c34");
  const glass = material("#5b7b84", .25);
  const timber = material("#a27b55");
  const pavement = material("#c4bba7");
  const podium = material("#a0a78f");
  const grass = material("#7b8b71");
  const leaf = material("#556d51");
  const leafLight = material("#799066");
  const earth = material("#dad7cb");
  function add(geometry, x, y, z, mat) {
    const mesh = new THREE.Mesh(geometry, mat);
    mesh.position.set(x, y, z);
    scene.add(mesh);
    return mesh;
  }
  const box = (w, h, d, x, y, z, mat) => add(new THREE.BoxGeometry(w, h, d), x, y, z, mat);
  const fullWidth = 2 * Math.max(...spec.volumes.map(v => Math.abs(v.x) + v.w / 2));
  const fullDepth = 2 * Math.max(...spec.volumes.map(v => Math.abs(v.z) + v.d / 2));
  box(fullWidth + 6, .23, fullDepth + 6.8, 0, -.27, .5, podium);
  box(fullWidth + 5.8, .06, fullDepth + 6.6, 0, -.125, .5, grass);
  box(fullWidth + 5.8, .045, .9, 0, -.065, fullDepth / 2 + 3.0, pavement);
  const s = Math.max(1, Math.sqrt(fullWidth * fullDepth) / 12);
  for (const [x, z, a, pale] of [
    [-fullWidth / 2 - 1.4, -fullDepth / 2 - .5, 1.00, false],
    [fullWidth / 2 + 1.0, -fullDepth / 2 - .7, 1.12, true],
    [fullWidth / 2 + 1.45, fullDepth / 2 + .65, .63, false],
    [-fullWidth / 2 - .9, fullDepth / 2 + .52, .48, true],
  ]) {
    const factor = Math.min(1.35, s) * a;
    box(.15 * factor, 1.24 * factor, .15 * factor, x, .62 * factor, z, timber);
    const crown = add(new THREE.IcosahedronGeometry(.82 * factor, 1), x, 1.8 * factor, z, pale ? leafLight : leaf);
    crown.scale.y = 1.28;
    crown.rotation.y = a * 2;
  }
  box(1200, .1, 1200, 0, -.47, 0, earth);

  function pane(w, h, x, y, z, rot = 0, door = false) {
    const make = (width, height, depth, xx, yy, pad, mat) => {
      const m = box(width, height, depth, x + Math.cos(rot) * xx + Math.sin(rot) * pad, y + yy, z - Math.sin(rot) * xx + Math.cos(rot) * pad, mat);
      m.rotation.y = rot;
      return m;
    };
    make(w + .12, h + .12, .055, 0, 0, 0, trim);
    make(w, h, .044, 0, 0, .035, door ? timber : glass);
    if (!door) {
      make(.045, h, .04, 0, 0, .06, trim);
      make(w, .037, .04, 0, h * .25, .06, trim);
    } else make(.03, h * .30, .04, w * .33, -.14, .075, trim);
  }

  for (const { w, d, x, z } of spec.volumes) {
    const h = STORY_HEIGHT * spec.levels;
    box(w + .18, .22, d + .18, x, .025, z, pavement);
    box(w, h, d, x, h / 2 + .14, z, cladding);
    if (spec.skin.siding) {
      const step = Math.max(.32, w / 30);
      for (let v = step; v < w - .02; v += step) {
        const xx = x - w / 2 + v;
        box(.019, h, .025, xx, h / 2 + .14, z + d / 2, grooves);
        box(.019, h, .025, xx, h / 2 + .14, z - d / 2, grooves);
      }
    }
    const count = Math.min(5, Math.max(2, Math.ceil(spec.bed / spec.volumes.length / spec.levels) + 1));
    const gap = w / (count + 1);
    const bay = Math.min(1.95, gap * .69);
    const doorX = x - w / 2 + gap * Math.ceil(count / 2);
    for (let floor = 0; floor < spec.levels; floor++) {
      for (let ix = 1; ix <= count; ix++) {
        const xx = x - w / 2 + gap * ix;
        const isDoor = floor === 0 && ix === Math.ceil(count / 2);
        pane(isDoor ? Math.min(1.05, bay) : bay, isDoor ? 2.2 : 1.42, xx, floor * STORY_HEIGHT + (isDoor ? 1.28 : 1.7), z + d / 2 + .04, 0, isDoor);
        pane(bay, floor === 0 ? 1.66 : 1.40, xx, floor * STORY_HEIGHT + 1.70, z - d / 2 - .04, Math.PI);
      }
      for (const side of [-1, 1]) {
        pane(Math.min(1.35, d * .28), spec.bath >= 2 ? 1.0 : 1.30, x + side * (w / 2 + .045), floor * STORY_HEIGHT + 1.77, z - d * .18, side * Math.PI / 2);
      }
      if (floor > 0) box(w + .024, .053, d + .024, x, floor * STORY_HEIGHT + .14, z, grooves);
    }
    for (let i = 0; i < 4; i++) box(1.32, .075, .54, doorX, -.05, z + d / 2 + .41 + i * .60, pavement);
    if (spec.roof === "gable") {
      const rise = spec.architecture === "Coastal" ? Math.min(1.45, w * .12) : Math.min(2.25, w * .19);
      const section = new THREE.Shape().moveTo(-w / 2 - .19, 0).lineTo(0, rise).lineTo(w / 2 + .19, 0).closePath();
      const pitch = Math.atan(rise / (w / 2 + .19));
      add(new THREE.ExtrudeGeometry(section, { depth: d, bevelEnabled: false }), x, h + .13, z - d / 2, cladding);
      for (const side of [-1, 1]) {
        const slope = box(Math.hypot(w / 2 + .19, rise) + .07, .11, d + .49, x + side * (w / 4 + .095), h + .20 + rise / 2, z, roof);
        slope.rotation.z = -side * pitch;
      }
    } else if (spec.roof === "shed") {
      const rise = Math.min(1.4, w * .13);
      const section = new THREE.Shape().moveTo(-w / 2, 0).lineTo(-w / 2, rise).lineTo(w / 2, 0).closePath();
      add(new THREE.ExtrudeGeometry(section, { depth: d, bevelEnabled: false }), x, h + .13, z - d / 2, cladding);
      const slab = box(Math.hypot(w, rise) + .45, .16, d + .44, x, h + .22 + rise / 2, z, roof);
      slab.rotation.z = -Math.atan(rise / w);
    } else box(w + .55, .20, d + .55, x, h + .23, z, roof);
  }
  return { span: Math.max(fullWidth, fullDepth, 5), peak: STORY_HEIGHT * spec.levels + 2.25, surfaces };
}

function Scene({ spec, view, revision, onUnavailable }) {
  const node = useRef(null);
  const setView = useRef(null);
  useEffect(() => {
    const mount = node.current;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "low-power" }); }
    catch { onUnavailable(true); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.domElement.setAttribute("aria-hidden", "true");
    mount.append(renderer.domElement);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#e8e4d8");
    scene.add(new THREE.HemisphereLight(0xfff9eb, 0x8b8e7a, 2.35));
    const sun = new THREE.DirectionalLight(0xffefe0, 2.2);
    sun.position.set(-7, 14, 6);
    scene.add(sun);
    const { span, peak, surfaces } = buildScene(scene, spec);
    const camera = new THREE.PerspectiveCamera(42, 1, .08, Math.max(145, span * 8));
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.maxPolarAngle = Math.PI * .47;
    controls.minPolarAngle = .15;
    // OrbitControls writes touch-action:none; retain vertical page scrolling.
    renderer.domElement.style.touchAction = "pan-y";
    let current = 0;
    let lost = false;
    const render = () => { if (!lost) renderer.render(scene, camera); };
    controls.addEventListener("change", render);
    setView.current = (index) => {
      current = index;
      const b = Math.max(span + 3.5, peak);
      const fit = camera.aspect < 1.25 ? 1.25 / camera.aspect : 1;
      const pos = [[.83, .62, 1.03], [0, .25, 1.43], [-.76, .48, -1.12], [.75, 1.20, .57]][index];
      camera.position.set(pos[0] * b * fit, pos[1] * b * fit + 1.5, pos[2] * b * fit);
      controls.target.set(0, Math.min(2.7, peak * .45), 0);
      controls.update();
      render();
    };
    const onResize = () => {
      const { width, height } = mount.getBoundingClientRect();
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      setView.current(current);
    };
    const observer = new ResizeObserver(onResize);
    observer.observe(mount);
    const lostContext = (event) => { event.preventDefault(); lost = true; onUnavailable(true); };
    renderer.domElement.addEventListener("webglcontextlost", lostContext);
    onResize();
    return () => {
      observer.disconnect();
      setView.current = null;
      controls.dispose();
      renderer.domElement.removeEventListener("webglcontextlost", lostContext);
      scene.traverse(object => { if (object.isMesh) object.geometry.dispose(); });
      surfaces.forEach(entry => entry.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [spec, onUnavailable]);
  useEffect(() => { setView.current?.(view); }, [view, revision, spec]);
  return <div className="hrg-vb-stage" ref={node} aria-hidden="true" />;
}

function Plan({ spec }) {
  const [level, setLevel] = useState(0);
  if (!spec.floorPlanSupported) return <p className="hrg-vb-fallback" role="status">A floor plan isn’t available for this configuration. Your 3D concept still shows the selected building volumes.</p>;
  const activeLevel = Math.min(level, spec.levels - 1);
  const upper = activeLevel !== 0;
  const rooms = (() => {
    const beds = spec.levels === 1 ? spec.bed : upper ? Math.ceil(spec.bed / 2) : Math.floor(spec.bed / 2);
    const baths = Math.ceil(spec.bath);
    const upperBaths = spec.levels === 2 ? Math.floor(baths / 2) : 0;
    const floorBaths = upper ? upperBaths : baths - upperBaths;
    const powderHere = spec.bath % 1 !== 0 && (upperBaths > 0 ? upper : !upper);
    return [
      ...(upper ? ["Landing"] : ["Living / kitchen"]),
      ...Array.from({ length: beds }, (_, i) => "Bedroom " + (i + 1 + (upper ? Math.floor(spec.bed / 2) : 0))),
      ...Array.from({ length: floorBaths }, (_, i) => powderHere && i === floorBaths - 1 ? "Powder room" : "Bath"),
    ];
  })();
  const [common, ...rest] = rooms;
  return <div className="hrg-vb-plan">
    {spec.levels > 1 && <div className="hrg-vb-controls" aria-label="Concept plan levels" role="group">
      {Array.from({length: spec.levels}, (_, i) => <button key={i} type="button" aria-pressed={activeLevel === i} onClick={() => setLevel(i)}>Level {i + 1}</button>)}
    </div>}
    <div className="hrg-vb-plan-drawing" role="img" aria-label={`Level ${activeLevel + 1} conceptual space diagram: ${rooms.join(", ")}`}>
      <svg viewBox="0 0 420 250" aria-hidden="true" className="hrg-vb-plan-svg">
        <rect x="20" y="20" width="380" height="210" rx="1" fill="#ebe6d8" stroke="#285347" strokeWidth="3"/>
        <rect x="25" y="25" width={rest.length ? 133 : 370} height="200" fill="#dce3d8" stroke="#a6b8ad"/>
        <text x={rest.length ? 91 : 210} y="121" textAnchor="middle">{common}</text>
        {rest.length > 0 && <rect x="162" y="25" width="27" height="200" fill="#faf7ee" stroke="#a6b8ad"/>}
        {rest.map((label, i) => {
          const cols = rest.length > 4 ? 3 : rest.length > 1 ? 2 : 1;
          const rows = Math.ceil(rest.length / cols);
          const x = 193 + (i % cols) * (202 / cols);
          const y = 25 + Math.floor(i / cols) * (200 / rows);
          return <g key={i}><rect x={x+2} y={y+2} width={202/cols-4} height={200/rows-4} fill={label.startsWith("Bedroom") ? "#eee7dc" : "#d6dedb"} stroke="#a6b8ad"/>
            <text x={x+101/cols} y={y+100/rows} textAnchor="middle" dominantBaseline="central">{label}</text></g>;
        })}
      </svg>
    </div>
    <p className="hrg-vb-note">Room relationships only. Not to scale; stairs, circulation and code requirements are not designed here.</p>
  </div>;
}

export default function ConceptPreview({ squareFeet, bedrooms, bathrooms, stories, configuration, style, finish }) {
  const spec = useMemo(() => conceptSpec({ squareFeet, bedrooms, bathrooms, stories, configuration, style, finish }), [squareFeet, bedrooms, bathrooms, stories, configuration, style, finish]);
  const [mode, setMode] = useState("3d");
  const [view, setView] = useState(0);
  const [revision, setRevision] = useState(0);
  const [unavailable, setUnavailable] = useState(false);
  return <section className="hrg-vb" aria-label="Virtual Build concept preview">
    <header className="hrg-vb-header">
      <div><p className="hrg-vb-eyebrow">HRG Virtual Build / Free concept</p><h3>See the shape of your home.</h3></div>
      <div className="hrg-vb-controls" role="group" aria-label="Preview type">
        <button type="button" aria-pressed={mode === "3d" && !unavailable} onClick={() => setMode("3d")} disabled={unavailable}><Box size={16} aria-hidden="true"/> 3D model</button>
        <button type="button" aria-pressed={mode === "plan" || unavailable} onClick={() => setMode("plan")}><Map size={16} aria-hidden="true"/> Floor plan</button>
      </div>
    </header>
    {unavailable && <p className="hrg-vb-fallback" role="status">3D isn’t available on this device. You can still review your concept details below.</p>}
    {mode === "3d" && !unavailable ? <>
      <Scene spec={spec} view={view} revision={revision} onUnavailable={setUnavailable} />
      <div className="hrg-vb-viewbar">
        <div className="hrg-vb-controls" role="group" aria-label="3D camera viewpoints">
          {VIEWS.map((name, i) => <button key={name} type="button" aria-pressed={view === i} onClick={() => { setView(i); setRevision(n => n + 1); }}>{name}</button>)}
          <button type="button" aria-label="Reset current 3D view" onClick={() => setRevision(n => n + 1)}><RotateCcw size={16} aria-hidden="true"/></button>
        </div>
        <p className="hrg-vb-note">Drag to rotate, or choose a viewpoint.</p>
      </div>
    </> : <Plan spec={spec} />}
    <ul className="hrg-vb-summary" aria-label="Concept selections">
      <li>{spec.area.toLocaleString("en-US")} sq ft</li><li>{spec.bed === 0 ? "Studio" : `${spec.bed} bed`}</li><li>{spec.bath} bath</li><li>{spec.levels} {spec.levels === 1 ? "story" : "stories"}</li><li>{spec.typology}</li><li>{spec.architecture}</li><li>{spec.skin.label}</li>
    </ul>
    <p className="hrg-vb-note">Concept visualization based on your selections. No site conditions have been modeled. Not a construction or permit drawing.</p>
  </section>;
}
