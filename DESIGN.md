# Sylvia Ou's Museum — Design System

[MUSEUM.md](MUSEUM.md) governs the museum's identity and visitor experience. This document records the current system and the evidence behind design explorations. [DESIGN_LOG.md](DESIGN_LOG.md) records how those choices were made.

## Approved production homepage

The homepage uses the **Living Index** entrance and **C · Museum** typography. It opens with **Sylvia Ou's Museum** and **Ideas across technology, business, and culture.** The directory leads to Exhibitions, Collections, and New Ideas & Perspectives in vertical order. Interior headers and attribution use **Sylvia Ou**.

### Design tokens and spatial rules

- [Homepage typography](assets/css/museum-type.css) uses bundled Inter first, with Helvetica Neue and system sans fallbacks. The name is 500 and “Museum” is 600 at 0.94 times that size. Heading and item tokens use 550. Body uses regular weight and 1.6 leading. [The typography specification](design/TYPOGRAPHY.md) contains the complete role table and measurements.
- [Homepage layout](assets/css/museum-entrances.css) uses a pure white canvas, black type, secondary gray `#595959`, and fine `#C6C6C6` directory rules. It caps content at 1344 px, uses 16–80 px responsive gutters, and separates rooms with 96–160 px of whitespace.
- The Living Index pairs a left-aligned display title with three native disclosures. The three gallery headings share the display title's left edge and omit numbering. At 760 px and below, the title and directory stack, gallery controls sit under the heading, and horizontal rails reveal the next entry at the edge.
- Exhibitions have optional proportioned media and bottom-aligned captions. Collections use equal-width domain columns on wide screens. Perspectives start with editorial text. Rooms with no eligible work show their archive link. Existing interior pages use the established [Atelier typography](assets/css/extended/zy-atelier-type.css) and [Atelier styles](assets/css/extended/zz-atelier.css).

### Components and navigation

- [The homepage](layouts/home.html) owns the visual shell, metadata, and archive and author links. [The content adapter](layouts/_partials/museum-entrances/home-content.html) reads public Markdown and supplies the same records to the directory, galleries, and alternate entrance.
- [The Living Index](layouts/_partials/museum-entrances/living-index.html) lists curated exhibitions, generated domains, and recent perspectives. Index entries point to their homepage displays. Titles in the displays link to the existing canonical work pages.
- [Gallery behavior](assets/js/museum-entrances.js) uses native horizontal scrolling and keyboard-operable arrows where there is overflow. Collection objects rotate independently while visible, pausing for pointer interaction, keyboard focus, a hidden tab, the shared stop control, or a reduced-motion preference. With JavaScript unavailable, the directory still opens, rails scroll natively, and collection objects remain visible.
- Set `params.museumEntrance` in [hugo.yaml](hugo.yaml) to `living-index` or `orbital`. [The Orbital Museum](layouts/_partials/museum-entrances/orbital.html) uses the same destinations and galleries. Its static serif composition supports direct links and visitor-initiated rotation with dragging or arrow buttons.

## Measured visual references

Measurements describe the viewed reference sites and can guide a future design. They do not override the museum's production tokens or the constitution. The Rauno study used Chromium at 1440 × 900 and 390 × 844 CSS pixels in light mode, with additional breakpoint probes. The narrow captures used desktop input. Touch behavior came from the coarse-pointer CSS. The timings below are CSS declarations.

| Rauno surface | Measured reference values |
| --- | --- |
| Homepage canvas | Frames authored at 1200 × 720 px on a 1240 px pitch. At 1440 px viewport width, the leading frame measured 1058.82 × 635.29 px and the gap 35.29 px. At 390 px, it measured 360 × 216 px. The six headline spans use 85 px / 400 at normal tracking, with a 64 px alternate-line indent. Their rendered line boxes measure 90 px on desktop and 30.6 px on the narrow viewport. |
| Labels and minimap | Frame labels use 14 px / 400. The minimap is centered 64 px from the top and measures 191 × 18 px. Its ticks are 1 × 18 px with a 9 px gap and its tracker is 30 × 18 px. The tracker transitions over 200 ms `ease-in-out`. Non-intro frames declare a 350 ms fade after an 800 ms delay. |
| Projects | A 960 px wrapper with 128 px desktop padding. Titles and years are 14 px on 28 px lines at weights 500 and 400 respectively. Rows measure 52 px high with 12 px padding and a 14 px radius. At widths of 960 px and below the wrapper uses 24 px inline padding. Row hover uses `#F3F3F3` and keyboard focus uses a 2 px `#8F8F8` outline with a 2 px offset. |
| Craft | An 8 px gap, 1 px tile border, and 12 px tile radius. Three columns at 961 px and up, two from 481–960 px, and one at 480 px and below. First-card text measures 13 px / 400 with a 28 px line height. Its action is 40 px high with 14 px / 500 type, 8 px radius, and a 150 ms hover transition. |
| Field Notes index | Full-viewport rows with overlap so the next item peeks into view. The index label is fixed 45 px from the top and left at desktop widths, with 17 px / 400 type. At 960 px and below the label centers in flow at 15 px. Artwork reveals on fine-pointer hover and keyboard focus over 100 ms, with that transition removed under reduced motion. |
| Field Notes reading | A 640 px outer column with 16 px inner gutters and 608 px of usable desktop text. Body type is 18 px / 30.6 px, and 16 px / 27.2 px at 800 px and below. Headings use weight 500. Section spacing shifts from 200 to 150 px. One wide video measured 960 px on desktop and 390 px on the narrow viewport. |

Rauno's CSS identifies the display family as `X` and declares 400 and 500 using the same `/dd.woff2` asset. The underlying typeface name was not established. Sampled text uses normal tracking. Measured neutrals include the `#EDEDED` canvas, `#FCFCFC` gallery, white reading surface, `#171717` ink, `#6F6F6` secondary labels, and `#8F8F8` metadata. The inspected site uses `#FFFF02` for its canvas accent and `#FF484C` for Field Notes. [Homepage](https://rauno.me/) · [Projects](https://rauno.me/projects) · [Craft](https://rauno.me/craft) · [Field Notes](https://rauno.me/notes) · [Reading example](https://rauno.me/notes/1)

- **Paco Coursey — vertical organization.** At 1440 px, the introduction measured 640 px wide with 16 px type on 28 px lines. The label measured 192 px with a 24 px column gap. The museum prototype used the label-and-content alignment and stacked labels above content on small screens. [Reference](https://paco.me/)
- **Emil Kowalski — embedded interaction.** One inline comparison stage measured 644 × 256 px. Its controls are embedded in the article's sequence. The museum prototype explored this principle through a disclosure of real Hinge benchmark results. [Reference](https://emilkowal.ski/ui/you-dont-need-animations)
- **Linear Changelog — editorial sequence.** A lead entry places date, title, a 16:9 figure, and prose in that order. Its figure measured 582 × 327.375 px on desktop and 342 × 192.375 px at a 390 px viewport with 24 px gutters. The museum prototype used the sequence and retained the proportions of its own artwork. [Reference](https://linear.app/changelog)
