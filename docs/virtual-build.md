# HRG Virtual Build | Technical and production template

## Public experience

The free preview is part of the same React Project Builder used on the homepage and at `/project-builder#virtual-build`. The standalone `/estimate` remodel calculator has separate pricing, submission and analytics and is intentionally unchanged.

| Input | Behavior |
| --- | --- |
| Square footage | Comes from the existing Project Builder size and uses the same minimum. The 800 sq. ft. example explicitly sets that size in Project Builder and updates the existing budget. |
| Rooms, levels, configuration, style, finish | Public selections are held in React memory. They drive illustrative massing and the supported room diagram. For two residences, area and room counts describe the combined program. No-plumbing selections disable bathrooms. |
| Camera | Drag to orbit or use the keyboard-operable named views. Fall back to concept details and the diagram if WebGL is unavailable. No autoplay. |
| Pricing | The same existing estimate object is shown alongside the preview. The visual choices are not priced inclusions or a quote. Pricing logic stays in `src/lib/projectPricing.js`. |
| Consultation | The preview links to the existing project review and contact paths. On an intentional lead submission, conceptual selections are sent in the existing notification details if the preview was opened. There is no new public endpoint, asset upload, or Meta event. |

The preview uses Three.js, lazy loads after the visitor opens it, and builds its entire scene locally. It sends no property address, identity, image or architectural drawing to render providers. Massing, landscaping and diagrams do not establish site fit, room dimensions, building-code compliance, priced finishes or permit approval. Unsupported configurations have no diagram rather than a misleading mock-up. No client-derived two-residence design is published.

## Premium production: one job, one revision

Use this template in a private project workspace. Krea and Runway are staff-operated for approved premium work, never called by a public visitor or triggered by a public form.

1. Record the job ID, approved source revision/date, asset checksum, view or shot ID, owner, rights, intended audience and render cost approval. Michael or the architectural reviewer locks geometry, openings, levels, site/grading and camera sequence. A floor plan alone is not enough to invent an elevation.
2. **Free dry run:** reuse `scripts/virtual-build-production.mjs` from the sandbox to prepare a revision-tagged Krea brief from an approved public/synthetic reference. It makes no network request, incurs no spend and cannot publish. Run `node --test tests/virtual-build-production.test.mjs`. Never put private source files, provider outputs or project manifests in `public/` or the frontend bundle.
3. **Premium stills:** verify authorized access, provider/workspace visibility, data use and retention/deletion, permissions for uploading the source, and the remaining job budget. For approved Krea production, use revision-pinned views, preserve geometry, and limit edits to the intended finish surfaces. For A/B finishes, use the same source camera and framing. Compare the result to the approved base, including areas where openings, eaves and grade meet the mask. Reject drift.
4. **Cinematic:** for approved Runway production, enhance the source-preserving shot sequence in segments when needed. Preserve windows, roof lines, perspectives, scale and grading across the full clip. Keep daylight, finish texture, and color consistent. Use the approved HRG narrator/voice settings, candid one-to-one delivery, subtle music and natural ambience. Archive narration settings privately.
5. **Review and deliver:** compare stills and the full motion against the architectural source; confirm music/voice/media rights, captions and branding; export MP4 at 1080p or higher through the approved private delivery channel. Record results and actual cost. Keep failed jobs out of the delivery set. A public portfolio release requires separate written release, visual review including distinctive geometry/site clues, stripped metadata and title blocks, and approval of each exported asset. An unlisted URL alone is not access control.

### Copyable project record

```text
Job ID:
Architectural source revision and checksum:
Approved asset IDs / view IDs:
Project owner / architectural reviewer:
Intended release: private client | separately approved public
Source upload and provider privacy approval:
Vendor and approved max spend / verified prior spend:
Krea model / reference / mask / prompt:
Runway model / shot timing / continuity:
Narration source and settings / audio rights:
Geometry and confidentiality review / date:
Output file IDs / captions / actual spend:
```

Before automation, require server-side identity and project isolation, narrow scoped credentials, durable budget reservations, idempotency and job audit, and a publish approval gate. The public frontend must never hold provider credentials. The $5 initial Krea pilot limit includes earlier use; do not assume unspent funds. This release makes no paid rendering calls.

## Release checks

- `npm run build`, `npm run lint`, and `node --test tests/*.test.mjs`.
- Confirm the new viewer by using it, at phone and desktop widths. Test controls, direct anchor navigation, model fallback, same total in the builder and preview, and the consultation link.
- Check homepage, references, standalone estimate, canonical URLs, sitemap, robots and retained tracking.
- Exercise lead validation and both success and failure with intercepted requests only; never create a fake live CRM record or fire a real Meta conversion.
- Verify the Vercel branch deployment before merging; after production changes, repeat on the public domain and check the exact commit. A failed production smoke test is a release issue, not a done state.
