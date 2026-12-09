import { icon } from '../icons.mjs';
import { esc } from '../layout.mjs';
import { sectionHead, programmeCard, storyCard, ctaBand, pic, partnerMark } from '../components.mjs';

export default function home({ site, programmes, impact, stories, partners, events }) {
  const sponsors = partners.filter((p) => p.type === 'Sponsor');
  const govPartners = partners.filter((p) => p.type === 'Partner');
  const main = programmes.filter((p) => p.kind === 'programme');
  const cross = programmes.filter((p) => p.kind === 'cross');
  const featured = stories[0];

  const SLIDES = [
    { label: 'Our mission', title: 'When communities own their land, they <em>own their future.</em>', lead: `${esc(site.name)} works with Liberia's rural communities, women and youth to secure their rights to land and natural resources, and to turn those rights into food, income and dignity.`, cta: 'Support our work', icon: 'heart', href: 'donate.html', cta2: 'Explore our programmes', href2: 'programmes.html', photo: 'community-members-field' },
    { label: 'Land governance', title: 'Customary land, <em>secured by law.</em>', lead: 'We accompany communities in Lofa, Nimba and Bong from customary claim to legal title, so they can protect and plan the land they have lived on for generations.', cta: 'Land governance', href: 'programmes.html#land-governance', cta2: 'Read the story', href2: 'news/land-titles-lofa-nimba-bong.html', photo: 'scales-training-salayea-lofa' },
    { label: 'Accountability', title: 'Communities <em>holding investors to account.</em>', lead: 'RRF supported five communities affected by the New Liberty Gold Mine to seek redress through the Independent Complaint Mechanism.', cta: 'Read the story', href: 'news/new-liberty-gold-mine-icm.html', cta2: 'Natural resources', href2: 'programmes.html#natural-resources', photo: 'icm-mediation-monrovia-2025' },
    { label: 'Policy', title: 'Community evidence <em>in national law.</em>', lead: 'From the Land Rights Law to Liberia’s climate commitments, RRF brings the voices of rural communities to where national decisions are made.', cta: 'See our impact', href: 'impact.html', cta2: 'Our events', href2: 'events.html', photo: 'national-land-rights-conference-2024' },
    { label: 'Women and youth', title: 'Women and youth <em>at the table.</em>', lead: 'We put women’s land rights and young people’s voices at the centre of land governance, from village dialogues to national youth conferences.', cta: 'Get involved', href: 'get-involved.html', cta2: 'Gender & women', href2: 'programmes.html#women-empowerment', photo: 'youth-land-rights-conference-2026' },
  ];

  const SDGS = [
    [1, 'No Poverty', '#E5243B', 'Secure land is the basis of household income.'],
    [2, 'Zero Hunger', '#DDA63A', 'Farming families feed themselves on land they control.'],
    [5, 'Gender Equality', '#FF3A21', 'Women’s land rights and protection from SGBV.'],
    [10, 'Reduced Inequalities', '#DD1367', 'A fair share for marginalised groups and people with disabilities.'],
    [13, 'Climate Action', '#3F7E44', 'Community land rights in Liberia’s NDC 3.0.'],
    [15, 'Life on Land', '#56C02B', 'Communities managing forests and land sustainably.'],
    [16, 'Peace, Justice & Strong Institutions', '#00689D', 'Accountability, redress and better land laws.'],
  ];

  const body = `
<section class="hero hero-light">
  <div class="hero-bg" aria-hidden="true"></div>
  <div class="wrap hero-grid">
    <div class="hero-copy" data-slider aria-roledescription="carousel" aria-label="Our work">
      <p class="eyebrow hero-eyebrow"><span class="dot"></span> Liberian NGO · Since ${site.founded}</p>
      <div class="slides">
        ${SLIDES.map((sl, i) => `<div class="slide${i === 0 ? ' is-on' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${SLIDES.length}"${i ? ' aria-hidden="true"' : ''}>
          ${i === 0 ? `<h1>${sl.title}</h1>` : `<p class="h1">${sl.title}</p>`}
          <p class="lead">${sl.lead}</p>
          <div class="hero-actions">
            <a class="btn btn-gold btn-lg" href="${sl.href}"${i ? ' tabindex="-1"' : ''}>${sl.icon ? icon(sl.icon) + ' ' : ''}${sl.cta}</a>
            ${sl.href2 ? `<a class="btn btn-ghost btn-lg" href="${sl.href2}"${i ? ' tabindex="-1"' : ''}>${sl.cta2} ${icon('arrow')}</a>` : ''}
          </div>
        </div>`).join('')}
      </div>
      <div class="slider-nav">
        <div class="sl-dots">${SLIDES.map((sl, i) => `<button type="button" class="sl-dot${i === 0 ? ' is-on' : ''}" aria-label="Show slide ${i + 1}: ${sl.label}"${i === 0 ? ' aria-current="true"' : ''}><span></span></button>`).join('')}</div>
        <button type="button" class="sl-pause" aria-label="Pause slideshow" data-paused-label="Play slideshow"><span class="i-pause"></span></button>
      </div>
    </div>
    <div class="hero-art">
      <div class="hero-frame">${SLIDES.map((sl, i) => `<div class="hf-slide${i === 0 ? ' is-on' : ''}">${pic(sl.photo, { caption: false, eager: i === 0, sizes: '(max-width: 1080px) 90vw, 40vw' })}</div>`).join('')}</div>
      <div class="float-card fc-1">
        <span class="fc-icon">${icon('shield')}</span>
        <div><strong>Land Rights Law</strong><span>Customary ownership recognised</span></div>
      </div>
    </div>
  </div>
  <button type="button" class="sl-btn sl-edge sl-prev" aria-label="Previous slide">${icon('arrow')}</button>
  <button type="button" class="sl-btn sl-edge sl-next" aria-label="Next slide">${icon('arrow')}</button>
</section>

<section class="prog-strip" aria-label="Our programmes">
  <div class="wrap">
    <ul class="ps-list">
      ${programmes.map((p, i) => `<li data-reveal style="--d:${i * 60}ms"><a href="programmes.html#${p.slug}"><span class="ps-icon ps-${['gold', 'red', 'indigo'][i % 3]}">${icon(p.icon)}</span><strong>${esc(p.title)}</strong><span>${esc(p.menu)}</span></a></li>`).join('')}
    </ul>
  </div>
</section>

<section class="trust" aria-label="Sponsors and partners">
  <div class="wrap trust-inner">
    <p>Our sponsors</p>
    <div class="marquee" data-marquee>
      <ul>${sponsors.map((p) => `<li>${partnerMark(p)}</li>`).join('')}</ul>
      <ul aria-hidden="true">${sponsors.map((p) => `<li>${partnerMark(p)}</li>`).join('')}</ul>
    </div>
  </div>
  <div class="wrap trust-inner trust-partners">
    <p>Our partners</p>
    <ul class="trust-gov">${govPartners.map((p) => `<li><a href="partners.html#partners" title="${p.name}">${partnerMark(p)}</a></li>`).join('')}</ul>
  </div>
</section>

<section class="section intro">
  <div class="wrap intro-grid">
    <div data-reveal>
      <p class="eyebrow">Who we are</p>
      <h2>Rights and rice belong together.</h2>
      <p class="lead">Since ${site.foundedLabel}, RRF has worked on one simple idea: people can only feed their families and shape their future when their rights to land and resources are secure.</p>
      <p>We work from village to national level, educating communities about their rights, accompanying them to secure legal title to customary land, and making sure their voices are heard in the laws and investments that affect them.</p>
      <a class="link-arrow" href="about.html">Read our story ${icon('arrow')}</a>
    </div>
    <div class="vm-cards">
      <article class="vm-card vm-vision" data-reveal style="--d:80ms">
        <p class="eyebrow">Our vision</p>
        <p class="vm-text">${esc(site.vision)}</p>
      </article>
      <article class="vm-card vm-mission" data-reveal style="--d:160ms">
        <p class="eyebrow">Our mission</p>
        <p class="vm-text">${esc(site.mission)}</p>
      </article>
      <ul class="values-row" data-reveal style="--d:240ms">
        ${site.values.map((v) => `<li><span>${icon('check')}</span>${v.name}</li>`).join('')}
      </ul>
    </div>
  </div>
</section>

<section class="section sdg-section">
  <div class="wrap">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'Global goals', title: 'Our work advances the Sustainable Development Goals', lead: 'Secure land and resource rights sit at the heart of seven of the United Nations Global Goals.' })}
    </div>
    <ul class="sdgs">
      ${SDGS.map(([n, name, color, text], i) => `<li class="sdg" style="--sdg:${color};--d:${i * 60}ms" data-reveal><span class="sdg-num">${n}</span><strong>${name}</strong><span class="sdg-text">${text}</span></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section-paper">
  <div class="wrap">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'What we do', title: 'Three programmes. One goal: justice that reaches the village.' })}
      <a class="btn btn-outline" href="programmes.html" data-reveal>All programmes ${icon('arrow')}</a>
    </div>
    <div class="prog-grid">${main.map((p, i) => programmeCard(p, '', i)).join('')}</div>
    <div class="cross" data-reveal>
      <p class="cross-label">Across all our work</p>
      <ul>${cross.map((p) => `<li><a href="programmes.html#${p.slug}">${icon(p.icon)}<span>${esc(p.title)}</span></a></li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="section stats-band has-photo">
  <div class="stats-photo" aria-hidden="true">${pic('national-land-rights-conference-2024', { caption: false, sizes: '100vw' })}</div>
  <div class="wrap">
    <p class="motto" data-reveal><span>Respect</span><span>Equity</span><span>Justice</span></p>
    ${sectionHead({ eyebrow: 'Our impact', title: 'Change you can measure, in law and on the land.', align: 'center', cls: 'on-dark' })}
    <ul class="stats">
      ${impact.stats.map((s, i) => `<li data-reveal style="--d:${i * 90}ms"><span class="stat-num" ${s.plain ? '' : `data-count="${s.value}"`}>${s.value}${s.suffix}</span><span class="stat-label">${esc(s.label)}</span></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'Policy influence', title: 'Laws and policies we helped shape', lead: 'RRF brings community evidence to the table where national decisions are made.' })}
      <a class="btn btn-outline" href="impact.html" data-reveal>See our impact ${icon('arrow')}</a>
    </div>
    <ol class="policy-grid">
      ${impact.policies.map((p, i) => `<li data-reveal style="--d:${(i % 3) * 80}ms"><span class="policy-n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section section-paper">
  <div class="wrap feature" data-reveal>
    <div class="feature-media">${pic(featured.photo, { ratio: '5/4' })}</div>
    <div class="feature-copy">
      <p class="eyebrow eyebrow-red">Featured story · ${esc(featured.category)}</p>
      <h2>${esc(featured.title)}</h2>
      <p class="lead">${esc(featured.excerpt)}</p>
      <blockquote class="pull">${icon('quote')}<p>Even small rural communities can hold large investors to account when they are organised and informed.</p></blockquote>
      <a class="btn btn-primary" href="news/${featured.slug}.html">Read the full story ${icon('arrow')}</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Find your way', title: 'How would you like to engage with RRF?', align: 'center' })}
    <ul class="paths">
      ${[
        ['heart', 'I want to give', 'Fund land rights work with Mobile Money, card or bank.', 'donate.html', 'Donate'],
        ['handshake', 'I represent a partner', 'Development partners, INGOs, government and investors.', 'partners.html', 'Partner with us'],
        ['people', 'I am a community member', 'Learn your rights or ask us for support.', 'contact.html', 'Talk to us'],
        ['hands', 'I want to volunteer', 'Lend your skills in law, mapping, agriculture or media.', 'get-involved.html#volunteer', 'Volunteer'],
        ['book', 'I am researching', 'Reports, policy briefs and case studies.', 'resources.html', 'Resources'],
      ].map(([ic, t, d, h, c], i) => `<li data-reveal style="--d:${i * 60}ms"><a href="${h}"><span class="path-icon">${icon(ic)}</span><strong>${t}</strong><span class="path-desc">${d}</span><span class="link-arrow">${c} ${icon('arrow')}</span></a></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section-paper">
  <div class="wrap">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'News & stories', title: 'From the field' })}
      <a class="btn btn-outline" href="news.html" data-reveal>All stories ${icon('arrow')}</a>
    </div>
    <div class="story-grid">${stories.slice(1, 4).map((s, i) => storyCard(s, '', i)).join('')}</div>
  </div>
