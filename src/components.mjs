import { icon } from './icons.mjs';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { esc } from './layout.mjs';

const TONES = {
  gold: ['#F6D66B', '#E3B505', '#B88A00', '#7A5C00'],
  red: ['#F3A097', '#D7352B', '#A8221A', '#6E140F'],
  indigo: ['#8F86D6', '#4B3BA6', '#291866', '#170C3D'],
  green: ['#B9D98A', '#6FA23E', '#3F7322', '#21431A'],
};

let uid = 0;

/** Layered rice-field landscape, used in heroes and photo placeholders. */
export function fields({ tone = 'indigo', sun = true, stalks = false, cls = '', seed = 0 } = {}) {
  const t = TONES[tone] || TONES.indigo;
  const sx = [420, 170, 300, 470, 230][seed % 5];
  const sy = [170, 150, 120, 190, 140][seed % 5];
  const id = `g${++uid}`;
  const stalk = (x, y, s) =>
    `<g transform="translate(${x} ${y}) scale(${s})" stroke="#F6D66B" stroke-width="2" fill="none" stroke-linecap="round" opacity=".85"><path d="M0 0 C2 -20 6 -38 14 -52"/><path d="M14 -52 c-8 0 -12 6 -12 12"/><path d="M10 -40 c8 -2 12 2 14 8"/><path d="M6 -28 c-8 0 -12 4 -13 10"/><path d="M14 -52 c6 -4 12 -2 14 4"/></g>`;
  return `<svg class="fields ${cls}" viewBox="0 0 600 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t[3]}"/><stop offset=".65" stop-color="${t[2]}"/><stop offset="1" stop-color="${t[1]}"/></linearGradient>
    <radialGradient id="${id}g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE48A" stop-opacity=".9"/><stop offset="1" stop-color="#FFE48A" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="600" height="450" fill="url(#${id}s)"/>
  ${sun ? `<circle cx="${sx}" cy="${sy}" r="150" fill="url(#${id}g)"/><circle cx="${sx}" cy="${sy}" r="62" fill="#F2C230"/>` : ''}
  <path d="M0 250 C120 205 220 230 320 215 S520 180 600 200 V450 H0Z" fill="${t[2]}" opacity=".9"/>
  <path d="M0 285 C140 250 260 285 380 262 S540 240 600 252 V450 H0Z" fill="#3F7322"/>
  <path d="M0 318 C160 292 300 322 420 300 S560 290 600 296 V450 H0Z" fill="#6FA23E"/>
  <path d="M0 356 C150 330 300 360 450 338 S570 332 600 336 V450 H0Z" fill="#B88A00"/>
  <path d="M0 392 C170 372 320 396 470 380 S580 376 600 378 V450 H0Z" fill="#E3B505"/>
  <g stroke="#7A5C00" stroke-width="1.4" opacity=".35" fill="none">
    <path d="M0 410 C170 392 320 414 470 400 S580 396 600 398"/><path d="M0 428 C170 412 320 432 470 420 S580 416 600 418"/>
  </g>
  ${stalks ? stalk(60, 452, 1.4) + stalk(96, 456, 1.1) + stalk(520, 454, 1.3) + stalk(552, 456, 1) + stalk(130, 458, .8) : ''}
</svg>`;
}

/** Topographic contour lines: a nod to land mapping. */
function contours(seed = 0, stroke = 'rgba(255,255,255,.14)') {
  const cx = [460, 160, 330, 520, 240][seed % 5];
  const cy = [120, 300, 200, 330, 90][seed % 5];
  const rot = [-18, 12, -6, 24, -30][seed % 5];
  let rings = '';
  for (let k = 1; k <= 14; k++) {
    const rx = k * 38 + (k % 3) * 6;
    const ry = k * 24 + (k % 2) * 8;
    rings += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rot + k * 2} ${cx} ${cy})"/>`;
  }
  return `<g fill="none" stroke="${stroke}" stroke-width="1.3">${rings}</g>`;
}

const COVER = {
  gold: { a: '#F7DD7A', b: '#E3B505', line: 'rgba(122,92,0,.22)', chip: '#291866', ink: '#F2C230' },
  red: { a: '#E4554B', b: '#A8221A', line: 'rgba(255,255,255,.16)', chip: '#fff', ink: '#B8261E' },
  indigo: { a: '#4B3BA6', b: '#1E1252', line: 'rgba(255,255,255,.13)', chip: '#F2C230', ink: '#1E1252' },
  green: { a: '#7DB04A', b: '#2F5A19', line: 'rgba(255,255,255,.16)', chip: '#fff', ink: '#2F5A19' },
};

