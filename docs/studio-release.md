# HRG public website: Studio release

Deployment target: the existing HRG Prefab Vite project. The sibling static site in
`sites/remodel` and the estimate host's rewrite and standalone form are intentionally unchanged.

## Content gates

- `src/lib/pressCoverage.js` takes published article URLs, publisher names, and headlines.
  The carousel displays first-party planning guides until qualifying HRG coverage is live.
  Mark sponsored coverage as such. Use publisher marks only after confirming rights.
- Portfolio photo tours use already-public HRG materials. The interactive 3D scene
  is an illustrative prefab studio, not as-built geometry or a client's project.
  Upload only approved public assets when adding project-specific tours.
- The existing Design Studio handles model-specific finishes. Its pricing does not
  change the general Project Builder planning allowance. The project builder already
  accepts existing plans and property information; no live survey, setbacks model or
  client payment/status integration is implied by the marketing site.

## Verify

Run `npm ci`, `npm run build`, `npm run lint`, and `node --test tests/*.test.mjs`.
Preview on desktop and mobile. Exercise portfolio navigation and WebGL fallback;
verify estimated scope totals, navigation, the sitemap, canonical URLs and legacy
estimate host. For lead tests, stub storage, notifications and Meta on a local
browser or use an approved isolated QA destination, never live demo submissions.
