/* Rights & Rice Foundation: site interactions (no dependencies) */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const script = document.currentScript || $('script[data-endpoint]');
  const ENDPOINT = script?.dataset.endpoint || '';
  const EMAIL = script?.dataset.email || '';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Sticky header shadow */
  const header = $('[data-header]');
  const onScroll = () => header?.classList.toggle('is-stuck', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Home hero slider */
  const slider = $('[data-slider]');
  if (slider) {
    const hero = slider.closest('.hero');
    const slides = $$('.slide', slider);
    const frames = $$('.hf-slide', hero);
    const dots = $$('.sl-dot', slider);
    const pauseBtn = $('.sl-pause', slider);
    const TIME = 7000;
    let cur = 0, timer = null, paused = reduced, hover = false;
    hero.style.setProperty('--sl-time', TIME + 'ms');
    const schedule = () => {
      clearTimeout(timer);
      const playing = !paused && !hover && !document.hidden;
      hero.classList.toggle('is-playing', playing);
      hero.classList.toggle('is-paused', paused);
      const bar = dots[cur] && dots[cur].firstElementChild;
      if (bar) { bar.style.display = 'none'; void bar.offsetWidth; bar.style.display = ''; }
      if (playing) timer = setTimeout(() => show(cur + 1), TIME);
    };
    const show = (n) => {
      cur = (n + slides.length) % slides.length;
      slides.forEach((s, i) => {
        const on = i === cur;
        s.classList.toggle('is-on', on);
        s.setAttribute('aria-hidden', String(!on));
        $$('a', s).forEach((a) => (on ? a.removeAttribute('tabindex') : a.setAttribute('tabindex', '-1')));
      });
      frames.forEach((f, i) => f.classList.toggle('is-on', i === cur));
      hero.classList.toggle('slide-off', cur !== 0);
      dots.forEach((d, i) => { d.classList.toggle('is-on', i === cur); if (i === cur) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
      schedule();
    };
    $('.sl-next', hero).addEventListener('click', () => show(cur + 1));
    $('.sl-prev', hero).addEventListener('click', () => show(cur - 1));
    dots.forEach((d, i) => d.addEventListener('click', () => show(i)));
    const setPauseLabel = () => pauseBtn.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    pauseBtn.addEventListener('click', () => { paused = !paused; setPauseLabel(); schedule(); });
    setPauseLabel();
    hero.addEventListener('mouseenter', () => { hover = true; schedule(); });
    hero.addEventListener('mouseleave', () => { hover = false; schedule(); });
    slider.addEventListener('focusin', () => { hover = true; schedule(); });
    slider.addEventListener('focusout', () => { hover = false; schedule(); });
    slider.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') show(cur + 1); if (e.key === 'ArrowLeft') show(cur - 1); });
    let x0 = null;
    hero.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); x0 = null; });
    document.addEventListener('visibilitychange', schedule);
    schedule();
  }

  /* Inner page banners: rotating photos */
  $$('[data-ph-slides]').forEach((box) => {
    const slides = $$('.ph-slide', box), dots = $$('.ph-dot', box), cap = $('.ph-caption span', box);
    if (slides.length < 2) return;
    let cur = 0, timer = null, hover = false;
    const plan = () => { clearTimeout(timer); if (!reduced && !hover && !document.hidden) timer = setTimeout(() => show(cur + 1), 5500); };
    const show = (n) => {
      cur = (n + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('is-on', i === cur));
      dots.forEach((d, i) => { d.classList.toggle('is-on', i === cur); if (i === cur) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
      if (cap) cap.textContent = slides[cur].dataset.caption || '';
      plan();
    };
    dots.forEach((d, i) => d.addEventListener('click', () => show(i)));
    box.addEventListener('mouseenter', () => { hover = true; plan(); });
    box.addEventListener('mouseleave', () => { hover = false; plan(); });
    let x0 = null;
    box.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); x0 = null; });
    document.addEventListener('visibilitychange', plan);
    plan();
  });

  /* Mobile nav */
  const toggle = $('.nav-toggle');
  const setNav = (open) => {
    if (open) {
      const hdr = $('.nav-row');
      if (hdr) document.documentElement.style.setProperty('--hdr-h', `${Math.round(hdr.getBoundingClientRect().bottom)}px`);
    }
    document.body.classList.toggle('nav-open', open);
    toggle?.setAttribute('aria-expanded', String(open));
    toggle?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggle?.addEventListener('click', () => setNav(!document.body.classList.contains('nav-open')));
  // Close the menu after a link is tapped (also for #links on the same page)
  $$('#site-nav a').forEach((a) => a.addEventListener('click', () => setNav(false)));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setNav(false);
      $$('.has-sub.open').forEach((li) => { li.classList.remove('open'); li.querySelector('button').setAttribute('aria-expanded', 'false'); });
    }
  });
  matchMedia('(min-width: 1081px)').addEventListener('change', (e) => e.matches && setNav(false));

  /* Dropdowns (click/tap + keyboard) */
  $$('.has-sub > button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const li = btn.parentElement;
      const open = !li.classList.contains('open');
      $$('.has-sub.open').forEach((o) => { if (o !== li) { o.classList.remove('open'); o.querySelector('button').setAttribute('aria-expanded', 'false'); } });
      li.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.has-sub')) $$('.has-sub.open').forEach((o) => { o.classList.remove('open'); o.querySelector('button').setAttribute('aria-expanded', 'false'); });
  });

  /* Reveal on scroll */
  const reveals = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else reveals.forEach((el) => el.classList.add('in'));

  /* Count-up numbers */
  const counters = $$('[data-count]');
  const count = (el) => {
    const end = +el.dataset.count;
    if (reduced) return;
    const t0 = performance.now();
    const dur = 1400;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    el.textContent = '0';
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    const co = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { count(en.target); co.unobserve(en.target); } }), { threshold: 0.6 });
    counters.forEach((c) => co.observe(c));
  }

  /* Filters + search (news, resources) */
  const list = $('[data-filter-list]');
  const filters = $('[data-filters]');
  const search = $('[data-search]');
  const empty = $('[data-empty]');
  let cat = 'all';
  const apply = () => {
    if (!list) return;
    const q = (search?.value || '').trim().toLowerCase();
    let shown = 0;
    [...list.children].forEach((item) => {
      const ok = (cat === 'all' || item.dataset.cat === cat) && (!q || (item.dataset.text || item.textContent.toLowerCase()).includes(q));
      item.hidden = !ok;
      item.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });
    if (empty) empty.hidden = shown > 0;
  };
  filters?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-filter]');
    if (!b) return;
    cat = b.dataset.filter;
    $$('[data-filter]', filters).forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
    apply();
  });
  search?.addEventListener('input', apply);

  /* Programmes sub-nav: highlight the current section */
  const subnav = $('[data-subnav]');
  if (subnav && 'IntersectionObserver' in window) {
    const links = $$('a', subnav);
    const so = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((l) => {
            const on = l.getAttribute('href') === '#' + en.target.id;
            l.classList.toggle('is-active', on);
            if (on) l.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduced ? 'auto' : 'smooth' });
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach((l) => { const t = $(l.getAttribute('href')); if (t) so.observe(t); });
  }

  /* Gallery lightbox */
  const lb = $('[data-lightbox]');
  if (lb && typeof lb.showModal === 'function') {
    $$('.g-item').forEach((btn) => btn.addEventListener('click', () => {
      const stage = $('[data-lb-stage]', lb);
      if (btn.dataset.full) {
        const im = new Image();
        im.src = btn.dataset.full;
        im.alt = btn.querySelector('img')?.alt || '';
        stage.replaceChildren(im);
      } else stage.innerHTML = btn.innerHTML;
      $('[data-lb-cap]', lb).textContent = btn.dataset.caption || '';
      lb.showModal();
    }));
    $('[data-lb-close]', lb).addEventListener('click', () => lb.close());
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  }

  /* Donate: frequency, amounts, tabs, copy */
  const amounts = $('[data-amounts]');
  if (amounts) {
    const impact = {
      10: 'Helps print rights education materials for a community meeting.',
      25: 'Helps bring community members together for a land rights dialogue.',
      50: 'Helps a community mapping team in the field for a day.',
      100: 'Helps women and youth take part in community land governance training.',
      250: 'Helps a community take a step towards securing legal title to its land.',
    };
    const impactEl = $('[data-impact]');
    const other = $('[data-other]');
    const freq = $('[data-freq]');
    let amount = 25;
    let monthly = false;
    const render = () => {
      const label = `$${amount}${monthly ? '/month' : ''}`;
      $$('[data-amt-label]').forEach((el) => (el.textContent = label));
      const key = [250, 100, 50, 25, 10].find((k) => amount >= k);
      impactEl.textContent = key ? `${label}: ${impact[key]}` : '';
      const wa = $('[data-wa-donate]');
      if (wa) wa.href = wa.href.split('?')[0] + '?text=' + encodeURIComponent(`Hello RRF, I have sent a ${monthly ? 'monthly ' : ''}donation of $${amount} by Mobile Money. My name is ... and the transaction ID is ...`);
    };
    const pick = (group, btn) => $$('button', group).forEach((b) => { const on = b === btn; b.classList.toggle('is-on', on); b.setAttribute('aria-checked', String(on)); });
    amounts.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      pick(amounts, b);
      other.value = '';
      amount = +b.dataset.v;
      render();
    });
    other.addEventListener('input', () => {
      const v = Math.max(0, Math.round(+other.value || 0));
      if (v) { pick(amounts, null); amount = v; render(); }
    });
    freq.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      pick(freq, b);
      monthly = b.dataset.v === 'monthly';
      render();
    });
    render();
  }

  $$('[data-tabs]').forEach((tabs) => {
    const btns = $$('[role="tab"]', tabs);
    const select = (b) => {
      btns.forEach((x) => {
        const on = x === b;
        x.setAttribute('aria-selected', String(on));
        x.tabIndex = on ? 0 : -1;
        $('#' + x.getAttribute('aria-controls')).hidden = !on;
      });
    };
    btns.forEach((b, i) => {
      b.addEventListener('click', () => select(b));
      b.addEventListener('keydown', (e) => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { const n = btns[(i + d + btns.length) % btns.length]; select(n); n.focus(); }
      });
    });
  });

  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; setTimeout(() => (b.textContent = 'Copy'), 1800); } catch {}
  }));

  /* Contact subject from ?subject= */
  const subj = $('[data-subject]');
  const qs = new URLSearchParams(location.search).get('subject');
  if (subj && qs) {
    const match = [...subj.options].find((o) => qs.toLowerCase().startsWith(o.value.toLowerCase()));
    if (match) subj.value = match.value;
    else { const o = new Option(qs, qs, true, true); subj.add(o, 0); }
  }

  /* Forms: post to ENDPOINT (Formspree/Netlify etc.), else fall back to email */
  $$('form[data-form]').forEach((form) => {
    const status = $('.form-status', form);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let valid = true;
      $$('[required]', form).forEach((f) => {
        const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
        f.classList.toggle('is-invalid', bad);
        f.setAttribute('aria-invalid', String(bad));
        if (bad && valid) { f.focus(); valid = false; }
      });
      if (!valid) { status.className = 'form-status err'; status.textContent = 'Please fill in the highlighted fields.'; return; }

      // Collect the answers with clean labels (v-name → Name, skills joined)
      const raw = new FormData(form);
      const fields = {};
      for (const [k, v] of raw.entries()) {
        if (!String(v).trim() || k === '_honey') continue;
        const key = k.replace(/^[a-z]-/, '').replace(/^./, (c) => c.toUpperCase());
        fields[key] = fields[key] ? `${fields[key]}, ${v}` : String(v);
      }
      const kind = form.dataset.form;
      const subject = ({ newsletter: 'Newsletter sign-up', volunteer: 'Volunteer application', contact: `Contact form: ${fields.Subject || 'Website enquiry'}` }[kind] || 'Website form') + ' (rrf website)';
      const thanks = kind === 'newsletter' ? 'Thank you for subscribing!' : 'Thank you, your message has been sent to our team. We will be in touch soon.';
      const btn = $('button[type="submit"]', form);
      btn.disabled = true;
      status.className = 'form-status';
      status.textContent = 'Sending…';

      // Spam trap: real visitors never fill the hidden field
      if (raw.get('_honey')) { form.reset(); status.className = 'form-status ok'; status.textContent = thanks; btn.disabled = false; return; }

      const viaEmailApp = () => {
        const body = Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join('\n');
        location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        status.className = 'form-status ok';
        status.textContent = 'Opening your email app to send this message…';
      };

      if (ENDPOINT) {
        try {
          const payload = { ...fields, _subject: subject, _template: 'table', _captcha: 'false', 'Form': kind, 'Page': location.href };
          if (fields.Email) payload._replyto = fields.Email;
          const res = await fetch(ENDPOINT, { method: 'POST', body: JSON.stringify(payload), headers: { 'Content-Type': 'application/json', Accept: 'application/json' } });
          const out = await res.json().catch(() => ({}));
          if (!res.ok || String(out.success) === 'false') throw new Error(out.message || 'send failed');
          form.reset();
          status.className = 'form-status ok';
          status.textContent = thanks;
        } catch {
          // Never lose a message: fall back to the visitor's email app
          viaEmailApp();
        }
      } else viaEmailApp();
      btn.disabled = false;
    });
    form.addEventListener('input', (e) => { if (e.target.classList.contains('is-invalid')) { e.target.classList.remove('is-invalid'); e.target.removeAttribute('aria-invalid'); } });
  });
})();
