import { icon } from '../icons.mjs';
import { esc } from '../layout.mjs';
import { pageHero, sectionHead, storyCard, photo, pic, getPhoto, fmtDate, CATEGORY_ICON } from '../components.mjs';

const filterBar = (cats, label) =>
  `<div class="filters" role="group" aria-label="${label}" data-filters>
    <button type="button" class="chip is-on" data-filter="all" aria-pressed="true">All</button>
    ${cats.map((c) => `<button type="button" class="chip" data-filter="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join('')}
  </div>`;

const fmtMonth = (d) => (d.length === 7 ? new Date(d + '-01T00:00:00').toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) : d);
export default function media({ site, stories, events, gallery, resources }) {
  const cats = [...new Set(stories.map((s) => s.category))];
  const newsBody = `
${pageHero({ eyebrow: 'News & Stories', title: 'From the field', lead: 'Stories of communities claiming their rights, and updates on our work across Liberia.', tone: 'red', crumbs: [['News & Stories']], photo: 'land-for-life-toolkit-launch-2025' })}
<section class="section">
  <div class="wrap">
    ${filterBar(cats, 'Filter stories')}
    <div class="story-grid ${stories.length % 3 ? 'story-grid-2' : ''}" data-filter-list>
      ${stories.map((s, i) => `<div data-cat="${esc(s.category)}">${storyCard(s, '', i)}</div>`).join('')}
    </div>
  </div>
</section>`;

  const articles = stories.map((s, i) => {
    const others = stories.filter((x) => x.slug !== s.slug).slice(0, 3);
    const body = `
<article>
  <header class="article-head">
    <div class="wrap narrow">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="../index.html">Home</a><span>/</span><a href="../news.html">News &amp; Stories</a><span>/</span><span aria-current="page">${esc(s.category)}</span></nav>
      <p class="tag">${esc(s.category)}${s.date ? ` · <time datetime="${s.date}">${fmtDate(s.date)}</time>` : ''}</p>
      <h1>${esc(s.title)}</h1>
      <p class="lead">${esc(s.excerpt)}</p>
      <div class="byline"><span class="by-avatar">RRF</span><span>Rights &amp; Rice Foundation<br><small>Communications team</small></span></div>
    </div>
  </header>
  <div class="wrap article-media">${s.photo && getPhoto(s.photo) ? pic(s.photo, { base: '../', ratio: '21/9', sizes: '(max-width: 1240px) 100vw, 1200px' }) : photo({ base: '../', caption: s.category, tone: ['gold', 'green', 'indigo', 'red'][i % 4], ratio: '21/9', icon: CATEGORY_ICON[s.category] || 'land', seed: i, label: s.category })}</div>
  <div class="wrap narrow prose">
    ${s.body.map((p, j) => (j === 0 ? `<p class="dropcap">${esc(p)}</p>` : `<p>${esc(p)}</p>`)).join('')}
    <div class="share">
      <span>Share this story</span>
      <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${site.url}/news/${s.slug}.html`)}" rel="noopener" aria-label="Share on Facebook">${icon('facebook')}</a>
      <a href="https://wa.me/?text=${encodeURIComponent(`${s.title} ${site.url}/news/${s.slug}.html`)}" rel="noopener" aria-label="Share on WhatsApp">${icon('whatsapp')}</a>
      <a href="mailto:?subject=${encodeURIComponent(s.title)}&body=${encodeURIComponent(`${site.url}/news/${s.slug}.html`)}" aria-label="Share by email">${icon('mail')}</a>
    </div>
  </div>
</article>
<section class="section section-paper">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Keep reading', title: 'More stories' })}
    <div class="story-grid">${others.map((o, k) => storyCard(o, '../', k)).join('')}</div>
  </div>
</section>`;
    return { path: `news/${s.slug}.html`, title: s.title, description: s.excerpt, body, ogType: 'article' };
  });

  const today = new Date().toISOString().slice(0, 10);
  const upcoming = events.items.filter((e) => e.date && e.date >= today).sort((x, y) => x.date.localeCompare(y.date));
  const convene = events.items.filter((e) => !e.date);
  const eventsBody = `
${pageHero({ eyebrow: 'Events', title: 'Forums, dialogues & meetings', lead: 'Where communities, government, civil society and partners come together.', tone: 'indigo', crumbs: [['Media', 'news.html'], ['Events']], photo: 'youth-land-rights-conference-2026' })}
${(events.recent || []).length ? `<section class="section" id="recent">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Recent events', title: 'Where we have brought people together' })}
    <ul class="recent">
      ${events.recent.map((e, i) => `<li class="rc${i === 0 ? ' rc-lead' : ''}" data-reveal style="--d:${(i % 3) * 70}ms">${pic(e.photo, { ratio: i === 0 ? '16/9' : '16/10', caption: false, sizes: i === 0 ? '(max-width: 720px) 100vw, 60vw' : '(max-width: 720px) 100vw, 33vw' })}<div class="rc-body"><p class="tag">${esc([e.date ? fmtMonth(e.date) : '', e.place].filter(Boolean).join(' · '))}</p><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p></div></li>`).join('')}
    </ul>
  </div>
