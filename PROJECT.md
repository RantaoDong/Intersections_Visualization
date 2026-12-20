# Intersections (working title)

Intersections invites readers to explore knowledge by choosing pairs of concepts. The same concept can lead in several directions without belonging to a fixed category.

## Confirmed first prototype

- Start with 20 English concepts. Size, position, color and italics vary for composition and carry no ranking or category information.
- Selecting one concept keeps the cloud still. The selected word brightens and grows. Other words remain selectable at an opacity of minimum + range × weight. Unmapped pairs use the minimum as a display fallback.
- Selecting a second concept moves the same two buttons into overlapping circles. The overlap stays large enough for text regardless of weight. Other words fade and become inactive.
- Back, Escape, selecting an active word or clicking the background removes one selection. Reset clears both. Native buttons support touch, mouse and keyboard. Reduced motion skips transitions.

## Editing the data

Each key in src/concepts.json is a stable ID with an English display name. Update the matching anchor in src/main.tsx if adding a concept and adjust the row counts to match. The present layout is composed for 20 words.

Each entry in src/relations.ts has one unordered pair of distinct IDs, a weight from 0 to 1, status, keywords, a short explanation and optional sources (an array of reference strings). Store each pair once. Lookup works in either order. The 20 weights are hand-set prototype values with no empirical significance.

Discussion identifies an existing topic or practice. Open question marks an exploratory prompt. An absent pair displays Unmapped and To explore. Absence implies no judgment about a possible connection. Keep copy short and verify any references before adding them.

## Implementation choices

React owns the DOM. TypeScript checks IDs. ResizeObserver and measured text widths adapt the anchors to available space. Narrow screens stack circles vertically to give the explanation more line width. CSS blends their fills and transitions position and opacity. The theme in src/main.tsx controls typography, word colors and opacity. The root variables in src/style.css control background, circle colors and timing.

Use Node 24 and npm ci. Run npm run dev locally or npm run build followed by npm run preview for production checks. The existing GitHub Pages workflow publishes dist on pushes to main under /Intersections_Visualization/. No backend, image assets or model calls are required.

## Open questions

Which prompts should become sourced discussions? The sample weights and wording remain provisional.
