# Material Icon Set (MISET)

**Material Icon Set** is a lightweight, self-hosted CSS icon library built around Google's five static Material Icons font families.

- No runtime dependencies.
- No external font requests.
- Five font styles: Regular, Outlined, Round, Sharp and Two Tone.
- Searchable icon catalogue with style comparison in the demo.
- CSS utilities for sizing, alignment, transforms, animation, colour, backgrounds and stacking.

## Contents

- \`miset.css\` — the library stylesheet.
- \`fonts/\` — the five WOFF2 font files.
- \`demo.html\` — interactive documentation and icon explorer.
- \`assets/js/explorer.js\` — demo-only explorer behaviour.
- \`data/icons.json\` — icon names and Unicode codepoints used by the explorer.

## Installation

Copy \`miset.css\` and the complete \`fonts/\` directory into your project. Keep the relative directory structure, or update the font URLs in the stylesheet.

~~~html
<link rel="stylesheet" href="/path/to/miset.css">
~~~

## Basic usage

~~~html
<span class="mi mi-regular" aria-hidden="true">home</span>
<span class="mi mi-outlined" aria-hidden="true">home</span>
<span class="mi mi-round" aria-hidden="true">home</span>
<span class="mi mi-sharp" aria-hidden="true">home</span>
<span class="mi mi-two-tone" aria-hidden="true">home</span>
~~~

The icon name is the Material Icons ligature. Use the same name across the five font styles when it is present in the selected font.

### Font styles

| Style | Class |
| --- | --- |
| Regular (filled) | \`mi-regular\` |
| Outlined | \`mi-outlined\` |
| Round | \`mi-round\` |
| Sharp | \`mi-sharp\` |
| Two Tone | \`mi-two-tone\` |

\`mi\` is the base class and defaults to Regular. \`mi-duotone\` remains available as an alias for \`mi-two-tone\`.

## CSS utilities

### Sizing

\`mi-xs\`, \`mi-sm\`, \`mi-md\`, \`mi-lg\`, \`mi-xl\`, \`mi-2x\` through \`mi-6x\`, \`mi-8x\` and \`mi-10x\`.

~~~html
<span class="mi mi-regular mi-2x" aria-hidden="true">home</span>
~~~

### Layout and alignment

- Display: \`mi-inline\`, \`mi-inline-block\`, \`mi-block\`, \`mi-flex\`, \`mi-hidden\`.
- Fixed width: \`mi-fw\`.
- Vertical alignment: \`mi-align-baseline\`, \`mi-align-top\`, \`mi-align-middle\`, \`mi-align-bottom\`, \`mi-align-text-top\`, \`mi-align-text-bottom\`.

### Transforms

\`mi-rotate-90\`, \`mi-rotate-180\`, \`mi-rotate-270\`, \`mi-flip-horizontal\`, \`mi-flip-vertical\` and \`mi-flip-both\`. Individual CSS transform properties allow rotation and flipping utilities to be combined.

### Animation

\`mi-spin\`, \`mi-pulse\`, \`mi-bounce\`, \`mi-fade\`, \`mi-shake\` and \`mi-beat\`. Use \`mi-spin-slow\`, \`mi-spin-fast\`, \`mi-pulse-slow\` and \`mi-pulse-fast\` to adjust speed. \`mi-spin-reverse\` reverses the spin and \`mi-animation-paused\` pauses an animation.

All built-in animations respect \`prefers-reduced-motion\`.

### Colour and backgrounds

Colour utilities: \`mi-primary\`, \`mi-secondary\`, \`mi-success\`, \`mi-danger\`, \`mi-warning\`, \`mi-info\`, \`mi-muted\`, \`mi-white\` and \`mi-black\`.

Background utilities: \`mi-bg\`, \`mi-bg-circle\`, \`mi-bg-primary\`, \`mi-bg-success\` and \`mi-bg-danger\`. Border utilities: \`mi-border\` and \`mi-border-circle\`.

The colour utilities use CSS custom properties such as \`--mi-primary\` and \`--mi-success\`, which can be overridden by the consuming project.

### Stacking and lists

Use \`mi-stack\` with \`mi-stack-1x\` and \`mi-stack-2x\` to layer icons. Use \`mi-ul\` on a list to align icon bullets.

## Icon explorer

Open \`demo.html\` through a local HTTP server. The explorer loads \`data/icons.json\` using \`fetch()\`; opening the file directly with a \`file://\` URL may be blocked by browser security rules.

For example:

~~~sh
python3 -m http.server 8000
~~~

Then visit \`http://localhost:8000/demo.html\`.

The explorer provides:

- Search across the complete 2,276-name catalogue.
- All-style comparison or a single selected style.
- Alphabetical ascending and descending sorting.
- Progressive rendering to avoid inserting the full catalogue into the DOM at once.
- A selected-icon panel showing all five styles and the Unicode codepoint.
- Copyable HTML snippets and CSS class names for each style.
- Keyboard-operable controls and live status announcements.

The catalogue is a name/codepoint index. It does not contain SVG artwork or category metadata.

## Browser support

MISET uses WOFF2 fonts and modern CSS features, including individual transform properties. Use current evergreen browsers. If older browser support is required, provide equivalent \`transform\` declarations in your application stylesheet.

## Accessibility

Decorative icons should use \`aria-hidden="true"\`. When an icon conveys information without visible text, provide an accessible name on the containing control or use an appropriate \`role\` and \`aria-label\`. Do not use an icon alone as the accessible name of a button unless its purpose is clear to assistive technology.

Prefer native \`<button>\` elements for interactive icons. The \`mi-clickable\` utility styles focus and hover states; it does not make a non-interactive element keyboard accessible by itself.

## Licensing and attribution

The MISET stylesheet, demo code and project documentation are provided under the MIT licence in \`LICENSE\`.

The Material Icons font files and icon catalogue are derived from Google's Material Icons and are distributed under the Apache License, Version 2.0. See \`FONT-LICENSE\` and \`NOTICE\`. The font files in this repository correspond to the \`material-icons\` package release \`1.13.14\` from [marella/material-icons](https://github.com/marella/material-icons), with the original font files renamed for MISET.

Material Icons are designed by Google. MISET is an independent project and is not affiliated with or endorsed by Google.