</section>` : ''}
<section class="section section-tight">
  <div class="wrap narrow">
    ${sectionHead({ eyebrow: 'Calendar', title: 'Upcoming events' })}
    ${upcoming.length ? `<ul class="events">
      ${upcoming.map((e, i) => {
        const d = new Date(e.date + 'T00:00:00');
        return `<li class="event" data-reveal style="--d:${i * 80}ms">
          <div class="ev-date"><span class="ev-d">${d.getDate()}</span><span class="ev-m">${d.toLocaleString('en-GB', { month: 'short' })} ${d.getFullYear()}</span></div>
          <div class="ev-body"><h3>${esc(e.title)}</h3><p class="ev-place">${icon('pin')} ${esc(e.place)}</p><p>${esc(e.text)}</p></div>
          <a class="btn btn-outline btn-sm" href="contact.html?subject=${encodeURIComponent('Event: ' + e.title)}">Enquire</a>
        </li>`;
      }).join('')}
    </ul>` : `<div class="empty-inline" data-reveal><span class="es-icon">${icon('calendar')}</span><div><h3>New dates will be announced soon</h3><p>Subscribe to our newsletter below or message us to hear about upcoming forums and dialogues first.</p></div>${site.facebook ? `<a class="btn btn-primary" href="${site.facebook}" rel="noopener">${icon('facebook')} Follow on Facebook</a>` : `<a class="btn btn-primary" href="https://wa.me/${site.whatsapp}" rel="noopener">${icon('whatsapp')} Message us on WhatsApp</a>`}</div>`}
  </div>
</section>
${convene.length ? `<section class="section section-paper">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'What we convene', title: 'Spaces where communities are heard', lead: 'RRF regularly brings people together at community, county and national level.' })}
    <ul class="convene">${convene.map((e, i) => `<li data-reveal style="--d:${i * 80}ms"><span class="cv-icon">${icon(['people', 'building', 'women'][i % 3])}</span><h3>${esc(e.title)}</h3><p class="ev-place">${icon('pin')} ${esc(e.place)}</p><p>${esc(e.text)}</p></li>`).join('')}</ul>
  </div>
</section>` : ''}`;

  const photos = gallery.items.map((id) => getPhoto(id)).filter(Boolean);
  const galleryBody = `
${pageHero({ eyebrow: 'Gallery', title: 'Our work in pictures', lead: 'Moments from communities, forums and the field.', tone: 'gold', crumbs: [['Media', 'news.html'], ['Gallery']], photo: 'national-land-rights-conference-2024' })}
<section class="section">
  <div class="wrap">
    ${photos.length ? `<ul class="gallery" data-gallery>
      ${photos.map((g, i) => `<li data-reveal style="--d:${(i % 3) * 60}ms"><button type="button" class="g-item" data-caption="${esc(g.caption)}" data-full="assets/img/photos/${g.file}-1600.jpg" aria-label="View larger: ${esc(g.caption)}">${pic(g.file, { sizes: '(max-width: 720px) 100vw, 33vw' })}</button></li>`).join('')}
    </ul>` : `<div class="empty-state" data-reveal><span class="es-icon">${icon('image')}</span><h3>Photos from the field are on their way</h3><p>New photographs from our field work will appear here.</p>${site.facebook ? `<a class="btn btn-primary" href="${site.facebook}" rel="noopener">${icon('facebook')} Visit our Facebook page</a>` : ''}</div>`}
  </div>
</section>
<dialog class="lightbox" data-lightbox aria-label="Image viewer">
  <button type="button" class="lb-close" data-lb-close aria-label="Close">${icon('close')}</button>
  <div class="lb-stage" data-lb-stage></div>
  <p class="lb-cap" data-lb-cap></p>
</dialog>`;

  const types = [...new Set(resources.items.map((r) => r.type))];
  const resourcesBody = `
${pageHero({ eyebrow: 'Resources', title: 'Reports & publications', lead: 'Annual reports, policy briefs, case studies and organisational documents.', tone: 'green', crumbs: [['Media', 'news.html'], ['Resources']], photo: 'icm-mediation-monrovia-2025' })}
<section class="section">
  <div class="wrap">
    <div class="res-tools">
      ${filterBar(types, 'Filter resources')}
      <label class="search"><span class="sr-only">Search resources</span>${icon('book')}<input type="search" placeholder="Search publications" data-search></label>
    </div>
    <ul class="resources" data-filter-list>
      ${resources.items.map((r, i) => `<li class="res" data-cat="${esc(r.type)}" data-text="${esc((r.title + ' ' + r.text).toLowerCase())}" data-reveal style="--d:${(i % 3) * 60}ms">
        <span class="res-icon">${icon('file')}<b>PDF</b></span>
        <div class="res-body"><p class="tag">${esc(r.type)}${r.year ? ' · ' + r.year : ''}</p><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p></div>
        ${r.file ? `<a class="btn btn-primary btn-sm" href="${r.file}" download>${icon('download')} Download</a>` : `<a class="btn btn-outline btn-sm" href="mailto:${site.email}?subject=${encodeURIComponent('Request: ' + r.title)}">${icon('mail')} Request a copy</a>`}
      </li>`).join('')}
    </ul>
    <p class="empty" data-empty hidden>No publications match your search.</p>
    <div class="note" data-reveal>${icon('mail')}<p>Need a document that isn't listed? Email <a href="mailto:${site.email}">${site.email}</a> and we'll get back to you.</p></div>
  </div>
</section>`;

  return [
    { path: 'news.html', title: 'News & Stories', description: 'Stories and updates from Rights & Rice Foundation\'s work with communities across Liberia.', body: newsBody },
    ...articles,
    { path: 'events.html', title: 'Events', description: 'Upcoming forums, dialogues and meetings from Rights & Rice Foundation.', body: eventsBody },
    { path: 'gallery.html', title: 'Gallery', description: 'Photos of Rights & Rice Foundation\'s work with communities in Liberia.', body: galleryBody },
    { path: 'resources.html', title: 'Resources', description: 'Download reports, policy briefs and case studies from Rights & Rice Foundation.', body: resourcesBody },
  ];
}
