# Apple × The Living Index

Study dated December 9, 2026. Sylvia selected **C · Museum** as the typography direction for the Living Index. C is the production homepage typography.

## Measurement method

I inspected the live US English [iPhone 18 Pro page](https://www.apple.com/iphone-18-pro/) and the local [Living Index](http://localhost:1326/museum-entrances/living-index/) in the in-app browser. I used the rendered DOM, `getComputedStyle()`, `getBoundingClientRect()`, and the reference page's CSS rules. Viewports were **D** 1440 × 900, **T** 820 × 1180, and **M** 390 × 844 CSS pixels, each at device pixel ratio 1. The narrow measurements emulate viewport size on a desktop browser. Widths are element boxes, including wrapper or link padding where applicable. Inline elements may measure the longest rendered line. Line heights are computed CSS values. Gap measurements use the lower edge of the first box and upper edge of the second. Fractional geometry is rounded to two decimals.

The font families below are computed first choices. Apple's [font stylesheet](https://www.apple.com/wss/fonts?families=SF+Pro,v3%7CSF+Pro+Icons,v3) declares separately named SF Pro Display and SF Pro Text families at 100–900. The sampled elements report `font-optical-sizing: auto` and `font-variation-settings: normal`. The browser measurement establishes the declared optical family and CSS values. It does not identify platform glyph fallback or an internal optical-size axis value.

## Apple measurements

In the size columns, each cell gives **size / line height / letter spacing**, in CSS pixels. **0** includes computed `normal` for a zero-tracking declaration. Text at the same weight can play very different roles, depending on type size, width, and optical family.

| Sample and selector | Optical role / weight | D | T | M | Box width D / T / M |
| --- | --- | --- | --- | --- | --- |
| Product label `.marquee-eyebrow` | Display / 600 | 32 / 36 / +0.128 | 28 / 32 / +0.196 | 24 / 28 / +0.216 | 378.53 / 307.44 / 196.47 |
| Product headline `.marquee-headline` | Display / 600 | 80 / 84 / −1.2 | 64 / 68 / −0.576 | 40 / 44 / 0 | 378.53 / 307.44 / 196.47 |
| Design display `#design .typography-ric-type-lockup-xxl-headline` | Display / 600 | 96 / 100 / −1.44 | 64 / 68 / −0.576 | 40 / 44 / 0 | 1260 / 717.5 / 341.25 |
| Highlights heading `#highlights h2` | Display / 600 | 48 / 52.0077 / −0.144 | 40 / 44 / 0 | 32 / 36 / +0.128 | 630 / 358.75 / 341.25 |
| Camera feature title `#cameras .typography-ric-type-lockup-xl-headline` | Display / 600 | 64 / 68 / −0.576 | 48 / 52.0077 / −0.144 | 40 / 44 / 0 | 551.31 / 419.53 / 341.24 |
| Camera introduction `#cameras .typography-ps-intro` | Display / 600 | 21 / 29.001 / +0.231 | 21 / 29.001 / +0.231 | 19 / 27.0009 / +0.228 | 839.99 / 597.91 / 341.24 |
| Camera feature paragraph `#cameras .typography-ric-type-lockup-xl-copy > p` | Display / 600 | 21 / 29.001 / +0.231 | 21 / 29.001 / +0.231 | 19 / 27.0009 / +0.228 | 839.99 / 478.33 / 341.24 |
| First Design detail `#design .typography-all-access-pass-pv-item-body` | Text / 400 | 17 / 25 / −0.374 | 17 / 25 / −0.374 | 14 / 20.0003 / −0.224 | 367 / 318 / 262 |
| First incentive title `.section-incentive .feature-card-headline` | Display / 600 | 28 / 32 / +0.196 | 24 / 28 / +0.216 | 21 / 25 / +0.231 | 308 / 288 / 212 |
| First aperture caption copy `#pro-camera-aperture-gallery-item-0 .caption-heading + p` | Text / 600 | 17 / 21.0012 / −0.374 | 17 / 21.0012 / −0.374 | 14 / 18.0008 / −0.224 | 573.39 / 398.13 / 331.98 |
| Local bar title `#localnav .product-name-title` | Display / 600 | 19 / 23 / +0.228 | same | same | 117.67 / 117.67 / 117.67 |
| Local Explore button `#localnav button.explore` | Text / 400 | 12 / 16.0005 / −0.12 | same | same | 61 / 61 / 61 |
| Footnote `#footnote-14` | Text / 400 | 12 / 16.0005 / −0.12 | same | same | 946 / 754 / 324 |

The product, highlight, design, feature and local navigation samples report `#F5F5F7` where they carry primary dark-surface text. The camera eyebrow uses `#6E6E73`, camera lead, feature body and aperture caption use `#86868B`, the incentive paragraph uses `#1D1D1F`, and the footnote reports `rgba(0, 0, 0, 0.56)`. The desktop global Store link reports SF Pro Text 12 px / 400 with `rgba(255, 255, 255, 0.8)`. Its tablet and phone menu declaration is 28 px / 600 with +0.196 px tracking and 28 px line height. That declaration belongs to the collapsed menu, whereas the local title and Explore action remain on the visible bar.

| Spatial sample | D | T | M |
| --- | ---: | ---: | ---: |
| Design section `#design` top and bottom padding | 144 | 120 | 112 |
| Highlights `#highlights` top / bottom padding | 144 / 224 | 120 / 176 | 112 / 144 |
| Highlights heading to `.media-card-gallery-content` | 48 | 40 | 66 |
| Highlights `.section-header` bottom margin | 48 | 40 | 32 |
| Design eyebrow container to design headline container | 20 | 18 | 12 |
| Camera feature heading container to its copy | 54 | 54 | 48 |
| First incentive title to body copy | 12 | 12 | 12 |
| Consecutive short paragraphs in `.paragraph-lockup-copy` | 13.59 | 13.59 | 13.59 |
| Design section edge to immediate Cameras section edge | 0 | 0 | 0 |

The Highlights heading-to-media distance on the phone includes the rest of the stacked header. The heading and the first body paragraph of the camera feature have zero element margins. Their gap comes from the surrounding lockup. The unbroken Design-to-Cameras section boundary demonstrates that Apple can put the whitespace inside its section boxes.

The product stylesheet uses **1068 px** and **734 px** maximum-width queries for the sampled main display scale and section headings. The 21 px introduction stays stable through tablet and switches to 19 px at 734 px. The large, medium, and small design-display line-height ratios are roughly 1.04, 1.06, and 1.10. Tracking moves from −0.015 em to −0.009 em to zero at the same time. The global header is a separate responsive component. [Product stylesheet](https://www.apple.com/v/iphone-18-pro/e/built/styles/overview.built.css)

## Living Index baseline

The computed family is `"Helvetica Neue", "Atelier Inter", Arial, sans-serif`. Main ink is `#000000`, museum entry descriptions and metadata use `#595959`, and the page is `#FFFFFF`. Measurements below use the existing sample content and an open Exhibitions disclosure when measuring its index link. Values are **size / line height / letter spacing**.

| Sample and selector | Weight | D | T | M | Box width D / T / M |
| --- | ---: | --- | --- | --- | --- |
| Name `.index-composition h1` | 400 | 166 / 151.06 / −10.458 | 95.12 / 86.5592 / −5.99256 | 68 / 61.88 / −4.284 | 625.66 / 356.28 / 346.70 |
| Museum `.index-composition h1 strong` | 700 | 142.76 / 129.912 / −10.458 | 81.8032 / 74.4409 / −5.99256 | 58.48 / 53.2168 / −4.284 | 625.66 / 356.28 / 346.70 |
| Introduction `.entrance-wordmark p` | 400 | 19.2 / 27.84 / 0 | 16 / 23.2 / 0 | 16 / 23.2 / 0 | 298.90 / 249.09 / 249.09 |
| Exhibitions `#exhibitions-title` | 500 | 69.12 / 72.576 / −3.8016 | 39.36 / 41.328 / −2.1648 | 37.6 / 39.48 / −2.068 | 1125.76 / 574.58 / 313.11 |
| Exhibition `#exhibition-a h3` | 500 | 33.6 / 37.968 / −1.1088 | 23.2 / 26.216 / −0.7656 | 23.2 / 26.216 / −0.7656 | 275.60 / 275.60 / 273.89 |
| Domain `#machine-learning h3` | 500 | 33.6 / 37.968 / −1.1088 | 23.2 / 26.216 / −0.7656 | 23.2 / 26.216 / −0.7656 | 389.38 / 221.12 / 273.89 |
| Article `#perspective-a h3` | 500 | 33.6 / 37.968 / −1.1088 | 23.2 / 26.216 / −0.7656 | 23.2 / 26.216 / −0.7656 | 329.15 / 320.74 / 273.89 |
| Directory `.entrance-directory summary` | 500 | 22 / 33 / 0 | 17 / 25.5 / 0 | 17 / 25.5 / 0 | 553.69 / 315.30 / 346.70 |
| Index link `.directory-links a` | 400 | 16 / 24 / 0 | same | same | 553.69 / 315.30 / 346.70 |
| Masthead `.study-masthead nav a` | 400 | 14 / 21 / 0 | same | same | 127.09 / 127.09 / 127.09 |
| Article description `#perspective-a .entry-copy > p:last-child` | 400 | 16 / 24 / 0 | same | same | 329.15 / 320.74 / 273.89 |
| Metadata `#perspective-a .study-caption` | 400 | 13 / 18.2 / 0 | same | same | 329.15 / 320.74 / 273.89 |

| Spatial sample | D | T | M |
| --- | ---: | ---: | ---: |
| Museum content shell width | 1280.16 | 728.98 | 346.70 |
| Wordmark to introduction | 26.40 | 26.40 | 16 |
| Exhibitions heading to rail | 63.97 | 42.80 | 80 |
| Exhibitions edge to Collections edge | 158.40 | 96 | 96 |
| Collections edge to Perspectives edge | 158.40 | 96 | 96 |
| Perspective metadata to title / title to description | 7.20 / 8 | 7.20 / 8 | 7.20 / 8 |

The prototype uses fluid `clamp()` values with one 760 px layout breakpoint. At that breakpoint the entrance stacks and the gallery controls get their own row. The resulting 80 px phone heading-to-rail distance includes that row. The intro is limited to 28 ch and entry copy to 37 ch. The homepage currently has single-paragraph descriptions, so there is no observed paragraph-to-paragraph spacing.

## What transfers

- **Use scale and line height before adding weight.** Apple keeps the major display samples at 600 and varies their scale and leading. The Living Index has a more dramatic 400-to-700 split and a 0.91 line-height ratio. Its strong entrance can survive a gentler weight change and more room between glyphs.
- **Give smaller type its own tracking.** The desktop Living Index wordmark uses −0.063 em from the parent, and its bold line inherits −10.458 px. Apple uses about −0.015 em at 96 px and zero at 40 px. A handoff from moderately tight display to nearly neutral running text preserves the distinction without transferring any one platform's metrics blindly.
- **Treat whitespace as grouping.** Apple uses 12 px inside an incentive heading/copy pair, around 48–54 px between more independent parts of a feature, and 112–144 px of section padding. The museum already has 7–8 px within entries and 96–158 px between rooms. Those relationships work with a lighter typographic system and remain part of the comparison controls.
- **Choose a reading role distinct from the promotional lead.** Apple uses 600 for short feature leads at 21 px. Museum prose in C uses 400 with a 1.6 line height and a proposed 65 ch measure, leaving the strongest contrast for titles and emphasis.

## Reusable roles

[The production stylesheet](../assets/css/museum-type.css) defines the approved C tokens. B remains the measured comparison in this document. Values are at the same D / T / M widths. Sizes are in pixels at the site's 16 px root. Leading is unitless. Tracking is in em. A is the original Living Index prototype.

| Role and CSS token | B · Apple-inspired | C · Museum |
| --- | --- | --- |
| Museum display `--museum-type-display` | 96 / 64 / 40, all 600. Leading 1.04167 / 1.0625 / 1.10, tracking −.015 / −.009 / 0. | 135.36 / 77.08 / 59.28, 500 for name. Museum is 0.94× and 600. Leading .99, tracking −.04 / −.04 / −.034. |
| Gallery section `--museum-type-section` | 48 / 40 / 32, 600, 1.08349 / 1.10 / 1.125, −.003 / 0 / +.004. | 56.16 / 34 / 34, 550, 1.12, −.026. |
| Exhibition title `--museum-type-exhibition` | 28 / 24 / 21, 600, 1.142857 / 1.166667 / 1.190476, +.007 / +.009 / +.011. | 30.96 / 24 / 24, 550, 1.19, −.018. |
| Collection domain `--museum-type-domain` | Same values as exhibition title. | 28.08 / 22 / 22, 550, 1.23, −.018. |
| Article title `--museum-type-article` | Same values as exhibition title. | 30.96 / 24 / 24, 550, 1.20, −.018. |
| Future reading title `--museum-type-reading-title` | 64 / 48 / 40, 600, 1.0625 / 1.08349 / 1.10, −.009 / −.003 / 0. | 52 / 38 / 38, 550, 1.12, −.03. |
| Intro `--museum-type-intro` | 21 / 21 / 19, 600, 1.381 / 1.381 / 1.4211, +.011 / +.011 / +.012. | 20 / 20 / 17, 400, 1.50, −.005. |
| Body `--museum-type-body` | 17 / 17 / 14, 400, 1.470588 / 1.470588 / 1.42859, −.022 / −.022 / −.016. | 18 / 18 / 17, 400, 1.60, 0. |
| Navigation `--museum-type-nav` | 14, 400, 1.333375, −.01. | 14, 400, 1.40, 0. |
| Directory / index entry `--museum-type-directory` / `--museum-type-index-entry` | 19, 600, 1.210526 / 14, 400, 1.42859. | 19.87 / 17 / 17, 500, 1.35 for directory. 16, 400, 1.50 for entries. |
| Captions and metadata `--museum-type-meta` | 12, 400, 1.333375, −.01. | 13, 400, 1.40, +.005. |
| Code `--museum-type-code` | 14, 400, 1.55, normal tracking. | Same values. |

B uses `system-ui` with the project's bundled Inter and system sans fallbacks. It translates Apple's measured values onto an available font and preserves the museum's own white-and-black color system. Its 14 px navigation is a deliberate size adaptation for this directory. C puts bundled Inter first for consistent intermediate weights, followed by Helvetica Neue and system sans. The monospace stack starts with `ui-monospace`, then Menlo and Consolas. The [bundled Inter license](../static/assets/fonts/inter-OFL.txt) covers the existing shared font file. The prototypes ship no Apple font files.

The future reading title, monospace, 65 ch measure, and .9 em paragraph-gap tokens in C are available for a later article implementation. The production homepage applies the visible roles. Paragraph and section spacing on the homepage uses the approved Living Index layout stylesheet. Type metrics can change line wrapping and therefore the position of content below it.

## Production integration

[The homepage layout](../layouts/home.html) loads the approved type roles together with the original Living Index spacing rules. [The design system](../DESIGN.md) documents breakpoints, navigation, gallery behavior, and the entrance setting. The comparison previews were development drafts.
