// Drift guard for the node chrome kit (house drift-guard style: deterministic
// source analysis, no component mounting).
// 1. Every node type registered in the live nodeTypes map (CanvasView.jsx +
//    SF_CHUNK_TYPES) has a NODE_ICONS entry whose icon file exists in
//    node_modules/pixelarticons/svg/ — a new node cannot ship without an icon
//    (no-silent-aesthetic-fallback).
// 2. nodeChrome.css keeps the spill-proof action grammar (flex-wrap) and the
//    reduced-motion guard.
// 3. Every type listed in MIGRATED_TYPES actually renders the ns shell.
import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..', '..');

// Sources are CRLF in this repo; normalize so brace/newline scanning is simple.
const readSource = (...parts) => readFileSync(join(root, ...parts), 'utf8').replace(/\r\n/g, '\n');

function extractObjectBody(source, marker, file) {
  const start = source.indexOf(marker);
  if (start === -1) throw new Error(`Could not find "${marker}" in ${file} — re-grep the anchor`);
  const open = source.indexOf('{', start);
  let depth = 0;
  for (let i = open; i < source.length; i += 1) {
    if (source[i] === '{') depth += 1;
    else if (source[i] === '}') {
      depth -= 1;
      if (depth === 0) return source.slice(open + 1, i);
    }
  }
  throw new Error(`Unbalanced braces after "${marker}" in ${file}`);
}

function parseKeys(objectBody) {
  // Matches both bare (character:) and quoted ('niche-gen':) keys; values are
  // identifiers or quoted strings and never precede a colon, so they no-match.
  return [...objectBody.matchAll(/(?:'([^']+)'|(?<![\w'".])([A-Za-z][\w-]*))\s*:/g)]
    .map((m) => m[1] ?? m[2]);
}

const canvasSource = readSource('src', 'canvas', 'CanvasView.jsx');
const explicitTypes = parseKeys(
  extractObjectBody(canvasSource, 'const nodeTypes =', 'CanvasView.jsx'),
);

const sfSource = readSource('src', 'canvas', 'spriteForgeChunks.jsx');
const sfTypes = parseKeys(
  extractObjectBody(sfSource, 'export const SF_CHUNK_TYPES =', 'spriteForgeChunks.jsx'),
);

const registeredTypes = [...new Set([...explicitTypes, ...sfTypes])];

// Parse the registry from source rather than importing it: `?raw` imports are a
// Vite-only construct and this guard must not depend on transform behavior.
const iconsSource = readSource('src', 'canvas', 'chrome', 'nodeIcons.js');
const iconEntries = [
  ...extractObjectBody(iconsSource, 'export const NODE_ICONS =', 'nodeIcons.js')
    .matchAll(/'([^']+)':\s*'([^']+)'/g),
].map((m) => [m[1], m[2]]);
const NODE_ICONS = Object.fromEntries(iconEntries);

const css = readSource('src', 'canvas', 'chrome', 'nodeChrome.css');

describe('node chrome drift guard', () => {
  it('parses the live registries (sanity floor)', () => {
    expect(explicitTypes.length).toBeGreaterThanOrEqual(58);
    expect(sfTypes.length).toBeGreaterThanOrEqual(9);
    expect(registeredTypes).toContain('visual-field');
    expect(registeredTypes).toContain('sf-palette');
  });

  it('every registered node type has a NODE_ICONS entry', () => {
    const missing = registeredTypes.filter((type) => !NODE_ICONS[type]);
    expect(missing, `node types without a pixelarticons mapping: ${missing.join(', ')}`)
      .toEqual([]);
  });

  const iconPath = (icon) => join(root, 'node_modules', 'pixelarticons', 'svg', `${icon}.svg`);

  it('every mapped icon file exists in node_modules/pixelarticons/svg/', () => {
    const broken = iconEntries
      .filter(([, icon]) => !existsSync(iconPath(icon)))
      .map(([type, icon]) => `${type} -> ${icon}.svg`);
    expect(broken, `NODE_ICONS entries pointing at missing files: ${broken.join(', ')}`)
      .toEqual([]);
  });

  it('every mapped icon is currentColor-native (no legacy fill="black" files)', () => {
    // 64 of the pack's 877 files still use fill="none" root + fill="black" path
    // and would render black-on-black in the accent-tinted chip. We do not
    // rewrite fills at runtime — we refuse those files. Pick another icon.
    const legacy = iconEntries
      .filter(([, icon]) => existsSync(iconPath(icon)))
      .filter(([, icon]) => !readFileSync(iconPath(icon), 'utf8').includes('fill="currentColor"'))
      .map(([type, icon]) => `${type} -> ${icon}.svg`);
    expect(legacy, `legacy fill="black" icons (invisible in the chip): ${legacy.join(', ')}`)
      .toEqual([]);
  });

  it('every mapped icon is actually imported and wired into ICONS', () => {
    // Source-level so the guard stays independent of Vite's `?raw` transform:
    // a name can be spelled right in NODE_ICONS but never imported, or imported
    // and keyed under a different name in ICONS. Both would throw at runtime.
    const wiredNames = new Set(parseKeys(extractObjectBody(iconsSource, 'const ICONS =', 'nodeIcons.js')));
    const unwired = [...new Set(iconEntries.map(([, icon]) => icon))].filter(
      (icon) =>
        !iconsSource.includes(`'pixelarticons/svg/${icon}.svg?raw'`) || !wiredNames.has(icon),
    );
    expect(unwired, `icons named in NODE_ICONS but not imported/wired: ${unwired.join(', ')}`)
      .toEqual([]);
  });

  it('.ns-actions keeps the spill-proof flex-wrap grammar', () => {
    const rule = css.match(/\.ns-actions\s*\{([^}]*)\}/);
    expect(rule, 'nodeChrome.css must define a .ns-actions rule').toBeTruthy();
    expect(rule[1]).toContain('flex-wrap');
  });

  it('nodeChrome.css carries a reduced-motion guard', () => {
    expect(css).toContain('prefers-reduced-motion');
  });

  it('done/success stays cyan — no green literal in the chrome', () => {
    expect(css.toLowerCase()).not.toContain('#2ecc71');
  });
});

