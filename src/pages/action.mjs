import { icon } from '../icons.mjs';
import { esc } from '../layout.mjs';
import { pageHero, sectionHead, fields, pic } from '../components.mjs';

const field = (id, label, type = 'text', { req = false, ac = '', ph = '' } = {}) =>
  `<div class="field"><label for="${id}">${label}${req ? ' <span aria-hidden="true">*</span>' : ''}</label><input id="${id}" name="${id}" type="${type}"${req ? ' required' : ''}${ac ? ` autocomplete="${ac}"` : ''}${ph ? ` placeholder="${ph}"` : ''}></div>`;

export default function action({ site }) {
  const d = site.donate;
  const momo = (m, cls) => `<div class="momo ${cls}">
    <div class="momo-head"><span class="momo-logo">${icon('mobile')}</span><strong>${m.label}</strong></div>
    ${/\d/.test(m.number)
      ? `<dl><div><dt>Number</dt><dd><span>${esc(m.number)}</span> <button type="button" class="copy" data-copy="${esc(m.number)}">Copy</button></dd></div><div><dt>Name</dt><dd>${esc(m.name)}</dd></div></dl>`
      : `<p class="momo-ask">Message us on WhatsApp and we'll send you RRF's ${m.label} number right away.</p><a class="momo-btn" href="https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hello RRF, please send me your ' + m.label + ' number for a donation.')}">${icon('whatsapp')} Get the number</a>`}
  </div>`;

  const donateBody = `
${pageHero({ eyebrow: 'Donate', title: 'Your gift secures land, rights and livelihoods.', lead: 'Give from anywhere: Mobile Money in Liberia, card or PayPal from abroad, or bank transfer for institutions.', tone: 'red', crumbs: [['Donate']], photo: 'community-members-field' })}
<section class="section donate-section">
  <div class="wrap donate-grid">
    <div class="donate-box" data-reveal>
      <h2 class="h3">Choose your gift</h2>
      <div class="seg" role="radiogroup" aria-label="Frequency" data-freq>
        <button type="button" role="radio" aria-checked="true" class="is-on" data-v="once">One-time</button>
        <button type="button" role="radio" aria-checked="false" data-v="monthly">Monthly</button>
      </div>
      <div class="amounts" role="radiogroup" aria-label="Amount in US dollars" data-amounts>
        ${[10, 25, 50, 100, 250].map((a, i) => `<button type="button" role="radio" aria-checked="${i === 1}" class="${i === 1 ? 'is-on' : ''}" data-v="${a}">$${a}</button>`).join('')}
        <label class="amt-other"><span class="sr-only">Other amount</span>$<input type="number" min="1" inputmode="numeric" placeholder="Other" data-other></label>
      </div>
      <p class="amt-impact" data-impact aria-live="polite"></p>

      <h2 class="h3">How would you like to give?</h2>
      <div class="tabs" data-tabs>
        <div class="tab-list" role="tablist" aria-label="Payment method">
          <button role="tab" id="t-momo" aria-controls="p-momo" aria-selected="true">${icon('mobile')} Mobile Money</button>
          <button role="tab" id="t-card" aria-controls="p-card" aria-selected="false" tabindex="-1">${icon('card')} Card / PayPal</button>
          <button role="tab" id="t-bank" aria-controls="p-bank" aria-selected="false" tabindex="-1">${icon('bank')} Bank</button>
        </div>
        <div role="tabpanel" id="p-momo" aria-labelledby="t-momo" class="tab-panel">
          <div class="momo-grid">${momo(d.orange, 'momo-orange')}${momo(d.mtn, 'momo-mtn')}</div>
          <ol class="steps">
            <li>Open your Orange Money or MTN MoMo menu on your phone.</li>
            <li>Choose <b>Transfer / Send money</b> and enter RRF's number${/\d/.test(d.orange.number + d.mtn.number) ? ' shown above' : ' (tap <b>Get the number</b> above)'}.</li>
            <li>Enter <b data-amt-label>$25</b> (or the Liberian dollar equivalent) and confirm with your PIN.</li>
            <li>Send us your name and transaction ID on WhatsApp so we can thank you and send a receipt.</li>
          </ol>
          <a class="btn btn-gold btn-block" data-wa-donate href="https://wa.me/${site.whatsapp}">${icon('whatsapp')} I've sent it: notify RRF</a>
        </div>
        <div role="tabpanel" id="p-card" aria-labelledby="t-card" class="tab-panel" hidden>
          <p>Give securely by debit/credit card or PayPal from anywhere in the world.</p>
          ${d.cardLink
            ? `<a class="btn btn-primary btn-block" href="${d.cardLink}" rel="noopener" data-card-link>${icon('card')} Donate <span data-amt-label>$25</span> securely</a>`
            : `<div class="note">${icon('card')}<p>Online card payments are being set up. Meanwhile, email <a href="mailto:${site.email}?subject=Donation">${site.email}</a> and we will send you a secure payment link.</p></div>`}
          <p class="fine">${icon('shield')} Payments are processed by a secure third-party provider. RRF never sees or stores your card details.</p>
        </div>
        <div role="tabpanel" id="p-bank" aria-labelledby="t-bank" class="tab-panel" hidden>
          <p>${esc(d.bank)}</p>
          <p>Foundations and institutional partners: we are happy to provide our registration documents, audited accounts and a project proposal.</p>
          <a class="btn btn-primary" href="mailto:${site.email}?subject=Bank%20transfer%20details">${icon('mail')} Request bank details</a>
        </div>
      </div>
    </div>

    <aside class="donate-side">
      <div class="ds-art" data-reveal>${pic('scales-training-salayea-lofa', { caption: false, sizes: '(max-width: 1080px) 100vw, 400px' })}<p>"Land is life. When a community secures its land, it secures its future."</p></div>
      <div class="ds-card" data-reveal style="--d:100ms">
        <h3>Where your gift goes</h3>
        <ul class="ticks">
          <li>${icon('check')} Rights education in rural communities</li>
          <li>${icon('check')} Accompanying communities through land formalisation</li>
          <li>${icon('check')} Support for women and SGBV survivors</li>
          <li>${icon('check')} Holding investors to account for harm</li>
        </ul>
      </div>
      <div class="ds-card ds-trust" data-reveal style="--d:180ms">
        <h3>${icon('shield')} Accountable since ${site.founded}</h3>
        <p>RRF is a registered Liberian non-profit supported by sponsors including the EU, ILC, UN Women, FAO, OSIWA and USAID, and working with partners such as the Liberia Land Authority and the EPA. We report on how every contribution is used.</p>
      </div>
    </aside>
  </div>
</section>`;

  const skills = ['Law & human rights', 'Community development', 'Agriculture', 'GIS & mapping', 'Communications & media', 'Research', 'Finance & admin', 'IT & data'];
  const involvedBody = `
${pageHero({ eyebrow: 'Get involved', title: 'Lend your voice, skills and time.', lead: 'Volunteer, build your career with us, or partner with RRF to strengthen communities across Liberia.', tone: 'gold', crumbs: [['Get Involved']], photo: 'youth-land-rights-conference-2026' })}
<section class="section">
  <div class="wrap">
    <ul class="ways">
      ${[
        ['hands', 'Volunteer & intern', 'Students, graduates and professionals: bring your skills to the field or the office.', '#volunteer'],
        ['briefcase', 'Careers', 'Join a team that puts communities first. See current openings.', '#careers'],
        ['handshake', 'Partner with us', 'Development partners, INGOs, researchers and responsible investors.', '#partner'],
        ['heart', 'Donate', 'Fund land rights work with Mobile Money, card or bank transfer.', 'donate.html'],
      ].map(([ic, t, dd, h], i) => `<li data-reveal style="--d:${i * 70}ms"><a href="${h}"><span class="path-icon">${icon(ic)}</span><strong>${t}</strong><span class="path-desc">${dd}</span><span class="link-arrow">Go ${icon('arrow')}</span></a></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section section-paper" id="volunteer">
  <div class="wrap two-col align-start">
    <div data-reveal>
      <p class="eyebrow">Volunteer sign-up</p>
      <h2>Volunteer with RRF</h2>
      <p>We welcome volunteers and interns who share our values of respect, equity and justice. Tell us about yourself and we will be in touch when there's a match.</p>
      <ul class="ticks">
        <li>${icon('check')} Field experience with rural communities</li>
        <li>${icon('check')} Mentoring from experienced practitioners</li>
        <li>${icon('check')} Certificate of service</li>
      </ul>
    </div>
    <form class="form card-form" data-form="volunteer" novalidate data-reveal style="--d:100ms"><input class="hp" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="grid-2">${field('v-name', 'Full name', 'text', { req: true, ac: 'name' })}${field('v-email', 'Email', 'email', { req: true, ac: 'email' })}</div>
      <div class="grid-2">${field('v-phone', 'Phone / WhatsApp', 'tel', { ac: 'tel', ph: '+231' })}${field('v-county', 'County / City')}</div>
      <fieldset class="field"><legend>Skills you can offer</legend><div class="checks">${skills.map((s, i) => `<label><input type="checkbox" name="skills" value="${s}"> <span>${s}</span></label>`).join('')}</div></fieldset>
      <div class="field"><label for="v-avail">Availability</label><select id="v-avail" name="availability"><option>A few hours a week</option><option>Part-time</option><option>Full-time (internship)</option><option>Remote only</option></select></div>
      <div class="field"><label for="v-msg">Why do you want to volunteer with RRF?</label><textarea id="v-msg" name="message" rows="4"></textarea></div>
      <button class="btn btn-primary btn-block" type="submit">Send application ${icon('arrow')}</button>
      <p class="form-status" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>

<section class="section" id="careers">
  <div class="wrap narrow">
    ${sectionHead({ eyebrow: 'Careers', title: 'Work with us' })}
    <div class="empty-state" data-reveal>
      <span class="es-icon">${icon('briefcase')}</span>
      <h3>No open vacancies right now</h3>
      <p>We regularly recruit programme officers, field facilitators and interns. Send your CV and a short cover letter and we will keep it on file.</p>
      <a class="btn btn-primary" href="mailto:${site.email}?subject=CV%20-%20Expression%20of%20interest">${icon('mail')} Email your CV</a>
    </div>
  </div>
</section>

<section class="section section-indigo" id="partner">
  <div class="wrap two-col">
    <div data-reveal>
      <p class="eyebrow eyebrow-gold">Partnerships</p>
      <h2>Partner with RRF</h2>
      <p>We work with international development partners, INGOs and CSOs, academia and research institutions, government and responsible private investors. Whether you are designing a programme, commissioning research or seeking community engagement done right, let's talk.</p>
      <div class="hero-actions"><a class="btn btn-gold" href="contact.html?subject=Partnership">Start a conversation ${icon('arrow')}</a><a class="btn btn-ghost" href="partners.html">Our partners</a></div>
    </div>
    <ul class="partner-types" data-reveal style="--d:100ms">
      ${[['globe', 'Development partners'], ['building', 'Government & agencies'], ['book', 'Academia & research'], ['briefcase', 'Responsible investors'], ['people', 'CSOs & CBOs'], ['handshake', 'International NGOs']].map(([ic, t]) => `<li>${icon(ic)}<span>${t}</span></li>`).join('')}
    </ul>
  </div>
</section>`;

  const contactBody = `
${pageHero({ eyebrow: 'Contact', title: "Let's talk.", lead: 'Questions, partnerships, media or community support: we would like to hear from you.', tone: 'indigo', crumbs: [['Contact']], photo: 'youth-land-rights-conference-2026' })}
<section class="section">
  <div class="wrap contact-grid">
    <div class="contact-cards">
      <a class="c-card" href="tel:${site.phoneRaw}" data-reveal><span class="c-icon">${icon('phone')}</span><span><small>Call us</small><strong>${site.phone}</strong></span></a>
      <a class="c-card c-wa" href="https://wa.me/${site.whatsapp}" data-reveal style="--d:60ms"><span class="c-icon">${icon('whatsapp')}</span><span><small>WhatsApp</small><strong>Chat with us</strong></span></a>
      <a class="c-card" href="mailto:${site.email}" data-reveal style="--d:120ms"><span class="c-icon">${icon('mail')}</span><span><small>Email</small><strong>${site.email}</strong></span></a>
      <div class="c-card" data-reveal style="--d:180ms"><span class="c-icon">${icon('pin')}</span><span><small>Office</small><strong>${site.address.join(', ')}</strong></span></div>
      <div class="c-card c-person" data-reveal style="--d:240ms"><span class="c-icon">${icon('people')}</span><span><small>Contact person</small><strong>${site.director.name}</strong><em>${site.director.role}</em></span></div>
    </div>
    <form class="form card-form" data-form="contact" novalidate data-reveal style="--d:100ms"><input class="hp" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
      <h2 class="h3">Send us a message</h2>
      <div class="grid-2">${field('c-name', 'Full name', 'text', { req: true, ac: 'name' })}${field('c-email', 'Email', 'email', { req: true, ac: 'email' })}</div>
      <div class="grid-2">${field('c-phone', 'Phone / WhatsApp', 'tel', { ac: 'tel', ph: '+231' })}
        <div class="field"><label for="c-subject">Subject</label><select id="c-subject" name="subject" data-subject><option>General enquiry</option><option>Partnership</option><option>Donation</option><option>Community support</option><option>Media</option><option>Volunteering</option><option>Other</option></select></div>
      </div>
      <div class="field"><label for="c-msg">Message <span aria-hidden="true">*</span></label><textarea id="c-msg" name="message" rows="6" required></textarea></div>
      <button class="btn btn-primary btn-block" type="submit">Send message ${icon('arrow')}</button>
      <p class="form-status" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>
<section class="map-section" aria-label="Map">
  <iframe title="Map showing RRF office, S.D. Cooper Road, Paynesville" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed"></iframe>
</section>`;

  const notFound = `
<section class="nf">
  <div class="nf-art" aria-hidden="true">${fields({ tone: 'indigo' })}</div>
  <div class="wrap nf-inner">
    <p class="eyebrow eyebrow-gold">Error 404</p>
    <h1>This path leads nowhere.</h1>
    <p class="lead">The page you are looking for may have moved. Let's get you back on solid ground.</p>
    <div class="hero-actions"><a class="btn btn-gold" href="/index.html">Back to home</a><a class="btn btn-ghost" href="/contact.html">Contact us</a></div>
  </div>
</section>`;

  return [
    { path: 'donate.html', title: 'Donate', description: 'Donate to Rights & Rice Foundation with Orange Money, MTN Mobile Money, card, PayPal or bank transfer.', body: donateBody },
    { path: 'get-involved.html', title: 'Get Involved', description: 'Volunteer, intern, work or partner with Rights & Rice Foundation in Liberia.', body: involvedBody },
    { path: 'contact.html', title: 'Contact', description: `Contact Rights & Rice Foundation: ${site.address.join(', ')}. Phone ${site.phone}.`, body: contactBody },
    { path: '404.html', title: 'Page not found', description: 'Page not found.', body: notFound },
  ];
}
