import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";

const viewpoints = [
  { title: "Site overview", note: "See how the studio footprint, arrival path and outdoor deck fit together.", position: [12, 8.5, 13], target: [0, 0.2, 0] },
  { title: "Entry and deck", note: "Move closer to the glazed entry and the raised deck that extends the usable space.", position: [6.1, 2.7, 7.6], target: [0.3, 1, 1.15] },
  { title: "Living area", note: "See how the living, work and kitchenette zones share a compact open layout.", position: [0.9, 1.9, 3.1], target: [-0.85, 1.25, -1.75] },
];

function populate(scene) {
  const material = (color) => new THREE.MeshStandardMaterial({color, roughness: 0.94});
  const [timber, frame, ivory, base, lawn, stone, rug, upholstery, countertop, leaf, seam] =
    [0xaa7a4e, 0x282b24, 0xede7d7, 0xbea584, 0x778063, 0xc6bcaa, 0xb9a377, 0x547367, 0xece3d1, 0x516743, 0x7d6044].map(material);
  const glass = new THREE.MeshStandardMaterial({color: 0x8fa9ac, opacity: 0.19, transparent: true, roughness: 0.3, depthWrite: false});
  const box = (width, height, depth, x, y, z, finish) => {
    const object = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), finish);
    object.position.set(x, y, z);
    scene.add(object);
  };
  box(31, 0.15, 31, 0, -0.49, 0, lawn);
  box(8.2, 0.3, 4.2, 0, -0.15, -0.3, stone);
  box(8, 0.14, 4.1, 0, 0.05, -0.3, base);
  box(7.7, 0.15, 2.1, 0, -0.2, 2.8, timber);
  for (let z = 1.85; z < 3.85; z += 0.16) box(7.68, 0.005, 0.008, 0, -0.121, z, seam);
  for (let i = 0; i < 8; i++) box(1.32, 0.045, 0.55, 1.75, -0.38, 4.35 + i * 0.72, stone);
  box(8, 2.8, 0.17, 0, 1.52, -2.35, ivory);
  box(0.17, 2.8, 4.05, -3.92, 1.52, -0.3, timber);
  box(0.17, 2.8, 4.05, 3.92, 1.52, -0.3, timber);
  // The canopy is intentionally open above the living area for the concept cutaway.
  box(8.35, 0.17, 1.2, 0, 2.99, -1.91, frame);
  box(8.35, 0.17, 0.28, 0, 2.99, 1.7, frame);
  box(0.24, 0.17, 4.35, -4.05, 2.99, -0.3, frame);
  box(0.24, 0.17, 4.35, 4.05, 2.99, -0.3, frame);
  for (const x of [-3.86, -2.55, -1.26, 1.42, 2.66, 3.86]) box(0.06, 2.8, 0.08, x, 1.52, 1.7, frame);
  box(2.56, 2.74, 0.025, -2.57, 1.51, 1.7, glass);
  box(2.41, 2.74, 0.025, 2.64, 1.51, 1.7, glass);
  box(2.53, 0.018, 1.85, -1.95, 0.137, 0.5, rug);
  box(0.79, 0.34, 2.45, -3.26, 0.33, 0.3, upholstery);
  box(0.21, 0.65, 2.45, -3.57, 0.47, 0.3, upholstery);
  for (const z of [-0.81, 1.4]) box(0.76, 0.43, 0.2, -3.26, 0.5, z, upholstery);
  box(0.56, 0.31, 1.08, -1.98, 0.3, 0.42, timber);
  box(2.48, 0.87, 0.55, 0.64, 0.57, -1.96, timber);
  box(2.52, 0.055, 0.62, 0.64, 1.03, -1.96, countertop);
  box(0.43, 0.024, 0.32, 1.26, 1.062, -1.96, frame);
  box(0.56, 0.72, 1.45, 3.44, 0.5, -0.7, timber);
  box(0.41, 0.43, 0.46, 2.78, 0.34, -0.6, upholstery);
  for (const [x, z, scale] of [[-6.4, -3.1, 1.2], [6.3, -2.7, 1], [-5.25, 2.85, 0.58], [6.7, 3.2, 0.68]]) {
    box(.13 * scale, 1.5 * scale, .13 * scale, x, .75 * scale - .42, z, timber);
    const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(.87 * scale, 1), leaf);
    crown.position.set(x, 1.56 * scale - .42, z);
    crown.scale.y = 1.26;
    scene.add(crown);
  }
}

