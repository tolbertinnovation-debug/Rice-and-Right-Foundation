import { icon } from '../icons.mjs';
import { esc } from '../layout.mjs';
import { fields, sectionHead, programmeCard, storyCard, ctaBand, photo } from '../components.mjs';

export default function home({ site, programmes, impact, stories, partners }) {
  const main = programmes.filter((p) => p.kind === 'programme');
  const cross = programmes.filter((p) => p.kind === 'cross');
  const years = new Date().getFullYear() - site.founded;
  const featured = stories[0];

  const body = `
<section class="hero">
  <div class="hero-bg" aria-hidden="true"></div>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow hero-eyebrow"><span class="dot"></span> Liberian NGO · Since ${site.founded}</p>
      <h1>When communities own their land, they <em>own their future.</em></h1>
      <p class="lead">${esc(site.name)} works with Liberia's rural communities, women and youth to secure their rights to land and natural resources, and to turn those rights into food, income and dignity.</p>
      <div class="hero-actions">
        <a class="btn btn-gold btn-lg" href="donate.html">${icon('heart')} Support our work</a>
        <a class="btn btn-ghost btn-lg" href="programmes.html">Explore our programmes ${icon('arrow')}</a>
      </div>
      <dl class="hero-facts">
        <div><dt>${years}+</dt><dd>years standing with communities</dd></div>
        <div><dt>6</dt><dd>national policies &amp; laws influenced</dd></div>
        <div><dt>3</dt><dd>counties securing land titles</dd></div>
      </dl>
    </div>
    <div class="hero-art">
      <div class="hero-frame">${fields({ tone: 'indigo' })}</div>
      <div class="float-card fc-1">
        <span class="fc-icon">${icon('shield')}</span>
        <div><strong>Land Rights Law</strong><span>Customary ownership recognised</span></div>
      </div>
      <div class="float-card fc-2">
        <span class="fc-icon fc-red">${icon('fist')}</span>
        <div><strong>Respect · Equity · Justice</strong><span>Our core values</span></div>
      </div>
    </div>
  </div>
</section>

<section class="trust" aria-label="Partners and donors">
  <div class="wrap trust-inner">
    <p>In partnership with</p>
    <div class="marquee" data-marquee>
      <ul>${partners.map((p) => `<li>${esc(p.short)}</li>`).join('')}</ul>
      <ul aria-hidden="true">${partners.map((p) => `<li>${esc(p.short)}</li>`).join('')}</ul>
    </div>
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

<section class="section stats-band">
  <div class="wrap">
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
    <div class="feature-media">${photo({ caption: 'Mining-affected communities, Grand Cape Mount', tone: 'gold', ratio: '5/4', icon: 'scale', seed: 1, label: '5 communities · Independent Complaint Mechanism' })}</div>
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

${ctaBand({ title: 'Stand with communities defending their land.', text: 'Your support helps a family secure the land that feeds them, and helps a community face investors as owners, not bystanders.' })}
`;
  return [{ path: 'index.html', title: 'Home', description: site.tagline + ' Land governance, natural resources, agriculture and food security, women\'s empowerment and human rights.', body }];
}
