# Intersections

Intersections invites readers to follow a question across domains. The first choice changes which paths stand out. The second brings one relationship into focus.

## Concept selection

The current edition contains 14 entry points and 34 written intersections. Each entry point supports at least three distinct pairings. A candidate should open routes across several subjects and give readers a concrete reason to reconsider a familiar idea.

We kept Asexuality and Kink because they raise different questions about attraction, consent and care. Neurodiversity opens routes into education, disability, cinema and computing. More specific experiences such as sensory overload belong in the text of individual intersections. We chose Computer Science for its links to concrete computational practices and left out the broader Technology label to avoid duplication.

## Three editorial lenses

- **Assumptions** challenges an inference people might take for granted. Asexuality × Kink separates attraction from the sensations someone might seek.
- **Politics** asks who gains recognition, resources or authority. Queer × Feminism looks at how lesbian feminist organizing challenged assumptions about whose experiences represent women.
- **Forms** identifies an emerging or established genre, field or practice. Queer × Cinema explores queer horror. Computer Science × Art examines the role of rules in generative art.

The lens belongs to a pair. It never determines where a concept appears or which other concepts a reader may choose. These short readings are editorial interpretations. Questions invite exploration and examples illustrate possibilities. The current edition supplies no academic citations.

## Editing the map

- Keep stable IDs and English names in `src/concepts.json`. Update the anchors and both compositions in `src/main.tsx` when changing the list. Use each ID once per composition.
- Add an unordered pair of distinct IDs once in `src/relations.ts`. Lookup accepts either order. The hand-set weight from 0 to 1 guides discovery and has no empirical significance.
- Set one lens, a short keyword phrase, an explanation and a sentence on its significance. A concrete example appears below the diagram to give the central text room. Optional sources can hold verified references.
- Missing pairs stay selectable and show “Unmapped” and “To explore”. A missing entry makes no claim about the strength or existence of a relationship.
- Before adding text, check the longest lines at 320px and 375px. Check both orientations and the longest concept names.

## Interaction and implementation

React owns the DOM. TypeScript checks IDs. ResizeObserver and text measurements fit the hand-placed words into staggered bands with room for touch. Type size, ink, italics and position are compositional choices without semantic weight.

Selecting a word leaves positions fixed. Other words use minimum opacity plus the weight times the configured range. The second selection moves the same two buttons into translucent circles. Narrow layouts stack the circles vertically. Overlap size stays independent of weight for readability.

Back, Escape, tapping an active word or clicking the background removes one selection. Reset clears both. Native buttons support keyboard, touch and mouse. Reduced motion skips transitions. Adjust type, ink and opacity in the theme in `src/main.tsx`. Atmosphere, circle colors and timing live in `src/style.css`.

## Development and publishing

Use Node 24 and npm ci. Run npm run dev locally or npm run build followed by npm run preview for production checks. The existing GitHub Pages workflow publishes dist on pushes to main under /Intersections_Visualization/. No backend, image assets or model calls are required.

## Open questions

Which readings would benefit most from primary sources? Which unmapped pairs would challenge the assumptions behind the current selection?
