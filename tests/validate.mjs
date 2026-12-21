import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { Script } from "node:vm";

const [catalogueText, stylesheet, demo, explorer] = await Promise.all([
    readFile(new URL("../data/icons.json", import.meta.url), "utf8"),
    readFile(new URL("../miset.css", import.meta.url), "utf8"),
    readFile(new URL("../demo.html", import.meta.url), "utf8"),
    readFile(new URL("../assets/js/explorer.js", import.meta.url), "utf8")
]);

const catalogue = JSON.parse(catalogueText);
const names = Object.keys(catalogue);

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
assert.ok(demo.includes('id="enableAnimations"'));
assert.ok(explorer.includes('classList.toggle("mi-motion-opt-in"'));
assert.ok(!stylesheet.includes("speak: never"), "Non-standard speak declaration should not be used.");
assert.ok(demo.includes('id="iconGrid"'));
assert.ok(demo.includes('id="styleFilter"'));
assert.ok(demo.includes('src="./assets/js/explorer.js"'));
assert.ok(explorer.includes('fetch("./data/icons.json")'));
assert.ok(explorer.includes("STYLES"));
assert.ok(!explorer.includes("const iconList = ["), "The demo must use the generated catalogue, not a manual list.");
new Script(explorer);

console.log("MISET validation passed: " + names.length + " icon names and five font families.");