/* ===== MIGRATION LEDGER =====
   Each facelift wave appends the node types it migrated to this array. The
   check below then holds those types to the ns shell forever — a later edit
   that reverts a node to bespoke chrome fails here.

   A wave agent's ONLY job in this file is to add type names to MIGRATED_TYPES.
   The 5 headerless leaf types (character, ingredient, type, group, output) keep
   their leaf pattern by design and are never listed. */
export const MIGRATED_TYPES = [
  // W1 — pipeline lane (dialect B), inline in CanvasView.jsx
  'niche-gen',
  'ugc-gen',
  'avatar-frame',
  'char-scene',
  'clip-splitter',
  'ugc-video',
  'carousel',
  'vid-prompt',

  // W2 — pipeline lane cont. (dialect B), inline in CanvasView.jsx
  'gami',
  'gami-art',
  'title-card',
  'frame-sandwich',
  'remotion-comp',
  'ffmpeg-grade',
  'chroma-composite',
  'chroma-motion',
  'chroma-stylize',

  // W3 — flat/terminal family (dialect C), inline in CanvasView.jsx
  'generator',
  'kie',
  'kie-img2vid',
  'blotato',
  'suno',
  'terminal',
  'cmd-runner',
  'skyframe-picker',
  'mindwire',
  'pixel-forge',
  'postiz',
  'script-pinner',
  'audio-viz',
  'bokeh',
  'arecibo-recap',

  // W4 — dialect A + PRD family, inline in CanvasView.jsx
  // (+ the 9 sprite-forge chunk types, which live in spriteForgeChunks.jsx and
  //  adopt the shell through the shared ChunkShell → NodeShell wrapper)
  'image-2',
  'qc-gate',
  'broll',
  'video-source',
  'cartesian',
  'asset-sequence',
  'motion-bake',
  'hyperframes',
  'live-preview',
  'prd-lens',
  'prd-prompt',
  'prd-chat',
  'prd-design',
  'prd-render',
  'pop-beats',
  'stack-video',
  'sprite-forge',
  'sf-palette',
  'sf-hero-identity',
  'sf-taglines',
  'sf-world-identity',
  'sf-stats',
  'sf-sidebar',
  'sf-party',
  'sf-actions',
  'sf-asset-bands',

  // W5 — visual lab (the chrome's canon donors), in visual-lab/VisualLabNodes.jsx
  'visual-controls',
  'visual-field',
  'visual-bake',
];

