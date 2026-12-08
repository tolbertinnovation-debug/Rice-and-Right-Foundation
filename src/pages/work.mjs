import { icon } from '../icons.mjs';
import { esc } from '../layout.mjs';
import { pageHero, sectionHead, ctaBand, photo, pic } from '../components.mjs';

export default function work({ site, programmes, impact, stories }) {
  const tones = ['gold', 'green', 'gold', 'red', 'indigo', 'green'];
  const main = programmes.filter((p) => p.kind === 'programme');
  const cross = programmes.filter((p) => p.kind === 'cross');

  const block = (p, i) => `
<article class="prog-detail${i % 2 ? ' flip' : ''}" id="${p.slug}">
  <div class="pd-media" data-reveal>${p.photo ? pic(p.photo, { ratio: '4/3' }) : photo({ caption: p.title, tone: tones[i], ratio: '4/3', icon: p.icon, seed: i, label: p.title })}</div>
  <div class="pd-copy" data-reveal style="--d:100ms">
    <p class="eyebrow">${p.kind === 'programme' ? `Programme ${String(i + 1).padStart(2, '0')}` : 'Cross-cutting theme'}</p>
    <h2><span class="pd-icon">${icon(p.icon)}</span>${esc(p.title)}</h2>
    <p class="lead">${esc(p.summary)}</p>
    <p>${esc(p.body)}</p>
    <ul class="ticks">${p.points.map((x) => `<li>${icon('check')} ${esc(x)}</li>`).join('')}</ul>
  </div>
</article>`;

  const progBody = `
${pageHero({ eyebrow: 'Programmes', title: 'Our work', lead: 'Three programmes and three cross-cutting themes, all working towards social justice and community economic empowerment.', tone: 'gold', crumbs: [['Programmes']], photo: 'community-members-field' })}
<div class="subnav" data-subnav>
  <div class="wrap"><ul>${programmes.map((p) => `<li><a href="#${p.slug}">${icon(p.icon)} ${esc(p.title)}</a></li>`).join('')}</ul></div>
</div>
<section class="section">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Core programmes', title: 'Where we focus' })}
    ${main.map((p, i) => block(p, i)).join('')}
  </div>
</section>
<section class="section section-paper">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Cross-cutting', title: 'Built into everything we do', lead: 'These themes run through every programme, every community meeting and every policy we work on.' })}
    ${cross.map((p, i) => block(p, i + 3)).join('')}
  </div>
</section>
${ctaBand({ title: 'Fund a programme. Change a community.', text: 'Talk to us about supporting land governance, natural resources or agriculture and food security work.' })}`;

  const impactBody = `
${pageHero({ eyebrow: 'Impact', title: 'Change in law, and on the land', lead: 'From national laws to village boundaries, here is what our work with communities and partners has achieved.', tone: 'green', crumbs: [['Impact']], photo: 'icm-mediation-monrovia-2025' })}
<section class="section stats-band">
  <div class="wrap">
    <ul class="stats">
      ${impact.stats.map((s, i) => `<li data-reveal style="--d:${i * 90}ms"><span class="stat-num" ${s.plain ? '' : `data-count="${s.value}"`}>${s.value}${s.suffix}</span><span class="stat-label">${esc(s.label)}</span></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section">
  <div class="wrap two-col align-start">
    <div class="sticky-col" data-reveal>
      <p class="eyebrow">National policy support &amp; influence</p>
      <h2>Six laws and policies, shaped with community evidence</h2>
      <p>RRF has supported and influenced the development and review of key national laws and policies so that they recognise the rights of local communities.</p>
    </div>
    <ol class="timeline">
      ${impact.policies.map((p, i) => `<li data-reveal><span class="tl-dot">${String(i + 1).padStart(2, '0')}</span><div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section section-paper">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Highlights', title: 'How change happens' })}
    <div class="highlights">
      ${[
        ['scale', 'Corporate accountability', 'International dispute & mediation', 'RRF supported five communities affected by the New Liberty Gold Mine Project through the Independent Complaint Mechanism (ICM), seeking redress for environmental and social impacts in Jawajeh and Jenneh Brown communities.', 'news/new-liberty-gold-mine-icm.html'],
        ['people', 'Community participation', 'A seat at the table', 'Through the multi-actor platform, community representatives discuss land and natural resource governance directly with duty bearers. This breaks power imbalances, strengthens coordination and reduces conflict.', 'news/multi-actor-platform.html'],
        ['land', 'Land rights governance', 'Legal title for communities', 'RRF supports community land formalisation in Lofa, Nimba and Bong Counties, giving community people legal title and negotiation rights to protect and use their land for economic activities.', 'news/land-titles-lofa-nimba-bong.html'],
      ].map(([ic, tag, t, d, h], i) => `<article class="hl-card" data-reveal style="--d:${i * 90}ms"><span class="hl-icon">${icon(ic)}</span><p class="tag">${tag}</p><h3>${t}</h3><p>${d}</p><a class="link-arrow stretched" href="${h}">Read more ${icon('arrow')}</a></article>`).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Where we work', title: 'National reach, community roots', lead: 'Policy work in Monrovia; community work in the counties.' })}
    <ul class="areas">
      ${impact.areas.map((a, i) => `<li data-reveal style="--d:${i * 70}ms"><span class="area-pin">${icon('pin')}</span><div><h3>${esc(a.name)}</h3><p>${esc(a.text)}</p></div></li>`).join('')}
    </ul>
  </div>
</section>
${ctaBand({ title: 'Help us reach more communities.', text: 'Every county we reach means more families with secure land and a voice in their future.' })}`;

  return [
    { path: 'programmes.html', title: 'Programmes', description: 'Land Governance, Natural Resources, and Agriculture & Food Security, with women\'s empowerment, human rights and community empowerment across all our work.', body: progBody },
    { path: 'impact.html', title: 'Impact', description: 'Laws and policies RRF helped shape, communities supported to seek redress, and land formalisation in Lofa, Nimba and Bong Counties.', body: impactBody },
  ];
}
