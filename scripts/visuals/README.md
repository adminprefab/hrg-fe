# Courtyard One | HRG Virtual Build

This is an original illustrative one-bedroom ADU concept for the public HRG homepage. It does not depict a client's property, an actual build or construction/permit plans. It is separate from the site-specific Project Builder.

- Entry, living, kitchen and bedroom come from one parametric Blender scene. The perspective and objects are identical for each finished/model pair. The model palette are for orientation and explanation, not engineering.
- Regenerate from the repo root with Blender 4.3 or later: `blender -b -P scripts/visuals/courtyard.py`. The PNGs are rendered to `/tmp/hrg-courtyard`. Optionally set `HRG_RENDER_ROOMS=entry,living` to render a subset; use `HRG_RENDER_SCALE=50` for quick framing checks.
- Encode the renders as WebP with the original dimensions of 1120×700. The intro poster uses the same living view at 800×500. Keep the poster below about 80 KB and individual views below about 150 KB where practical.
- Update scene alt text, captions, and the floor-map highlight in `CourtyardTour.jsx` if geometry or scene order changes.
- The homepage loads one lazy poster. The tour code and individual views download only after opt-in. No WebGL, camera permissions, generated request, personal data, or paid rendering service is needed by the visitor.
- Keep the existing `#build` and `#virtual-build` flows. Check the tour from the public homepage at desktop and phone widths: all four matched views, view-style tabs, map, wraparound navigation, close and focus return, builder link, and original personalized-preview link.

Run the browser smoke test with Playwright available and a running preview: `HRG_QA_URL=http://127.0.0.1:4173 node scripts/home-tour-browser.mjs`. It does not submit leads or send tracking events. The existing `scripts/virtual-build-browser.mjs` separately covers estimates, the personalized 3D tool, and synthetic lead submission with intercepted requests.
