import { icon } from '../icons.mjs';
import { esc } from '../layout.mjs';
import { pageHero, sectionHead, partnerWall, ctaBand, pic } from '../components.mjs';

const initials = (n) => { const w = n.split(/\s+/).filter((x) => /^[A-Z][a-z]/.test(x)); return (w[0]?.[0] || '') + (w.length > 1 ? w[w.length - 1][0] : ''); };

function person(p, i) {
  return `<li class="person${p.placeholder ? ' is-ph' : ''}" data-reveal style="--d:${(i % 4) * 70}ms">
  <div class="avatar">${p.photo ? `<img src="${p.photo}" alt="${esc(p.name)}" loading="lazy">` : `<span>${p.placeholder ? icon('people') : initials(p.name)}</span>`}</div>
  <h3>${esc(p.name)}</h3>
  <p class="role">${esc(p.role)}</p>
  ${p.bio ? `<p class="bio">${esc(p.bio)}</p>` : ''}
  ${p.placeholder ? '<p class="ph-note">Profile coming soon</p>' : ''}
</li>`;
}

export default function about({ site, team, partners, faq, programmes, events }) {
  const years = new Date().getFullYear() - site.founded;
  const approach = [
    ['book', 'Educate', 'Rights education so communities know what the law guarantees them.'],
    ['people', 'Organise', 'Strong, inclusive community structures that can speak with one voice.'],
    ['land', 'Secure', 'Accompanying communities to formalise customary land and gain legal title.'],
    ['megaphone', 'Advocate', 'Evidence from the ground shaping national laws, policies and investments.'],
  ];
  const beneficiaries = ['Communities affected by concessions', 'Customary land owners', 'Community & farmer-based organisations', 'Women & girls affected by SGBV', 'Women, youth & people with disabilities', 'Elderly & marginalised groups', 'Government & policy makers', 'Investors, academia & development partners'];

  const aboutBody = `
${pageHero({ eyebrow: 'About RRF', title: 'A Liberian voice for land, rights and livelihoods.', lead: `For ${years} years, Rights &amp; Rice Foundation has stood with communities who suffer injustice and lack equal opportunity.`, crumbs: [['About']], photo: 'national-land-rights-conference-2024' })}

<section class="section">
  <div class="wrap two-col">
    <div data-reveal>
      <p class="eyebrow">Our story</p>
      <h2>Founded in ${site.foundedLabel}, rooted in community.</h2>
      <p class="lead">Rights &amp; Rice Foundation (RRF) is a registered Liberian non-profit based in Paynesville City, Monrovia.</p>
      <p>Our name says what we believe. <strong>Rights</strong>: social, economic and political rights, above all the right of communities to own and manage the land they have lived on for generations. <strong>Rice</strong>: the food, income and dignity that secure rights make possible.</p>
      <p>We work at national level to shape laws and policies, and at county and community level to make those laws real for the people they are meant to protect.</p>
    </div>
    <div data-reveal style="--d:120ms">${pic('rrf-board-staff-2025', { ratio: '4/3' })}</div>
  </div>
</section>

<section class="section section-paper">
  <div class="wrap">
    <div class="vmo">
      <article class="vmo-card" data-reveal><span class="vmo-icon">${icon('globe')}</span><p class="eyebrow">Vision</p><p class="vmo-text">${esc(site.vision)}</p></article>
      <article class="vmo-card vmo-dark" data-reveal style="--d:90ms"><span class="vmo-icon">${icon('fist')}</span><p class="eyebrow eyebrow-gold">Mission</p><p class="vmo-text">${esc(site.mission)}</p></article>
      <article class="vmo-card" data-reveal style="--d:180ms"><span class="vmo-icon">${icon('rice')}</span><p class="eyebrow">Overall objective</p><p class="vmo-text small">${esc(site.objective)}</p></article>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Core values', title: 'What we stand for', align: 'center' })}
    <ul class="values">
      ${site.values.map((v, i) => `<li data-reveal style="--d:${i * 90}ms"><span class="value-n">${['R', 'E', 'J'][i]}</span><h3>${v.name}</h3><p>${esc(v.text)}</p></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'Milestones', title: 'Moments that shaped our work' })}
      <a class="btn btn-outline" href="events.html#recent" data-reveal>All events ${icon('arrow')}</a>
    </div>
    <ol class="milestones">
      ${[...events.recent].filter((e) => e.date).sort((a, b) => a.date.localeCompare(b.date)).filter((e) => !/Board Meeting/.test(e.title)).map((e, i) => `<li data-reveal style="--d:${(i % 3) * 80}ms">${pic(e.photo, { ratio: '16/10', caption: false, sizes: '(max-width: 720px) 100vw, 33vw' })}<div class="ms-body"><span class="ms-year">${e.date.slice(0, 4)}</span><h3>${esc(e.title)}</h3><p>${esc(e.place)}</p></div></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section section-indigo">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Our approach', title: 'From knowing your rights to defending them', cls: 'on-dark' })}
    <ol class="approach">
      ${approach.map(([ic, t, d], i) => `<li data-reveal style="--d:${i * 90}ms"><span class="ap-step">${i + 1}</span><span class="ap-icon">${icon(ic)}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}
    </ol>
  </div>
</section>

<section class="section">
  <div class="wrap two-col align-start">
    <div data-reveal>
      <p class="eyebrow">Who we serve</p>
      <h2>Working with the people most affected, and the people who decide.</h2>
      <p>We work at national level and at county and community level. Our work reaches those who suffer injustice directly, and the duty bearers and partners who can change things.</p>
      <a class="link-arrow" href="programmes.html">See our programmes ${icon('arrow')}</a>
    </div>
    <ul class="chips chips-grid" data-reveal style="--d:120ms">${beneficiaries.map((b) => `<li>${icon('check')} ${b}</li>`).join('')}</ul>
  </div>
</section>

<section class="section section-paper">
  <div class="wrap leader" data-reveal>
    <div class="leader-avatar"><span>JY</span></div>
    <div>
      <p class="eyebrow">Leadership</p>
      <h2>${esc(site.director.name)}</h2>
      <p class="role">${esc(site.director.role)}</p>
      <p>${esc(team.leadership[0].bio)}</p>
      <a class="btn btn-outline" href="team.html">Meet the team ${icon('arrow')}</a>
    </div>
  </div>
</section>

${ctaBand({ title: 'Join us in building an equitable Liberia.', text: 'Partner with us, give, or volunteer your skills.' })}`;

  const staff = team.staff.filter((p) => !p.placeholder);
  const board = team.board.filter((p) => !p.placeholder);
  const teamBody = `
${pageHero({ eyebrow: 'Team & Board', title: 'The people behind RRF', lead: 'Lawyers, community organisers, agriculturalists and advocates, working side by side with communities.', crumbs: [['About', 'about.html'], ['Team & Board']], photo: 'rrf-board-staff-2025' })}
<section class="section">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Leadership', title: 'Leadership' })}
    <ul class="people people-lead">${team.leadership.map(person).join('')}</ul>
    <div class="group-photo" data-reveal>${pic('rrf-board-staff-2025', { ratio: '16/9', sizes: '(max-width: 720px) 100vw, 900px' })}</div>
  </div>
</section>
${staff.length ? `<section class="section section-paper">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Staff', title: 'Programme & operations team' })}
    <ul class="people">${staff.map(person).join('')}</ul>
  </div>
</section>` : `<section class="section section-paper">
  <div class="wrap">
    <div class="team-note" data-reveal>
      <div class="tn-icon">${icon('people')}</div>
      <div>
        <p class="eyebrow">Our team</p>
        <h2>Lawyers, organisers and field facilitators</h2>
        <p>RRF's programme and operations staff work from our Paynesville office and in the counties, alongside community facilitators who live in the communities we serve. Together they bring expertise in land law, community organising, agriculture, gender and evidence-based advocacy.</p>
      </div>
    </div>
  </div>
</section>`}
<section class="section">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Governance', title: 'Board of Directors', lead: 'RRF is governed by an independent board that provides oversight, accountability and strategic direction to the Executive Director and staff.' })}
    ${board.length ? `<ul class="people">${board.map(person).join('')}</ul>` : `<ul class="gov" data-reveal>${[['shield', 'Oversight', 'Approves strategy, budgets and policies.'], ['scale', 'Accountability', 'Ensures funds are used for their intended purpose.'], ['handshake', 'Guidance', 'Supports leadership and partnerships.']].map(([ic, t, d]) => `<li><span>${icon(ic)}</span><strong>${t}</strong><p>${d}</p></li>`).join('')}</ul>`}
  </div>
</section>
<section class="section section-paper">
  <div class="wrap careers-teaser" data-reveal>
    <div><h2>Want to join the team?</h2><p>We post vacancies, internships and volunteer roles on our Get Involved page.</p></div>
    <a class="btn btn-primary" href="get-involved.html#careers">See opportunities ${icon('arrow')}</a>
  </div>
</section>`;

  const sponsors = partners.filter((p) => p.type === 'Sponsor');
  const govPartners = partners.filter((p) => p.type === 'Partner');
  const partnersBody = `
${pageHero({ eyebrow: 'Partners', title: 'Stronger together', lead: 'We are grateful to the sponsors who make our work possible, and to the government partners we work alongside to secure land and resource rights.', crumbs: [['About', 'about.html'], ['Partners']], photo: 'land-for-life-toolkit-launch-2025' })}
<section class="section">
  <div class="wrap">
    <div class="partner-legend" data-reveal><span><b>${sponsors.length}</b> sponsors</span><span><b>${govPartners.length}</b> government partners</span></div>
    <div id="sponsors" class="partner-block">
      ${sectionHead({ eyebrow: 'Sponsors', title: 'Organisations that fund our work' })}
      ${partnerWall(sponsors)}
    </div>
    <div id="partners" class="partner-block">
      ${sectionHead({ eyebrow: 'Partners', title: 'Government agencies we work with', lead: 'We work with Liberian government institutions on land, agriculture, forest and environmental governance.' })}
      ${partnerWall(govPartners, { cls: 'partner-wall-4' })}
    </div>
    <div class="photo-pair">
      <div data-reveal>${pic('land-for-life-toolkit-launch-2025', { ratio: '16/10' })}</div>
      <div data-reveal style="--d:100ms">${pic('eu-scales-launch-2026', { ratio: '16/10' })}</div>
    </div>
  </div>
</section>
<section class="section section-paper">
  <div class="wrap two-col align-start">
    <div data-reveal>
      <p class="eyebrow">Coalitions</p>
      <h2>Part of a wider movement</h2>
      <p>RRF is a co-chair of the <strong>NGO Coalition of Liberia</strong> on the EU Forest Partnership and an active member of the <strong>International Land Coalition (ILC)</strong>. We also work with government ministries and agencies, including the EPA, on land, forest and climate policy.</p>
    </div>
    <div class="why" data-reveal style="--d:120ms">
      <h3>Why partner with RRF?</h3>
      <ul class="ticks">
        <li>${icon('check')} Trusted relationships with communities in Lofa, Nimba, Bong and beyond</li>
        <li>${icon('check')} A track record on national policy since ${site.founded}</li>
        <li>${icon('check')} Evidence-based advocacy and accountability expertise</li>
        <li>${icon('check')} Gender and inclusion built into every programme</li>
      </ul>
      <a class="btn btn-primary" href="contact.html?subject=Partnership">Start a conversation ${icon('arrow')}</a>
    </div>
  </div>
</section>`;

  const faqBody = `
${pageHero({ eyebrow: 'FAQ', title: 'Frequently asked questions', lead: 'Quick answers about who we are, how we work and how you can help.', crumbs: [['About', 'about.html'], ['FAQ']], photo: 'community-members-field' })}
<section class="section">
  <div class="wrap narrow">
    <div class="faq">
      ${faq.map((f, i) => `<details class="faq-item" data-reveal style="--d:${i * 40}ms"${i === 0 ? ' open' : ''}><summary><span>${esc(f.q)}</span><span class="faq-plus">${icon('plus')}</span></summary><div class="faq-a"><p>${esc(f.a)}</p></div></details>`).join('')}
    </div>
    <div class="faq-more" data-reveal>
      <p>Didn't find your answer?</p>
      <a class="btn btn-primary" href="contact.html">Contact us</a>
      <a class="btn btn-outline" href="https://wa.me/${site.whatsapp}">${icon('whatsapp')} WhatsApp</a>
    </div>
  </div>
</section>`;

  return [
    { path: 'about.html', title: 'About us', description: `${site.name}: a Liberian NGO founded in 2007. ${site.mission}`, body: aboutBody },
    { path: 'team.html', title: 'Team & Board', description: 'Meet the leadership, staff and board of Rights & Rice Foundation.', body: teamBody },
    { path: 'partners.html', title: 'Partners', description: 'Sponsors and partners of Rights & Rice Foundation: sponsors including the EU, BMZ, ILC, RRI, UN Women, FAO, OSIWA and USAID, and partners including the Liberia Land Authority, Ministry of Agriculture, FDA and EPA.', body: partnersBody },
    { path: 'faq.html', title: 'FAQ', description: 'Frequently asked questions about Rights & Rice Foundation.', body: faqBody },
  ];
}
