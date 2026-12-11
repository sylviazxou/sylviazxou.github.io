# Museum Design Log

This log records decisions and evidence in chronological order. For current guidance, read [MUSEUM.md](MUSEUM.md) and [DESIGN.md](DESIGN.md).

## 2026-12-06 · From personal blog to curated museum

**Change and rationale.** The site began as a Hugo and PaperMod writing archive. The next direction separated the curatorial front end from the underlying archive and explored contemporary museum, Aalto studio, and editorial atelier treatments. The simplified MoMA-inspired direction made exhibitions the first substantial content on the homepage and used the same source material across different views.

**Sylvia's feedback.** She favored the pared-down composition and asked to remove the independent welcome banner, use a unified sans-serif hierarchy, and foreground Exhibitions, Collections, and New Ideas & Perspectives.

**Status.** The simplified layout became the production baseline. The visual references remain research material.

## 2026-12-07 · Typography study and production baseline

**Change and rationale.** A separate specimen compared typefaces, weights, and tracking. The selected hierarchy was tested in the full site at desktop and phone widths before release.

**Sylvia's feedback.** She chose Helvetica Neue, specified the desktop wordmark at 52 px, weight 700, 0 em tracking, and 1.1 line height, and asked to keep the chosen section, navigation, body, and metadata styles. She approved deployment after previewing the result.

**Status.** Shipped with Inter as the bundled fallback. The optional 2 px reduction of exhibition titles remained a comparison. Production kept the original exhibition-title size.

## 2026-12-09 · Museum name and Hinge Research

**Change and rationale.** The homepage title became **Sylvia Ou's Museum**, with **Ideas across technology, business, and culture.** Hinge Research replaced the earlier modern dating exhibit. Its studies sit together in one research exhibition, with recorded prototype benchmarks separated from investigation in progress.

**Sylvia's feedback.** She supplied the title and subtitle and requested one complete Hinge exhibition with room for her own research, evidence, and reflection. She approved both production changes.

**Status.** Shipped. The old exhibition URL redirects to Hinge Research. The public author name remains **Sylvia Ou**.

## 2026-12-09 · Rauno design archaeology and scroll direction

**Change and rationale.** The collaborator measured Rauno's site and prototyped an entrance reel, exhibition directory, dense collection, ideas surface, and reading page using the museum's own content. The reel used a visible next frame and position control. The visitor's path was then reworked as a continuous vertical page.

**Sylvia's feedback.** She values Rauno's visual language and craftsmanship, especially precise typography and interactions, and prefers natural vertical scrolling. She asked to use Paco for vertical composition, Emil for embedded demonstrations, and Linear's changelog for editorial rhythm while keeping Rauno as the primary visual reference.

**Collaborator interpretation.** Making the next action visible and varying the layout with the visitor's task are reusable principles. The horizontal reel is historical exploration.

**Status.** Research and unpublished prototypes. Vertical scrolling is the accepted direction.

## 2026-12-09 · Editorial prototype rejected as the redesign direction

**Change and rationale.** The vertical prototype used aligned labels, a clear date–title–artwork sequence, a compact study list, and an inline disclosure for the recorded geospatial benchmark. It tested a coherent vertical flow using actual content.

**Sylvia's feedback.** The typography, alignment, and natural scroll were clean and precise. The composition was too predictable and lacked visual interest. Replacing “Museum” with “Portfolio” would have left almost the same experience. She rejected the homepage direction because it had reduced the museum to a name and asked for more expressive composition, distinct exhibit identities, and opportunities for discovery.

**Collaborator interpretation.** Retain typography and interaction precision as tools. Judge the next direction by how a visitor encounters, explores, and connects the work.

**Status.** Rejected as a redesign direction. The prototype remained unpublished.

## 2026-12-09 · Three curatorial homepage studies

**Change and rationale.** The collaborator proposed three ways to enter the same material. **The Enfilade** puts the visitor on a room-by-room path with distinct exhibit scales. **The Study Room** begins with artifacts and lets visitors trace them back to the research. **The Curatorial Thread** juxtaposes Hinge Research and rugby around a question about coordination.

**Sylvia's feedback.** Her brief called for three substantially different spatial and compositional ideas before any further implementation. Approval of a specific concept has not been recorded.

