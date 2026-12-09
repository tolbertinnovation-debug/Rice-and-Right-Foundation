/* Site search: searches every page of the website from a build-time index (assets/data/search.json). */
(() => {
  const dlg = document.querySelector('[data-search-dialog]');
  if (!dlg) return;
  const base = dlg.dataset.base || '';
  const input = dlg.querySelector('input');
  const results = dlg.querySelector('.search-results');
  const tips = dlg.querySelector('.search-tips');
  let index = null;
  let opener = null;

  const SECTION = { 'news/': 'Story', 'index.html': 'Home' };
  const label = (u) => SECTION[Object.keys(SECTION).find((k) => u.startsWith(k))] || u.replace('.html', '').replace(/-/g, ' ');
  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  async function load() {
    if (index) return index;
    const r = await fetch(`${base}assets/data/search.json`);
    index = (await r.json()).map((p) => ({ ...p, nt: norm(p.t), nd: norm(p.d), nx: norm(p.x) }));
    return index;
  }

  // Each word may match as typed or without a plural ending; pages need most of the words.
  const forms = (w) => (w.length > 3 && /s$/.test(w) ? [w, w.replace(/(ies|es|s)$/, (m) => (m === 'ies' ? 'y' : m === 'es' ? 'e' : ''))] : [w]);
  function search(q) {
    const words = norm(q).split(/\s+/).filter((w) => w.length > 1);
    if (!words.length) return [];
    const need = Math.max(1, Math.ceil(words.length * 0.6));
    return index
      .map((p) => {
        let score = 0, hit = 0;
        const terms = [];
        for (const w of words) {
          const f = forms(w).find((v) => p.nt.includes(v) || p.nd.includes(v) || p.nx.includes(v));
          if (!f) continue;
          hit++; terms.push(f);
          score += (p.nt.includes(f) ? 10 : 0) + (p.nd.includes(f) ? 4 : 0) + Math.min(6, p.nx.split(f).length - 1);
        }
        if (norm(p.x).includes(norm(q).trim())) score += 8;
        return hit >= need ? { p, score: score + hit * 20, terms } : null;
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);
  }

  // Build a snippet with highlighted terms using text nodes only (no HTML injection).
  function snippet(text, terms) {
    const nt = norm(text);
    let at = -1;
    for (const w of terms) { const i = nt.indexOf(w); if (i >= 0 && (at < 0 || i < at)) at = i; }
    const start = Math.max(0, at - 60);
    const raw = (start ? '… ' : '') + text.slice(start, start + 190).trim() + '…';
    const span = document.createElement('span');
    span.className = 'sr-snip';
    const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
    raw.split(re).forEach((part, i) => {
      if (i % 2) { const m = document.createElement('mark'); m.textContent = part; span.append(m); }
      else span.append(document.createTextNode(part));
    });
    return span;
  }

  function render(q) {
    results.replaceChildren();
    tips.hidden = !!q.trim();
    if (!q.trim()) return;
    const found = search(q);
    if (!found.length) {
      const p = document.createElement('p');
      p.className = 'search-empty';
      p.textContent = `No results for “${q.trim()}”. Try another word, or ask the RRF assistant.`;
      results.append(p);
      return;
    }
    for (const { p, terms } of found) {
      const a = document.createElement('a');
      a.href = base + p.u;
      const t = document.createElement('span'); t.className = 'sr-title'; t.textContent = p.t;
      const l = document.createElement('span'); l.className = 'sr-path'; l.textContent = label(p.u);
      a.append(t, l, snippet(p.x, terms));
      results.append(a);
    }
  }

  async function open(e) {
    opener = e?.currentTarget || document.activeElement;
    dlg.hidden = false;
    document.body.style.overflow = 'hidden';
    input.focus();
    try { await load(); } catch { results.textContent = 'Search could not load. Please try again.'; return; }
    if (input.value) render(input.value);
  }
  function close() {
    dlg.hidden = true;
    document.body.style.overflow = '';
    opener?.focus?.();
  }

  document.querySelectorAll('[data-search-open]').forEach((b) => b.addEventListener('click', open));
  dlg.querySelector('.search-close').addEventListener('click', close);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  dlg.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); results.querySelector('a')?.click(); });
  input.addEventListener('input', () => index && render(input.value));
  tips.querySelectorAll('button').forEach((b) => b.addEventListener('click', async () => { input.value = b.textContent; await load(); render(input.value); input.focus(); }));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !dlg.hidden) close();
    if (e.key === '/' && dlg.hidden && !/input|textarea|select/i.test(document.activeElement?.tagName || '')) { e.preventDefault(); open(); }
    if (!dlg.hidden && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      const links = [...results.querySelectorAll('a')];
      if (!links.length) return;
      e.preventDefault();
      const i = links.indexOf(document.activeElement);
      const next = e.key === 'ArrowDown' ? (i + 1) % links.length : i <= 0 ? -1 : i - 1;
      (next < 0 ? input : links[next]).focus();
    }
  });
})();