/** Designed cover art used until RRF's own photos are added. */
export function cover({ tone = 'indigo', icon: ic = 'land', seed = 0, ratio = '4/3', cls = '', label = '' }) {
  const c = COVER[tone] || COVER.indigo;
  const id = `cv${++uid}`;
  return `<figure class="photo cover ${cls}" style="aspect-ratio:${ratio}" aria-hidden="true">
  <svg viewBox="0 0 600 450" preserveAspectRatio="xMidYMid slice" focusable="false"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.a}"/><stop offset="1" stop-color="${c.b}"/></linearGradient></defs>
  <rect width="600" height="450" fill="url(#${id})"/>${contours(seed, c.line)}</svg>
  <span class="cover-badge" style="--chip:${c.chip};--ink:${c.ink}">${icon(ic)}</span>
  ${label ? `<span class="cover-label">${esc(label)}</span>` : ''}
</figure>`;
}

/** Photo slot: real image when src is set, designed cover art otherwise. */
export function photo({ src = '', alt = '', caption = '', tone = 'indigo', base = '', ratio = '4/3', cls = '', seed, icon: ic = 'land', label = '' }) {
  if (src) {
    return `<figure class="photo ${cls}" style="aspect-ratio:${ratio}"><img src="${base}${src}" alt="${esc(alt || caption)}" loading="lazy" decoding="async">${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}</figure>`;
  }
  return cover({ tone, icon: ic, seed: seed ?? caption.length, ratio, cls, label });
}

let PH = {};
export const setPhotos = (p) => { PH = p || {}; };
// Photos fill tall frames (object-fit: cover), so ask for the large file on big screens and sharp phones.
export const COVER_SIZES = '(max-width: 1080px) 160vw, 100vw';
const VER = new Map();
const ver = (file) => {
  if (!VER.has(file)) {
    let v = '';
    try { v = createHash('md5').update(readFileSync(new URL(`../${file}`, import.meta.url))).digest('hex').slice(0, 8); } catch {}
    VER.set(file, v ? `?v=${v}` : '');
  }
  return VER.get(file);
};
export const getPhoto = (id) => PH[id];

/** Responsive <img> from the photo registry (content/photos.json). */
export function pic(id, { base = '', ratio = '', cls = '', caption = true, sizes = '(max-width: 720px) 100vw, 50vw', eager = false, pos = '' } = {}) {
  const p = PH[id];
  if (!p) return '';
  const dir = `${base}assets/img/photos/`;
  const lg = `${dir}${p.file}-1600.jpg${ver(`assets/img/photos/${p.file}-1600.jpg`)}`;
  const sm = p.small ? `${dir}${p.file}-800.jpg${ver(`assets/img/photos/${p.file}-800.jpg`)}` : '';
  const srcset = sm ? ` srcset="${sm} 800w, ${lg} ${p.w}w" sizes="${sizes}"` : '';
  return `<figure class="photo is-photo ${cls}"${ratio ? ` style="aspect-ratio:${ratio}"` : ''}><img src="${sm || lg}"${srcset} alt="${esc(p.alt)}" width="${p.w}" height="${p.h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" style="object-position:${pos || p.pos}">${caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ''}</figure>`;
}

export const CATEGORY_ICON = { 'Corporate accountability': 'scale', 'Land governance': 'land', Policy: 'megaphone', 'Community participation': 'people' };

// Photos used in rotating page banners (largest, clearest first).
// Low-resolution photos (map-launch-2018, scales-training-salayea-lofa, rrf-board-staff-2025) are kept out
// of the big banners until full-size originals are available.
const HERO_POOL = ['national-land-rights-conference-2024', 'youth-land-rights-conference-2026', 'community-members-field', 'icm-mediation-monrovia-2025', 'land-for-life-toolkit-launch-2025'];

export function pageHero({ eyebrow, title, lead, tone = 'indigo', crumbs = [], base = '', photo: ph = '' }) {
  const hp = ph && PH[ph];
  const bc = crumbs.length
    ? `<nav class="crumbs" aria-label="Breadcrumb"><a href="${base}index.html">Home</a>${crumbs.map(([l, h]) => h ? `<span>/</span><a href="${base}${h}">${l}</a>` : `<span>/</span><span aria-current="page">${l}</span>`).join('')}</nav>`
    : '';
  if (hp) {
    const ids = [ph, ...HERO_POOL.filter((id) => id !== ph && PH[id])].slice(0, 4);
    const slides = ids.map((id, i) => `<div class="ph-slide${i === 0 ? ' is-on' : ''}" data-caption="${esc(PH[id].caption)}">${pic(id, { base, caption: false, eager: i === 0, sizes: COVER_SIZES })}</div>`).join('');
    const dots = ids.map((id, i) => `<button type="button" class="ph-dot${i === 0 ? ' is-on' : ''}" aria-label="Show photo ${i + 1} of ${ids.length}"${i === 0 ? ' aria-current="true"' : ''}></button>`).join('');
    return `<section class="page-hero page-hero-split">
  <div class="ph-bg" aria-hidden="true"></div>
  <div class="wrap ph-grid">
    <div class="ph-copy">
      ${bc}
      ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
      <h1>${title}</h1>
      ${lead ? `<p class="lead">${lead}</p>` : ''}
    </div>
    <div class="ph-media" data-ph-slides>
      <div class="ph-frame">${slides}</div>
      <div class="ph-meta">
        <p class="ph-caption" aria-live="polite"><strong>Photo:</strong> <span>${esc(hp.caption)}</span></p>
        <div class="ph-dots">${dots}</div>
      </div>
    </div>
  </div>
</section>`;
  }
  return `<section class="page-hero page-hero-${tone}">
  <div class="page-hero-art">${hp ? pic(ph, { base, caption: false, eager: true, sizes: '100vw' }) : fields({ tone, stalks: false })}</div>
  ${hp ? `<p class="hero-credit">${esc(hp.caption)}</p>` : ''}
  <div class="wrap page-hero-inner">
    ${bc}
    ${eyebrow ? `<p class="eyebrow eyebrow-gold">${eyebrow}</p>` : ''}
    <h1>${title}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
  </div>
</section>`;
}

