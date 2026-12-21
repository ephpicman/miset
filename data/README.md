# Icon catalogue

\`icons.json\` maps each Material Icons ligature name to its hexadecimal Unicode codepoint.

The catalogue is sourced from the \`_data/codepoints.json\` metadata in [marella/material-icons](https://github.com/marella/material-icons), release \`1.13.14\`. The five WOFF2 files in \`../fonts/\` match the corresponding font assets in that release.

The explorer uses this file as a local, static data source. It does not make requests to Google or to the upstream repository at runtime.

The catalogue is metadata for the font glyphs, not SVG artwork or category metadata. The five bundled font files are supplied together by the upstream package.
