import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { Script } from "node:vm";

const [catalogueText, stylesheet, demo, explorer, packageText, readme, changelog] = await Promise.all([
    readFile(new URL("../data/icons.json", import.meta.url), "utf8"),
    readFile(new URL("../miset.css", import.meta.url), "utf8"),
    readFile(new URL("../demo.html", import.meta.url), "utf8"),
    readFile(new URL("../assets/js/explorer.js", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../README.md", import.meta.url), "utf8"),
    readFile(new URL("../CHANGELOG.md", import.meta.url), "utf8")
]);

const catalogue = JSON.parse(catalogueText);
const packageInfo = JSON.parse(packageText);
const names = Object.keys(catalogue);

assert.equal(packageInfo.version, "1.1.0", "The package version should match the current project release.");
assert.ok(changelog.includes("## [1.1.0] - 2026-12-21"), "The changelog should document the current release.");
assert.ok(readme.includes("CHANGELOG.md"), "The README should link to the changelog.");
assert.match(stylesheet, /Version:\s*1\.1\.0/, "The stylesheet version should match the package version.");
assert.match(demo, /MISET\s*·\s*Version\s*1\.1\.0/, "The demo version should match the package version.");
assert.ok(!readme.includes("\\`"), "README code spans should use valid Markdown backticks.");

const fontPaths = [...stylesheet.matchAll(/url\(["']?(\.\/fonts\/[^"')]+\.woff2)["']?\)/g)]
    .map((match) => match[1])
    .sort();
assert.deepEqual(fontPaths, [
    "./fonts/outlined.woff2",
    "./fonts/regular.woff2",
    "./fonts/round.woff2",
    "./fonts/sharp.woff2",
    "./fonts/twotone.woff2"
].sort(), "The stylesheet should reference the five bundled font files.");

for (const fontPath of fontPaths) {
    const font = await readFile(new URL("../" + fontPath, import.meta.url));
    assert.ok(font.length > 0, "Missing or empty font file: " + fontPath);
}

assert.equal(names.length, 2276, "The complete upstream catalogue should contain 2,276 entries.");
assert.ok(names.includes("home"), "The catalogue should include common icon names.");
assert.ok(names.includes("search_off"), "The catalogue should include search_off.");

for (const [name, codepoint] of Object.entries(catalogue)) {
    assert.match(name, /^[a-z0-9_]+$/, "Invalid icon name: " + name);
    assert.match(codepoint, /^[0-9a-f]{4,6}$/i, "Invalid codepoint for " + name);
}

assert.equal((stylesheet.match(/@font-face\s*\{/g) || []).length, 5);
for (const className of [
    "mi-regular",
    "mi-outlined",
    "mi-round",
    "mi-sharp",
    "mi-two-tone",
    "mi-duotone",
    "mi-spin",
    "mi-pulse",
    "mi-stack"
]) {
    assert.ok(stylesheet.includes("." + className), "Missing CSS class: " + className);
}

const pulseFrames = stylesheet.match(/@keyframes mi-pulse\s*\{([\s\S]*?)\n\}/);
assert.ok(pulseFrames, "The pulse animation should be defined.");
assert.ok(pulseFrames[1].includes("scale: 1.15"), "The pulse animation should scale the icon.");
assert.ok(!pulseFrames[1].includes("rotate:"), "The pulse animation must not rotate the icon.");
assert.ok(stylesheet.includes("@media (prefers-reduced-motion: reduce)"));
assert.ok(stylesheet.includes(".mi-spin:not(.mi-motion-opt-in)"));
assert.ok(demo.includes("--mi-size: 32px;"), "Demo cards should set the base icon size without overriding sizing utilities.");
assert.ok(!demo.includes(".demo-card > .mi {"), "Demo CSS must not override individual sizing utilities.");
assert.ok(demo.includes("color-scheme: light;"), "The documentation demo should use a light colour scheme.");
assert.ok(demo.includes("--bg-color: #f8fafc;"), "The documentation page should use a light background.");
assert.ok(demo.includes("--card-bg: #ffffff;"), "Demo sections should use white surfaces.");
assert.ok(!demo.includes("filter: invert("), "Two Tone previews must not use colour inversion.");
assert.ok(!stylesheet.includes("filter: invert("), "The reusable stylesheet must not use colour inversion.");
assert.ok(demo.includes('id="enableAnimations"'));
assert.ok(explorer.includes('classList.toggle("mi-motion-opt-in"'));
assert.ok(!stylesheet.includes("speak: never"), "Non-standard speak declaration should not be used.");
const cssClasses = new Set([...stylesheet.matchAll(/\.([a-z][a-z0-9_-]*)/g)].map((match) => match[1]));
const demoIconClasses = new Set(
    [...demo.matchAll(/class=["']([^"']+)["']/g)]
        .flatMap((match) => match[1].split(/\s+/))
        .filter((className) => className.startsWith("mi-"))
);
for (const className of demoIconClasses) {
    assert.ok(cssClasses.has(className), "Demo references an undefined MISET class: " + className);
}

assert.ok(demo.includes(".icon-preview-all"));
assert.ok(demo.includes("grid-template-columns: repeat(5, minmax(0, 1fr));"), "All-style previews should use five equal-width icon slots.");
assert.ok(demo.includes(".icon-preview > .mi") && demo.includes("max-width: 100%;") && demo.includes("overflow: hidden;"), "Icon previews must constrain wide glyph or fallback text to their own slot.");
assert.match(demo, /\.icon-preview > \.mi\s*\{[^}]*width: 1em;[^}]*flex: 0 0 1em;[^}]*text-align: center;/s, "Single-style icon glyphs should use a fixed em-sized, centred preview box.");
assert.ok(explorer.includes('"icon-preview icon-preview-all"'), "All-style previews should receive their dedicated grid layout.");
assert.ok(demo.includes('id="iconGrid"'));
assert.ok(demo.includes('id="styleFilter"'));
assert.ok(demo.includes('src="./assets/js/explorer.js"'));
assert.ok(explorer.includes('fetch("./data/icons.json")'));
assert.ok(explorer.includes("STYLES"));
assert.ok(!explorer.includes("const iconList = ["), "The demo must use the generated catalogue, not a manual list.");
new Script(explorer);

console.log("MISET validation passed: " + names.length + " icon names and five font families.");
