# Sylvia Ou's Museum — Design System

[MUSEUM.md](MUSEUM.md) governs the museum's identity and visitor experience. This document records the current system and the evidence behind design explorations. [DESIGN_LOG.md](DESIGN_LOG.md) records how those choices were made.

## Approved production baseline

- **Brand and layout.** The homepage uses **Sylvia Ou's Museum** and the subtitle **Ideas across technology, business, and culture.** Interior page headers and public attribution use **Sylvia Ou**. The homepage presents Exhibitions, Collections, and New Ideas & Perspectives in vertical order. The white surface, black text, fine rules, and rectangular imagery are the current baseline.
- **Typography.** Use the token definitions in [`assets/css/extended/zy-atelier-type.css`](assets/css/extended/zy-atelier-type.css). The stack is system Helvetica Neue, self-hosted Inter, Arial, then the platform sans-serif. Helvetica Neue is supplied by the visitor's device. Inter carries its bundled OFL license.
- **Exhibition presentation.** The production homepage has a 3:2 two-column exhibition grid above 680 px and a single column at or below 680 px. Exhibitions can supply their own cover, accent, and supporting Markdown. Preserve the existing links to the full exhibitions, archive, and reading pages.
- **Color and layout sources.** [`assets/css/extended/zz-atelier.css`](assets/css/extended/zz-atelier.css) defines the active museum palette and layout. Main background `#FFFFFF`, primary text `#000000`, secondary text `#555550`, border `#D4D4CF`, and subtle surface `#F4F4F0` are verified code values. [`assets/css/extended/studio.css`](assets/css/extended/studio.css) contains existing cover compositions and exhibition primitives.
- **Interaction.** Keep links, focus outlines, and disclosures usable with a keyboard. Preserve ordinary vertical scrolling. Express exhibition identity through the work, scale, placement, typography, and interaction suited to each subject.

| Role | Desktop / small screen | Weight | Line height | Tracking |
| --- | --- | ---: | ---: | ---: |
| Wordmark | 52 / 42 px | 700 | 1.10 | 0 em |
| Section heading | 44 / 32 px | 700 | 1.12 | 0 em |
| Exhibition title | 30 / 25 px | 700 | 1.18 | 0 em |
| Collection title | 20 / 18 px | 500 | 1.30 | 0 em |
| Article title | 42 / 32 px | 700 | 1.14 | 0 em |
| Navigation | 16 / 16 px | 500 | 1.40 | 0 em |
| Body | 18 / 17 px | 400 | 1.65 | 0 em |
| Metadata | 14 / 14 px | 400 | 1.45 | 0 em |

The table expresses the current `rem` tokens at a 16 px root size. Small-screen overrides apply at 680 px and below. The compact exhibition-title comparison is a local preview experiment. The approved default remains 30 / 25 px.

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

## Current direction for exploration

The owner confirmed natural vertical scrolling, visual precision, and the museum's curatorial function. The restrained editorial prototype supplied useful alignment and spacing, but its composition was rejected as the redesign direction. The Enfilade, Study Room, and Curatorial Thread are pending concept studies. Their purpose is to explore how arrival, examining an object, or following an idea changes the homepage's structure. For each future study, use real material and test whether the museum reads as curatorial with its name hidden.
