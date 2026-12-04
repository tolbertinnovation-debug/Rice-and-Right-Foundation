import { icon } from '../icons.mjs';
import { esc } from '../layout.mjs';
import { pageHero, sectionHead, storyCard, photo, fmtDate } from '../components.mjs';

const filterBar = (cats, label) =>
  `<div class="filters" role="group" aria-label="${label}" data-filters>
    <button type="button" class="chip is-on" data-filter="all" aria-pressed="true">All</button>
    ${cats.map((c) => `<button type="button" class="chip" data-filter="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join('')}
  </div>`;

export default function media({ site, stories, events, gallery, resources }) {
  const cats = [...new Set(stories.map((s) => s.category))];
  const newsBody = `
${pageHero({ eyebrow: 'News & Stories', title: 'From the field', lead: 'Stories of communities claiming their rights, and updates on our work across Liberia.', tone: 'red', crumbs: [['News & Stories']] })}
<section class="section">
  <div class="wrap">
    ${filterBar(cats, 'Filter stories')}
    <div class="story-grid" data-filter-list>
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
  <div class="wrap article-media">${photo({ caption: s.category, tone: ['gold', 'green', 'indigo', 'red'][i % 4], ratio: '21/9' })}</div>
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

  const ev = events.items;
  const eventsBody = `
${pageHero({ eyebrow: 'Events', title: 'Forums, dialogues & meetings', lead: 'Where communities, government, civil society and partners come together.', tone: 'indigo', crumbs: [['Media', 'news.html'], ['Events']] })}
<section class="section">
  <div class="wrap narrow">
    <ul class="events">
      ${ev.map((e, i) => {
        const d = e.date ? new Date(e.date + 'T00:00:00') : null;
        return `<li class="event" data-reveal style="--d:${i * 80}ms">
          <div class="ev-date">${d ? `<span class="ev-d">${d.getDate()}</span><span class="ev-m">${d.toLocaleString('en-GB', { month: 'short' })} ${d.getFullYear()}</span>` : `<span class="ev-d">${icon('calendar')}</span><span class="ev-m">Date TBA</span>`}</div>
          <div class="ev-body"><h3>${esc(e.title)}</h3><p class="ev-place">${icon('pin')} ${esc(e.place)}</p><p>${esc(e.text)}</p></div>
          <a class="btn btn-outline btn-sm" href="contact.html?subject=${encodeURIComponent('Event: ' + e.title)}">Enquire</a>
        </li>`;
      }).join('')}
    </ul>
    <div class="note" data-reveal>${icon('calendar')}<p>Want to be notified about upcoming events? Subscribe to our newsletter below or follow us on <a href="${site.facebook}" rel="noopener">Facebook</a>.</p></div>
  </div>
</section>`;

  const galleryBody = `
${pageHero({ eyebrow: 'Gallery', title: 'Our work in pictures', lead: 'Moments from communities, forums and the field.', tone: 'gold', crumbs: [['Media', 'news.html'], ['Gallery']] })}
<section class="section">
  <div class="wrap">
    <ul class="gallery" data-gallery>
      ${gallery.items.map((g, i) => `<li data-reveal style="--d:${(i % 4) * 60}ms"><button type="button" class="g-item" data-caption="${esc(g.caption)}" ${g.src ? `data-src="${g.src}"` : ''} aria-label="View: ${esc(g.caption)}">${photo({ src: g.src, caption: g.caption, tone: g.tone, ratio: i % 3 === 0 ? '4/5' : '4/3' })}</button></li>`).join('')}
    </ul>
  </div>
</section>
<dialog class="lightbox" data-lightbox aria-label="Image viewer">
  <button type="button" class="lb-close" data-lb-close aria-label="Close">${icon('close')}</button>
  <div class="lb-stage" data-lb-stage></div>
  <p class="lb-cap" data-lb-cap></p>
</dialog>`;

  const types = [...new Set(resources.items.map((r) => r.type))];
  const resourcesBody = `
${pageHero({ eyebrow: 'Resources', title: 'Reports & publications', lead: 'Annual reports, policy briefs, case studies and organisational documents.', tone: 'green', crumbs: [['Media', 'news.html'], ['Resources']] })}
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
        ${r.file ? `<a class="btn btn-primary btn-sm" href="${r.file}" download>${icon('download')} Download</a>` : `<span class="soon">Coming soon</span>`}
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
