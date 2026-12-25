# Women and Systematic Erasure

A scrolling visual essay on the women history left out, and on a world designed around men.

**[Read the essay](https://womenhistory.vercel.app)**, or see [how it was designed](https://www.kuldes.com/project/women-and-systematic-erasure).

![A gallery of pixelated portraits, with Ada Lovelace selected and her biography open beside it](docs/images/gallery.webp)

| Rights | Recognition | Design |
| --- | --- | --- |
| ![A timeline of when five countries granted women legal autonomy](docs/images/rights.webp) | ![Two lines showing Nobel awards to men climbing far above awards to women, beside a photo of Rosalind Franklin](docs/images/nobel.webp) | ![A wireframe crash test dummy with notes on how it was developed from male data](docs/images/exhibit.webp) |
| Seven rights compared across five countries, from 1800 to 2025. | Nobel awards by gender from 1901 to 2020, next to four scientists a prize left out. | A crash test dummy, a medicine bottle, a respirator and a smartphone, drawn as blueprints. |

It ends with a gallery of 25 pioneers, which you can search, filter and sort. Each has a short biography with its sources.

## Run it

You need Node.js 20.19 or 22.12 and later.

```bash
npm install
npm run dev
```

Open the address it prints. `npm run build` makes the production version.

## Where things are

| Path | |
| --- | --- |
| `src/routes/+page.svelte` | The essay itself, from opening to end |
| `src/lib/data/` | Every number, date, biography and source, as JSON |
| `src/lib/components/NobelChart.svelte` | The Nobel chart |
| `src/lib/components/RightsTimeline.svelte` | The timeline of rights |
| `src/lib/components/BlueprintScroll.svelte`, `BlueprintModel.svelte` | The four rotating exhibits |
| `src/lib/components/Gallery.svelte`, `PixelPortrait.svelte` | The gallery and its pixelated portraits |
| `static/assets/portraits/` | The original portraits and their credits |

Built with SvelteKit, D3 and GSAP. The blueprint models are plain canvas, with no 3D library.

## About the data

- **Nobel awards** come from the official Nobel Prize data. They leave out the Peace Prize, and count each person each time they won.
- **Rights** are selected reforms and milestones, not the date every woman gained full equality. The notes say where a law came long before it was enforced.
- **Exhibits** cite NHTSA, IIHS, NIH, FDA, AHA, NIOSH and the original studies. Figures from a single study are described that way.
- **Biographies** separate barriers and late recognition from work that was celebrated at the time.

Sources are linked beside the claims on the page. If something is inaccurate, insensitive or incomplete, please [open an issue](https://github.com/Kuldeep-psd/women-and-systematic-erasure/issues).

With reduced motion turned on, the bubbles stop and the pinned sections scroll normally.

## Licence

The code is [MIT](LICENSE), copyright Kuldeep Singh. **The portraits and photographs are not covered by it.** Most portraits are in the public domain or under a Creative Commons licence, and three have no stated licence. Each one's source and licence is in [the portrait credits](static/assets/portraits/README.md). The four photographs beside the Nobel chart belong to their respective owners.

If something here is yours and you'd like it changed or removed, please open an issue.

Made by [Kuldeep Singh](https://kuldes.com).