describe('migration ledger — listed types render the ns shell', () => {
  // Three legitimate ways a node adopts the shell: the literal root class, the
  // NodeShell component, or the nsShellClass() helper (CanvasView.jsx's inline
  // nodes keep their own root <div> and compose the class through the helper).
  const NS_MARKERS = ['cv-node ns', 'NodeShell', 'nsShellClass('];
  const hasMarker = (src) => NS_MARKERS.some((m) => src.includes(m));

  // type -> component identifier, from the live registry source
  const registryEntries = new Map(
    [
      ...extractObjectBody(canvasSource, 'const nodeTypes =', 'CanvasView.jsx')
        .matchAll(/(?:'([^']+)'|(?<![\w'".])([A-Za-z][\w-]*))\s*:\s*([A-Za-z_$][\w$]*)/g),
    ].map((m) => [m[1] ?? m[2], m[3]]),
  );
  for (const [type, component] of [
    ...extractObjectBody(sfSource, 'export const SF_CHUNK_TYPES =', 'spriteForgeChunks.jsx')
      .matchAll(/'([^']+)':\s*([A-Za-z_$][\w$]*)/g),
  ].map((m) => [m[1], m[2]])) {
    registryEntries.set(type, component);
  }

  // component identifier -> satellite file, from CanvasView.jsx imports
  const importMap = new Map();
  for (const m of canvasSource.matchAll(/import\s+(?:(\w+)|\{([^}]+)\})\s+from\s+'(\.[^']+)'/g)) {
    const names = m[1] ? [m[1]] : m[2].split(',').map((n) => n.trim().split(/\s+as\s+/).pop());
    for (const name of names) importMap.set(name, m[3]);
  }

  function componentSource(componentName) {
    if (sfSource.includes(`function ${componentName}(`)) return sfSource;
    const inlineAt = canvasSource.indexOf(`function ${componentName}(`);
    if (inlineAt !== -1) {
      // Top-level function declarations close with `}` at column 0.
      const end = canvasSource.indexOf('\n}\n', inlineAt);
      return canvasSource.slice(inlineAt, end === -1 ? undefined : end + 2);
    }
    const rel = importMap.get(componentName);
    if (!rel) return null;
    for (const suffix of ['', '.jsx', '.js']) {
      const p = join(root, 'src', 'canvas', `${rel}${suffix}`);
      if (existsSync(p)) return readFileSync(p, 'utf8');
    }
    return null;
  }

  it('every MIGRATED_TYPES entry is a real registered type', () => {
    const unknown = MIGRATED_TYPES.filter((type) => !registryEntries.has(type));
    expect(unknown, `MIGRATED_TYPES names no longer in the registry: ${unknown.join(', ')}`)
      .toEqual([]);
  });

  it('every MIGRATED_TYPES entry uses cv-node ns / NodeShell', () => {
    const offenders = [];
    for (const type of MIGRATED_TYPES) {
      const component = registryEntries.get(type);
      if (!component) continue; // reported by the test above
      const src = componentSource(component);
      if (!src) offenders.push(`${type} (${component}: source not found)`);
      else if (!hasMarker(src)) offenders.push(`${type} (${component})`);
    }
    expect(offenders, `migrated types without the ns shell: ${offenders.join(', ')}`).toEqual([]);
  });
});
