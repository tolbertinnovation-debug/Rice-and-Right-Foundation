// Generates assets/img/og-image.png (1200x630) for social sharing. Run: node scripts/og-image.mjs
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const logo = readFileSync('assets/img/rrf-logo.jpg').toString('base64');
const photo = readFileSync('assets/img/photos/community-members-field-1600.jpg').toString('base64');
const html = `<!doctype html><html><head><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Inter:wght@500;600&display=swap" rel="stylesheet"><style>
body{margin:0;width:1200px;height:630px;display:grid;grid-template-columns:1.15fr .85fr;background:linear-gradient(160deg,#291866,#140B38);font-family:Inter,sans-serif;color:#fff;overflow:hidden}
.c{padding:64px 0 56px 72px;display:flex;flex-direction:column}
.l{background:#fff;border-radius:14px;padding:10px 14px;width:fit-content}.l img{height:58px;display:block}
h1{font:600 64px/1.05 Fraunces,serif;letter-spacing:-.02em;margin:auto 0 22px}h1 em{color:#F2C230;font-style:italic}
p{margin:0;font-size:22px;color:#CFC9EC}.a{position:relative;background:url(data:image/jpeg;base64,${photo}) 45% 50%/cover}.a::before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#1E1252,transparent 35%)}
</style></head><body><div class="c"><div class="l"><img src="data:image/jpeg;base64,${logo}"></div>
<h1>When communities own their land, they <em>own their future.</em></h1><p>Land, rights &amp; livelihoods in Liberia · since 2007 · rrflib.org</p></div>
<div class="a"></div></body></html>`;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html, { waitUntil: 'networkidle' });
await p.screenshot({ path: 'assets/img/og-image.png' });
await b.close();
console.log('Wrote assets/img/og-image.png');