**Status.** Exploratory visual studies. No homepage direction selected.

## 2026-12-09 · Design Constitution v1.0

**Change and rationale.** Established separate documents for enduring curatorial principles, evolving design guidance, and the record of design decisions. Added a repository entry point for future collaborators.

**Sylvia's instruction.** The museum's identity takes precedence over aesthetic references and implementation preferences. Keep this acceptance test central: **If the word “Museum” were removed, would the experience still feel curatorial?** Core philosophy changes require her explicit approval.

**Status.** Documentation and collaboration infrastructure only.

## 2026-12-09 · Two-dimensional museum and horizontal gallery studies

**Sylvia's direction.** Use a white architectural canvas with expressive two-dimensional graphics. The vertical sequence is Entrance, Exhibitions, Collections, and New Ideas & Perspectives. Each content section is an independently browsable horizontal gallery. Give the three content sections comparable prominence and preserve a separate reading experience for long work.

**Collaborator interpretation and iteration.** Tested three compositions using the same published work, existing exhibition covers, Hinge benchmark, research studies, and writing excerpts. Cut & Fold picks up the oversized type and cropped planes in the Oppenheimer and Big Bang posters. Open Cabinet uses the broken grid in Works of Chance and the uneven compartments in the cabinet and open-storage images. Idea Atlas uses the white field and orbit of the Rabo reference and the distributed panels of the graphic installation. The horizontal galleries use clipped adjacent items, native scrolling, and arrow controls. The reading links use the existing article and exhibition layouts.

**Status.** Local art direction previews. No composition approved or deployed.

## 2026-12-09 · Orbital Museum and Living Index

**Sylvia's direction.** Develop both entrances as interchangeable templates. Use pure white, black typography, generous negative space, and generic content. Preserve the three balanced galleries. Organize Collections with one domain level and give each domain an independently rotating set of objects with manual controls.

**Collaborator interpretation.** The Orbital Museum uses a stationary serif wordmark surrounded by text links that move only on request. The Living Index pairs a large sans-serif wordmark with three native disclosures. Both link to the same gallery entries. The shared layout uses small gray media placeholders and gives each domain its own timer. A shared pause control and reduced-motion support give visitors a stable alternative. The fixture tests multiple proportions and text-only entries while keeping content editing independent of the entrance.

**Status.** Two local homepage prototypes for comparison. No final entrance selected.

## 2026-12-09 · Living Index typography study

**Sylvia's direction.** Keep the approved Living Index composition and interactions. Measure Apple's rendered typography alongside the Living Index and isolate typography in three desktop and mobile comparisons.

**Collaborator interpretation.** B follows Apple's responsive scales and tracking changes using system fonts. C keeps a stronger museum entrance while opening display tracking and defining more comfortable long-form roles. The [measurement and token reference](design/TYPOGRAPHY.md) records the source selectors, values, interpretation, and preview routes.

**Status.** Living Index architecture approved for continued refinement. Typography variants remain local studies.

## 2026-12-09 · Museum typography selected

**Sylvia's feedback.** Following the side-by-side review, Sylvia selected **C · Museum** for the Living Index.

**Status.** C is the typography direction for future Living Index work. The [design specification](design/TYPOGRAPHY.md) records its tokens and the comparison evidence.

## 2026-12-09 · Living Index production integration

**Sylvia's decision.** The approved Living Index and C · Museum typography are the production homepage direction.

**Implementation.** The Living Index directory and its three galleries share an adapter over the existing Markdown. Featured work drives Exhibitions, single-domain metadata drives Collections, and recent publication drives Perspectives. The two actual exhibitions are available at launch. The legacy sample stays available via its existing URL, archive, and feed. Rooms without eligible work provide their archive links. The Orbital Museum remains an alternate entrance through the site configuration.

**Recovery.** Production immediately before this release was built from `3ed1cc3b1f0b37f55faf16b9941fc4914d2fe439`.

## 2026-12-10 · Gallery heading alignment

**Sylvia's request.** Preview the three homepage gallery headings without numbers, aligned with the left edge of the display title.

**Status.** Sylvia approved the preview for publication.
