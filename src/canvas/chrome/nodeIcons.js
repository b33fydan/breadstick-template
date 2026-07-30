// src/canvas/chrome/nodeIcons.js — pixel icon registry for canvas nodes.
//
// Source: `pixelarticons` (MIT, https://pixelarticons.com) — 877 24x24 SVGs
// shipped as an npm dependency. The icons used here already carry
// fill="currentColor" on their <svg> root, so there is NO fill-replacement
// transform: the chip's `color: var(--node-accent)` drives the hue directly.
// (The pack also ships `-sharp` variants; we prefer the softer default.)
//
// CAVEAT — 64 of the 877 files are still on the pack's legacy format
// (`fill="none"` on the root + `fill="black"` on the path: alien, webcam,
// pencil, snake, t-rex, loading*, letter-*, …). Those render black-on-black in
// the icon chip, so they are unusable here. Do not "fix" that with a runtime
// fill rewrite — pick a currentColor-native icon instead. nodeChrome.test.js
// fails loudly if a mapped icon is one of the legacy files.
//
// Icons are imported explicitly, one line per icon, rather than via
// import.meta.glob. Both work under this repo's Vite, but explicit imports
// (a) bundle only the ~65 icons actually used instead of all 877, and
// (b) make the license-clean provenance of every icon greppable in one file.
// Adding a node type = add an import + an ICONS entry + a NODE_ICONS entry.
//
// Doctrine: every registered node type MUST have an entry (drift guard in
// nodeChrome.test.js); nodeIcon() throws on unknown types — no silent fallback.

import article from 'pixelarticons/svg/article.svg?raw';
import audioWaveform from 'pixelarticons/svg/audio-waveform.svg?raw';
import avatarSquare from 'pixelarticons/svg/avatar-square.svg?raw';
import blocks from 'pixelarticons/svg/blocks.svg?raw';
import bookmark from 'pixelarticons/svg/bookmark.svg?raw';
import brush from 'pixelarticons/svg/brush.svg?raw';
import bulletlist from 'pixelarticons/svg/bulletlist.svg?raw';
import calendar from 'pixelarticons/svg/calendar.svg?raw';
import camera from 'pixelarticons/svg/camera.svg?raw';
import cardText from 'pixelarticons/svg/card-text.svg?raw';
import chartBarBig from 'pixelarticons/svg/chart-bar-big.svg?raw';
import checkDouble from 'pixelarticons/svg/check-double.svg?raw';
import chevronRight from 'pixelarticons/svg/chevron-right.svg?raw';
import circlePile from 'pixelarticons/svg/circle-pile.svg?raw';
import clapperboard from 'pixelarticons/svg/clapperboard.svg?raw';
import colorsSwatch from 'pixelarticons/svg/colors-swatch.svg?raw';
import comment from 'pixelarticons/svg/comment.svg?raw';
import cpu from 'pixelarticons/svg/cpu.svg?raw';
import crown from 'pixelarticons/svg/crown.svg?raw';
import drum from 'pixelarticons/svg/drum.svg?raw';
import earth from 'pixelarticons/svg/earth.svg?raw';
import feather from 'pixelarticons/svg/feather.svg?raw';
import filter from 'pixelarticons/svg/filter.svg?raw';
import flatten from 'pixelarticons/svg/flatten.svg?raw';
import floatLeft from 'pixelarticons/svg/float-left.svg?raw';
import folder from 'pixelarticons/svg/folder.svg?raw';
import frame from 'pixelarticons/svg/frame.svg?raw';
import galleryThumbnails from 'pixelarticons/svg/gallery-thumbnails.svg?raw';
import gamepad from 'pixelarticons/svg/gamepad.svg?raw';
import grid2x3 from 'pixelarticons/svg/grid-2x3.svg?raw';
import grid3x2 from 'pixelarticons/svg/grid-3x2.svg?raw';
import grid3x3 from 'pixelarticons/svg/grid-3x3.svg?raw';
import image from 'pixelarticons/svg/image.svg?raw';
import images from 'pixelarticons/svg/images.svg?raw';
import joystick from 'pixelarticons/svg/joystick.svg?raw';
import lasso from 'pixelarticons/svg/lasso.svg?raw';
import library from 'pixelarticons/svg/library.svg?raw';
import loader from 'pixelarticons/svg/loader.svg?raw';
import magicEdit from 'pixelarticons/svg/magic-edit.svg?raw';
import messageText from 'pixelarticons/svg/message-text.svg?raw';
import monitor from 'pixelarticons/svg/monitor.svg?raw';
import music from 'pixelarticons/svg/music.svg?raw';
import packageBox from 'pixelarticons/svg/package.svg?raw'; // `package` is a reserved word in modules
import pictureInPicture from 'pixelarticons/svg/picture-in-picture.svg?raw';
import pointer from 'pixelarticons/svg/pointer.svg?raw';
import potion from 'pixelarticons/svg/potion.svg?raw';
import presentation from 'pixelarticons/svg/presentation.svg?raw';
import quoteTextInline from 'pixelarticons/svg/quote-text-inline.svg?raw';
import radio from 'pixelarticons/svg/radio.svg?raw';
import save from 'pixelarticons/svg/save.svg?raw';
import scissors from 'pixelarticons/svg/scissors.svg?raw';
import script from 'pixelarticons/svg/script.svg?raw';
import send from 'pixelarticons/svg/send.svg?raw';
import settings2 from 'pixelarticons/svg/settings-2.svg?raw';
import shapes from 'pixelarticons/svg/shapes.svg?raw';
import share from 'pixelarticons/svg/share.svg?raw';
import sortHorizontal from 'pixelarticons/svg/sort-horizontal.svg?raw';
import sparkles from 'pixelarticons/svg/sparkles.svg?raw';
import terminal from 'pixelarticons/svg/terminal.svg?raw';
import user from 'pixelarticons/svg/user.svg?raw';
import users from 'pixelarticons/svg/users.svg?raw';
import video from 'pixelarticons/svg/video.svg?raw';
import wind from 'pixelarticons/svg/wind.svg?raw';
import windowFrame from 'pixelarticons/svg/window-frame.svg?raw';
import zoomIn from 'pixelarticons/svg/zoom-in.svg?raw';