</section>

<section class="section moments">
  <div class="wrap">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'In the field', title: 'Moments from our work', lead: 'From village workshops to national conferences, RRF brings communities, government and partners together.' })}
      <a class="btn btn-outline" href="gallery.html" data-reveal>View gallery ${icon('arrow')}</a>
    </div>
    <ul class="mosaic">
      ${['youth-land-rights-conference-2026', 'scales-training-salayea-lofa', 'national-land-rights-conference-2024', 'icm-mediation-monrovia-2025', 'land-for-life-toolkit-launch-2025'].map((id) => events.recent.find((e) => e.photo === id)).filter(Boolean).map((e, i) => `<li class="m-${i + 1}" data-reveal style="--d:${i * 70}ms"><a href="events.html#recent">${pic(e.photo, { caption: false, sizes: i === 0 ? '(max-width: 720px) 100vw, 50vw' : '(max-width: 720px) 50vw, 25vw' })}<span class="m-cap"><b>${esc(e.title)}</b><small>${esc([e.place, e.date ? e.date.slice(0, 4) : ''].filter(Boolean).join(' · '))}</small></span></a></li>`).join('')}
    </ul>
  </div>
</section>

${ctaBand({ title: 'Stand with communities defending their land.', text: 'Your support helps a family secure the land that feeds them, and helps a community face investors as owners, not bystanders.' })}
`;
  return [{ path: 'index.html', title: 'Home', description: site.tagline + ' Land governance, natural resources, agriculture and food security, women\'s empowerment and human rights.', body }];
}
