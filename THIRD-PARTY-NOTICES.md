# Third-Party Notices

Everything bundled in this template is either written for it or carries a license
that explicitly permits redistribution inside a software product. If you add an
asset, it goes in this file — or it doesn't ship.

## Why this file exists

Breadstick's own build uses some **cosmetic assets that are licensed for the
operator's personal use only** — a purchased pixel-art icon pack and a freeware
display font whose license forbids inclusion in another product. Those are
deliberately **not** in this repository, and their absence is not an oversight.
The template ships license-clean equivalents so a fork can be used, modified, and
even sold without inheriting someone else's licensing problem.

If you want the exact look from the streams and demos, buy your own copies of the
cosmetic assets and drop them in. Nothing structural depends on them: the icon
registry and the `--font-brand` token are the only two seams.

## Bundled assets

### Silkscreen (display font)

- **Files:** `public/fonts/Silkscreen-Regular.ttf`, `public/fonts/Silkscreen-Bold.ttf`
- **License:** SIL Open Font License, Version 1.1 — `public/fonts/licenses/Silkscreen-OFL.txt`
- **Copyright:** 2001 The Silkscreen Project Authors — https://github.com/googlefonts/silkscreen
- **Used for:** the wordmark only, via the `--font-brand` token in `src/index.css`.
- **Terms in brief:** may be bundled, redistributed, and sold with software as
  long as the copyright notice and license travel with it. It may not be sold on
  its own, and a modified version may not reuse the reserved name "Silkscreen".

### Space Mono (monospace)

- **Files:** `public/fonts/SpaceMono-Regular.ttf`, `public/fonts/SpaceMono-Bold.ttf`
- **License:** SIL Open Font License, Version 1.1 — `public/fonts/licenses/SpaceMono-OFL.txt`
- **Copyright:** 2016 The Space Mono Project Authors — https://github.com/googlefonts/spacemono

### Pixelarticons (icon set)

- **Delivery:** npm dependency `pixelarticons` (not vendored) — the license
  travels with the package in `node_modules/pixelarticons/LICENSE`.
- **License:** MIT
- **Copyright:** 2019 Gerrit Halfmann — https://github.com/halfmage/pixelarticons
- **Used for:** node icon chips. 877 icons on a strict 24×24 grid with
  `fill="currentColor"`, which is what lets a single icon take each node's accent
  color with no per-icon editing.
- **Terms in brief:** MIT — use, modify, and redistribute freely, including
  commercially, keeping the copyright notice.

## Runtime dependencies

Ordinary npm dependencies (React, Vite, Express, Remotion, Three.js, xterm.js,
and the rest) carry their own licenses in `node_modules/*/LICENSE` and are not
re-listed here. `package.json` is the source of truth; run `npm ls --all` for the
resolved tree.

## Swapping the cosmetics

Two seams, both intentionally shallow:

1. **Font** — change `--font-brand` in `src/index.css` and drop your file in
   `public/fonts/` with a matching `@font-face`. Add its license to
   `public/fonts/licenses/` and a section here.
2. **Icons** — the node icon registry maps node types to icon names. Point it at
   a different set and keep the names in sync; the drift-guard test fails if a
   registered node type has no icon, so a partial swap cannot ship silently.

If a replacement asset's license forbids redistribution, keep it out of the
repository and load it locally — the same discipline this template already
applies to the operator's own cosmetic assets.