// Pack name -> raw markup. Keys are the exact pixelarticons file base names so
// NODE_ICONS values stay greppable against node_modules/pixelarticons/svg/.
const ICONS = {
  'article': article,
  'audio-waveform': audioWaveform,
  'avatar-square': avatarSquare,
  'blocks': blocks,
  'bookmark': bookmark,
  'brush': brush,
  'bulletlist': bulletlist,
  'calendar': calendar,
  'camera': camera,
  'card-text': cardText,
  'chart-bar-big': chartBarBig,
  'check-double': checkDouble,
  'chevron-right': chevronRight,
  'circle-pile': circlePile,
  'clapperboard': clapperboard,
  'colors-swatch': colorsSwatch,
  'comment': comment,
  'cpu': cpu,
  'crown': crown,
  'drum': drum,
  'earth': earth,
  'feather': feather,
  'filter': filter,
  'flatten': flatten,
  'float-left': floatLeft,
  'folder': folder,
  'frame': frame,
  'gallery-thumbnails': galleryThumbnails,
  'gamepad': gamepad,
  'grid-2x3': grid2x3,
  'grid-3x2': grid3x2,
  'grid-3x3': grid3x3,
  'image': image,
  'images': images,
  'joystick': joystick,
  'lasso': lasso,
  'library': library,
  'loader': loader,
  'magic-edit': magicEdit,
  'message-text': messageText,
  'monitor': monitor,
  'music': music,
  'package': packageBox,
  'picture-in-picture': pictureInPicture,
  'pointer': pointer,
  'potion': potion,
  'presentation': presentation,
  'quote-text-inline': quoteTextInline,
  'radio': radio,
  'save': save,
  'scissors': scissors,
  'script': script,
  'send': send,
  'settings-2': settings2,
  'shapes': shapes,
  'share': share,
  'sort-horizontal': sortHorizontal,
  'sparkles': sparkles,
  'terminal': terminal,
  'user': user,
  'users': users,
  'video': video,
  'wind': wind,
  'window-frame': windowFrame,
  'zoom-in': zoomIn,
};

