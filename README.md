# Women and Systematic Erasure

**[womenhistory.vercel.app](https://womenhistory.vercel.app)**

An interactive visual essay on the women history left out: Nobel prizes, products designed around men, legal rights in five countries, and a gallery of 25 pioneers. Started in August 2025 and reworked in September 2026. Built with SvelteKit, GSAP and D3.

Every push to `main` goes live on Vercel. This repo was called `Womenhistory` until December 2026.

## Run locally

```sh
npm install
npm run dev -- --host 127.0.0.1
```

Open the local URL printed by Vite. It uses the next free port if 5173 is occupied.

```sh
npm run build
npm run preview -- --host 127.0.0.1
```

## Scrolling and interaction checks

- Scroll through the introduction, then forward and backward through all four Nobel stories. The chart should stay beside the stories and update the active scientist.
- Hover or touch the Nobel chart to inspect a year. Tab to its year selector and use arrow keys, Home, or End; Escape returns to the active story.
- On a wide, tall desktop window, the Blueprint exhibits move horizontally and release into the gallery after the final exhibit. Phones and short windows use a vertical layout.
- Resize between desktop and phone widths while reading. No stale pins or horizontal page overflow should remain.
- The nine quote and chapter interstitials, including the gallery introduction, move their complete text block with scrolling over a fixed backdrop. Its pastel color holds steady through each reading span, then blends toward the next part of the story. These sections never pin; reduced motion uses normal document flow and the original background.
- Use the rights chart arrows to move between seven topics. Dates stay visible; selecting a country opens its explanation and source links. “Notes & sources” can reveal all five notes, and “Read all five country notes” returns keyboard focus to that disclosure. Changing topics closes the notes.
- Search the gallery by name, field, or contribution; filter by field and birth year; sort by name or birth year. Reset empty results. On desktop, selecting a portrait updates the sticky side panel and its previous/next controls follow the filtered results. The reading panel scrolls with native browser behavior. On compact screens, read in a full-screen dialog and return with Back to gallery or Escape; focus returns to the selected card.
- With the system's reduced-motion preference enabled, the introduction and Blueprint use normal flow and decorative bubbles stop.

The Nobel chart renders native SVG from bundled local data, with no Observable or remote data loading. `src/lib/data/nobel-cumulative.json` contains annual cumulative recipient-award counts for 1901–2020, excluding Peace; shared-prize recipients each count once, and repeat winners count again. `src/lib/data/nobel-source.json` records the official Nobel data source and reconciliation. The original notebook stopped in 2019 despite its 2020 label; the local series includes the missing 2020 awards, ending at 786 awards to men and 41 to women. Adobe Fonts still needs a network connection.

Each Nobel story includes citations beside its claims and two source links beneath the text. The eight references pair institutional histories from APS, King’s College London, NIST, and Cambridge with official Nobel award records. The wording distinguishes discovery dates from publication dates, acknowledges collaborators, and describes omission from a specific Nobel award rather than absence of all later recognition.

All 25 gallery entries have local portraits; their source credits and crop settings are recorded in `src/lib/data/portraits.json`. Every portrait, including Ada, renders through the same 39 × 49 canvas with a matching display aspect ratio. Ada’s original 240 × 360 artwork contains 39 × 57 unevenly sized color blocks; the renderer samples their centers to preserve all 39 columns and the central 49 rows without blending colors. Other photos are downsampled to this same grid; their source detail and contrast can still differ. Archival monochrome photos receive a subtle warm tint; color photos, paintings, and the existing Ada artwork retain their original colors.

## Rights timeline

`src/lib/data/rights-milestones.json` contains 35 country notes across seven historical topics, with 46 source references from 43 distinct pages. These are selected reforms and institutional milestones through 2025, not dates when every woman gained full equality. Notes distinguish enactment from enforcement, national from state or institutional scope, and heads of government from heads of state.

The chart uses a shared 1800–2025 scale. Voting retains documented male benchmarks; other topics show a single sourced milestone rather than the previous invented “before 1600” male baseline. The default view keeps the glass styling and visible dates. Explanations and source links remain in a native disclosure below the chart.

## Gallery content

The gallery shares the page’s translucent white surfaces, rose accents, pixel headings, and 39 × 49 pixel portraits in a responsive collection-and-detail layout. Names and fields are always visible; selection has a soft glass highlight and an accessible pressed state. Desktop starts with Ada Lovelace in focus. Below 1000px, selecting a portrait opens the same biography in a native dialog.

`src/lib/data/pioneers.json` contains collection metadata; `src/lib/data/biographies.json` contains 25 expanded biographies, 75 milestones, and 57 source references. Inline citations link directly to the historical sources, which are also listed at the end of each biography. The text distinguishes documented barriers and delayed recognition from achievements that were recognized during a subject's lifetime.

Photo-source captions are removed from the reading experience. Image provenance, licenses, and crop settings remain in `src/lib/data/portraits.json` and `static/assets/portraits/README.md`.

## Blueprint exhibits

`BlueprintModel.svelte` renders one continuously rotating 3D wireframe per exhibit: an articulated crash-test dummy, a medicine bottle, a respirator, and a smartphone. The original meshes in `src/lib/blueprint-meshes.js` use real depth coordinates projected onto a transparent canvas, without an additional 3D dependency. Models are illustrative and not to scale. Callouts reveal around the model on desktop; small screens place the model above the notes. Rotation respects reduced motion and stops when the model is offscreen or the tab is hidden.

`src/lib/data/blueprint-exhibits.json` records 11 claims with 10 linked source references from NHTSA, IIHS, NIH, FDA, AHA, NIOSH and original studies. Historical findings are dated and study-specific statistics are scoped to their sample. Sources appear inline and in each sheet's footer.

The original desktop pin length, horizontal movement, annotation sequence, and reduced-motion behavior are preserved. During horizontal transitions, clipped sheets are inert so keyboard focus cannot pull the track sideways; inactive annotations become interactive as they appear.
