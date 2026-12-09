// Static site build: node build.mjs  → dist/
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { layout } from './src/layout.mjs';
import { setPhotos } from './src/components.mjs';
import home from './src/pages/home.mjs';
import about from './src/pages/about.mjs';
import work from './src/pages/work.mjs';
import media from './src/pages/media.mjs';
import action from './src/pages/action.mjs';
import { buildAssistant } from './src/assistant.mjs';

const read = (f) => JSON.parse(readFileSync(join('content', f), 'utf8'));
const ctx = {
  site: read('site.json'),
  programmes: read('programmes.json'),
  impact: read('impact.json'),
  stories: read('stories.json'),
  partners: read('partners.json'),
  team: read('team.json'),
  events: read('events.json'),
  resources: read('resources.json'),
  faq: read('faq.json'),
  gallery: read('gallery.json'),
  photos: read('photos.json').photos,
};
setPhotos(ctx.photos);

ctx.impact.stats = ctx.impact.stats.map((s) => (s.value === 'years' ? { ...s, value: new Date().getFullYear() - ctx.site.founded } : s));
ctx.hasGallery = ctx.gallery.items.some((id) => ctx.photos[id]);

const OUT = 'dist';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync('assets', join(OUT, 'assets'), { recursive: true });

const pages = [home, about, work, media, action].flatMap((fn) => fn(ctx));
for (const p of pages) {
  const file = join(OUT, p.path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, layout({ site: ctx.site, hasGallery: ctx.hasGallery, programmes: ctx.programmes, ...p }));
}

mkdirSync(join(OUT, 'assets/data'), { recursive: true });
writeFileSync(join(OUT, 'assets/data/assistant.json'), JSON.stringify(buildAssistant(ctx)));

const plain = (h) => h.replace(/<nav class="crumbs"[\s\S]*?<\/nav>/g, ' ').replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&#39;|&rsquo;|&lsquo;/g, "'").replace(/&quot;|&ldquo;|&rdquo;/g, '"').replace(/&[a-z#0-9]+;/g, ' ')
  .replace(/\s+/g, ' ').trim();
const searchIndex = pages.filter((p) => p.path !== '404.html').map((p) => ({
  t: p.title.replace(/\s*[|–-]\s*Rights & Rice Foundation$/, ''),
  u: p.path,
  d: p.description || '',
  x: plain(p.body).slice(0, 6000),
}));
writeFileSync(join(OUT, 'assets/data/search.json'), JSON.stringify(searchIndex));

const urls = pages.filter((p) => p.path !== '404.html').map((p) => `  <url><loc>${ctx.site.url}/${p.path === 'index.html' ? '' : p.path}</loc></url>`);
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${ctx.site.url}/sitemap.xml\n`);
writeFileSync(join(OUT, '.htaccess'), 'ErrorDocument 404 /404.html\nOptions -Indexes\n');
if (existsSync('CNAME')) cpSync('CNAME', join(OUT, 'CNAME'));
console.log(`Built ${pages.length} pages → ${OUT}/`);