// One entry per registered node type (the nodeTypes map in CanvasView.jsx +
// SF_CHUNK_TYPES in spriteForgeChunks.jsx). Values are exact pixelarticons file
// base names. The three script generators intentionally share `script` (the
// accent color differentiates them); every other icon is unique.
export const NODE_ICONS = {
  // classic pipeline leaves + core
  'character': 'user',
  'ingredient': 'potion',
  'type': 'bulletlist',
  'generator': 'script',
  'output': 'article',
  'group': 'blocks',

  // script generators (shared icon, accent differentiates)
  'niche-gen': 'script',
  'ugc-gen': 'script',

  // UGC lane
  'avatar-frame': 'avatar-square',
  'char-scene': 'image',
  'clip-splitter': 'scissors',
  'ugc-video': 'video',

  // carousel / 16-gami / video lanes
  'gami': 'shapes',
  'gami-art': 'feather',
  'carousel': 'gallery-thumbnails',
  'vid-prompt': 'message-text',
  'kie': 'cpu',
  'kie-img2vid': 'clapperboard',
  'title-card': 'card-text',
  'frame-sandwich': 'flatten',
  'remotion-comp': 'presentation',

  // post / compositing
  'ffmpeg-grade': 'filter',
  'chroma-composite': 'lasso',
  'chroma-motion': 'wind',
  'chroma-stylize': 'magic-edit',
  'live-preview': 'monitor',
  'image-2': 'images',
  'qc-gate': 'check-double',
  'hyperframes': 'window-frame',
  'broll': 'library',
  'video-source': 'camera',
  'cartesian': 'grid-3x3',
  'asset-sequence': 'sort-horizontal',
  'motion-bake': 'save',
  'stack-video': 'picture-in-picture',

  // visual lab
  'visual-controls': 'settings-2',
  'visual-field': 'grid-2x3',
  'visual-bake': 'package',

  // utilities / terminal family
  'skyframe-picker': 'folder',
  'cmd-runner': 'chevron-right',
  'terminal': 'terminal',
  'suno': 'music',
  'mindwire': 'share',
  'pixel-forge': 'brush',
  'sprite-forge': 'gamepad',

  // PRD family
  'prd-lens': 'zoom-in',
  'prd-prompt': 'pointer',
  'prd-chat': 'comment',
  'prd-design': 'frame',
  'prd-render': 'loader',

  // publishing / audio / misc
  'pop-beats': 'drum',
  'postiz': 'calendar',
  'blotato': 'send',
  'script-pinner': 'bookmark',
  'audio-viz': 'audio-waveform',
  'bokeh': 'circle-pile',
  'arecibo-recap': 'radio',

  // conversational
  'conductor': 'sparkles',

  // sprite forge chunks (one family, one icon per card section)
  'sf-palette': 'colors-swatch',
  'sf-hero-identity': 'crown',
  'sf-taglines': 'quote-text-inline',
  'sf-world-identity': 'earth',
  'sf-stats': 'chart-bar-big',
  'sf-sidebar': 'float-left',
  'sf-party': 'users',
  'sf-actions': 'joystick',
  'sf-asset-bands': 'grid-3x2',
};

// Resolve an icon by pack name (e.g. a NodeShell `icon` override).
export function iconByName(name) {
  const svg = ICONS[name];
  if (!svg) {
    throw new Error(
      `iconByName: no pixelarticons icon named "${name}" is registered — add an import + ICONS entry in src/canvas/chrome/nodeIcons.js`,
    );
  }
  return svg;
}

// Resolve the inlined SVG markup for a node type.
export function nodeIcon(type) {
  const name = NODE_ICONS[type];
  if (!name) {
    throw new Error(
      `nodeIcon: unknown node type "${type}" — add an entry to NODE_ICONS in src/canvas/chrome/nodeIcons.js`,
    );
  }
  return iconByName(name);
}
