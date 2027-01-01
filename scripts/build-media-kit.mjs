// Regenerates public/press/* and public/og/unstoppable.jpg from content/press.json.
// Run after editing the press data:  node scripts/build-media-kit.mjs
// Needs Playwright (with Chromium) and the `zip` command; neither ships to production.
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const press = JSON.parse(readFileSync("content/press.json", "utf8"));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;

const html = `<!doctype html><meta charset="utf-8"><style>
body{font:11pt/1.55 Georgia,serif;color:#111;margin:0}h1{font-size:24pt;margin:0}
h2{font:700 9pt monospace;letter-spacing:.14em;text-transform:uppercase;margin:22px 0 6px;break-after:avoid}</style>
<h1>Ryan J. Pyles</h1><p>Media kit · Elian Voigt · FORMÆTRIX · ${press.contact}</p>
<h2>Short bio</h2><p>${esc(press.shortBio)}</p>
<h2>Long bio</h2>${press.longBio.map((p) => `<p>${esc(p)}</p>`).join("")}
<h2>One person, three names</h2>${list(press.names.map((n) => `<b>${n.name}</b>: ${esc(n.role)}`))}
<h2>Interview topics</h2>${list(press.topics.map(esc))}
<h2>Books (as Elian Voigt, FORMÆTRIX)</h2>${list(press.books.map((b) => `<i>${esc(b.title)}</i>${b.isbn ? ` · ISBN ${b.isbn}` : ""} · <a href="${b.url}">${b.url}</a>`))}
<p><i>Liminal 18:17</i>: forthcoming. Advance reader copies available on request.</p>
<h2>Links</h2>${list(["https://ryanpyles.com/press", "https://www.elianvoigt.com", "https://www.formaetrix.com", press.authorPage])}
<h2>Photos (in the ZIP, retouched)</h2><p>Credit: Courtesy of Ryan J. Pyles / FORMÆTRIX.</p>`;

const browser = await chromium.launch();
const page = await browser.newPage();
mkdirSync("public/press", { recursive: true });
await page.setContent(html);
const pdf = "public/press/ryan-pyles-media-kit.pdf";
await page.pdf({ path: pdf, format: "Letter", margin: { top: "0.8in", bottom: "0.8in", left: "0.9in", right: "0.9in" } });

await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(`<meta charset="utf-8"><body style="margin:0;width:1200px;height:630px;background:#0a0a0a;color:#ece6dc;font-family:Georgia,serif;display:flex;flex-direction:column;justify-content:center;padding:0 90px;box-sizing:border-box">
<div style="font:600 22px monospace;letter-spacing:.2em;text-transform:uppercase;color:#d9774f">The Unstoppable Project 2026</div>
<div style="font-size:68px;line-height:1.15;margin:28px 0">Starting over is part of my story.</div><div style="font-size:30px">Ryan J. Pyles · ryanpyles.com/unstoppable</div>`);
await page.screenshot({ path: "public/og/unstoppable.jpg", type: "jpeg", quality: 90 });
await browser.close();

const tmp = mkdtempSync(path.join(tmpdir(), "kit-"));
cpSync(pdf, path.join(tmp, "ryan-pyles-media-kit.pdf"));
for (const n of ["headshot", "black-and-white", "casual"])
  cpSync(`public/images/portraits/ryan-pyles-${n}.jpg`, path.join(tmp, `ryan-pyles-${n}.jpg`));
cpSync("public/brand/rp-monogram.webp", path.join(tmp, "rp-monogram.webp"));
mkdirSync(path.join(tmp, "covers"));
for (const b of press.books) cpSync(`public/images/books/${b.cover}`, path.join(tmp, "covers", `${b.slug}.jpg`));
const zip = path.resolve("public/press/ryan-pyles-media-kit.zip");
rmSync(zip, { force: true });
execFileSync("zip", ["-qrX", zip, "."], { cwd: tmp });
rmSync(tmp, { recursive: true });