export function sectionHead({ eyebrow, title, lead, align = 'left', cls = '' }) {
  return `<div class="section-head ${align === 'center' ? 'center' : ''} ${cls}" data-reveal>
  ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
  <h2>${title}</h2>
  ${lead ? `<p class="lead">${lead}</p>` : ''}
</div>`;
}

export function programmeCard(p, base = '', i = 0) {
  const ph = p.photo && PH[p.photo];
  return `<article class="prog-card${ph ? ' has-photo' : ''}" data-reveal style="--d:${i * 70}ms">
  ${ph ? `<div class="prog-photo">${pic(p.photo, { base, ratio: '16/10', caption: false, sizes: '(max-width: 720px) 100vw, 33vw' })}</div>` : ''}
  <div class="prog-icon">${icon(p.icon)}</div>
  <h3><a href="${base}programmes.html#${p.slug}" class="stretched">${esc(p.title)}</a></h3>
  <p>${esc(p.summary)}</p>
  <span class="link-arrow">Learn more ${icon('arrow')}</span>
</article>`;
}

export function storyCard(s, base = '', i = 0) {
  const tones = ['gold', 'indigo', 'green', 'red'];
  return `<article class="story-card" data-reveal style="--d:${i * 70}ms">
  ${s.photo && PH[s.photo] ? pic(s.photo, { base, ratio: '16/10', caption: false, sizes: '(max-width: 720px) 100vw, 33vw' }) : photo({ caption: s.category, tone: tones[i % 4], base, ratio: '16/10', icon: CATEGORY_ICON[s.category] || 'land', seed: i })}
  <div class="story-body">
    <p class="tag">${esc(s.category)}${s.date ? ` · <time datetime="${s.date}">${fmtDate(s.date)}</time>` : ''}</p>
    <h3><a class="stretched" href="${base}news/${s.slug}.html">${esc(s.title)}</a></h3>
    <p>${esc(s.excerpt)}</p>
    <span class="link-arrow">Read story ${icon('arrow')}</span>
  </div>
</article>`;
}

// Partner mark: the real logo where we hold one, otherwise a clean wordmark.
export function partnerMark(p, base = '', { label = false } = {}) {
  if (!p.logo) return `<span class="p-word">${esc(p.short)}</span>`;
  const img = `<img class="p-logo p-logo-${p.logoShape || 'wide'}" src="${base}${p.logo}" alt="${esc(p.name)} logo" loading="lazy" decoding="async">`;
  return p.logoShape === 'flag' || label ? `<span class="p-lockup">${img}<span class="p-word">${esc(p.logoShape === 'flag' ? p.name : p.short)}</span></span>` : img;
}

export function partnerWall(partners, { compact = false, base = '', cls = '' } = {}) {
  return `<ul class="partner-wall${compact ? ' compact' : ''}${cls ? ' ' + cls : ''}">${partners
    .map((p, i) => `<li data-reveal style="--d:${i * 40}ms"><span class="p-mark">${partnerMark(p, base)}</span>${p.name === p.short || p.logoShape === 'flag' ? '' : `<span class="p-name">${esc(p.name)}</span>`}<span class="p-type">${esc(p.type)}</span></li>`)
    .join('')}</ul>`;
}

export function ctaBand({ title, text, base = '' }) {
  return `<section class="cta-band">
  <div class="wrap cta-band-inner" data-reveal>
    <div>
      <h2>${title}</h2>
      <p>${text}</p>
    </div>
    <div class="cta-actions">
      <a class="btn btn-gold btn-lg" href="${base}donate.html">${icon('heart')} Donate now</a>
      <a class="btn btn-ghost btn-lg" href="${base}get-involved.html">Get involved</a>
    </div>
  </div>
</section>`;
}

export function fmtDate(d) {
  if (!d) return '';
  const dt = new Date(d + 'T00:00:00');
  return dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