export default function ConceptScene() {
  const stage = useRef(null);
  const view = useRef(null);
  const [stop, setStop] = useState(0);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const element = stage.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "low-power" });
    } catch {
      setUnavailable(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.domElement.setAttribute("aria-hidden", "true");
    element.append(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xd8d5c5);
    scene.fog = new THREE.FogExp2(0xd8d5c5, 0.028);
    const camera = new THREE.PerspectiveCamera(50, 1, .04, 60);
    scene.add(new THREE.HemisphereLight(0xfff9e3, 0x978d74, 2.35));
    const sun = new THREE.DirectionalLight(0xffedd2, 2.1);
    sun.position.set(-9, 10, 4);
    scene.add(sun);
    populate(scene);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.minDistance = 1;
    controls.maxDistance = 22;
    controls.maxPolarAngle = 1.54;
    // Camera stops replace wheel-zoom so the embedded viewer does not trap page scrolling.
    controls.enableZoom = false;
    controls.enablePan = false;
    renderer.domElement.style.touchAction = "pan-y";
    const draw = () => renderer.render(scene, camera);
    controls.addEventListener("change", draw);
    view.current = (index) => {
      camera.position.set(...viewpoints[index].position);
      controls.target.set(...viewpoints[index].target);
      controls.update();
      draw();
    };
    const onResize = () => {
      const {width, height} = element.getBoundingClientRect();
      if (width === 0 || height === 0) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      draw();
    };
    const observer = new ResizeObserver(onResize);
    observer.observe(element);
    const contextLost = (event) => { event.preventDefault(); setUnavailable(true); };
    renderer.domElement.addEventListener("webglcontextlost", contextLost);
    onResize();
    view.current(0);

    return () => {
      observer.disconnect();
      renderer.domElement.removeEventListener("webglcontextlost", contextLost);
      controls.dispose();
      const materials = new Set();
      scene.traverse((object) => {
        if (object.isMesh) {
          object.geometry.dispose();
          materials.add(object.material);
        }
      });
      materials.forEach((entry) => entry.dispose());
      renderer.dispose();
      renderer.domElement.remove();
      view.current = null;
    };
  }, []);

  function move(delta) {
    const next = (stop + delta + viewpoints.length) % viewpoints.length;
    setStop(next);
    view.current?.(next);
  }

  return (
    <div className="hrg-tours__frame">
      <div className="hrg-tours__scene" ref={stage} aria-label="Interactive studio concept">
        {unavailable && <p className="hrg-tours__fallback" role="status">This device can’t display the 3D model. The portfolio photo tours above still work.</p>}
      </div>
      <div className="hrg-tours__description">
        <p className="hrg-tours__kind">Illustrative 3D concept</p>
        <div aria-live="polite" aria-atomic="true">
          <p className="hrg-tours__counter">0{stop + 1} / 0{viewpoints.length}</p>
          <h3>{viewpoints[stop].title}</h3>
          <p>{viewpoints[stop].note}</p>
        </div>
        <p>Drag to rotate, or use the arrows to move between views. This is a sample layout, not a client project or construction plan.</p>
        <div className="hrg-tours__controls" role="group" aria-label="3D camera stops">
          <button type="button" aria-label="Previous 3D view" onClick={() => move(-1)} disabled={unavailable}><ArrowLeft size={20} aria-hidden="true" /></button>
          <button type="button" aria-label="Next 3D view" onClick={() => move(1)} disabled={unavailable}><ArrowRight size={20} aria-hidden="true" /></button>
          <button type="button" aria-label="Reset current 3D view" onClick={() => view.current?.(stop)} disabled={unavailable}><RotateCcw size={18} aria-hidden="true" /></button>
        </div>
      </div>
    </div>
  );
}
