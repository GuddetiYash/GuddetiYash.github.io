// Docs-site portfolio: sidebar drawer, scrollspy TOC, ⌘K search, copy buttons, feedback and motion.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Data blocks
  const tools = [['gitbook', 'GitBook'], ['robohelp', 'RoboHelp'], [null, 'DITA', 'DITA'], [null, 'OxygenXML', '&lt;/&gt;'], ['pendo', 'Pendo'], ['markdown', 'Markdown'], ['git', 'Git'], ['adobecc', 'Creative Cloud'], ['snagit', 'Snagit'], ['camtasia', 'Camtasia'], ['docusaurus', 'Docusaurus'], ['vscode', 'VS Code'], ['jira', 'Jira'], ['confluence', 'Confluence'], ['postman', 'Postman'], ['swagger', 'Swagger'], ['asciidoctor', 'AsciiDoc'], ['html5', 'HTML']];
  $('#toolList').innerHTML = tools.map(([f, n, t]) => `<div class="tool"><i>${f ? `<img src="assets/logos/${f}.svg" alt="">` : t}</i>${n}</div>`).join('');
  const talks = [
    ['IndiaFOSS 2026 · Bengaluru', '404: Empathy Not Found', null],
    ['DevConf.IN 2026 · Pune', 'Will AI Replace Writers? No, But It Will Replace Writers Who Don\'t Evolve &amp; Adapt', '9_N5_aTu5P8'],
    ['DevConf.IN 2026 · Pune', 'Cognitive A11y: Designing Neuroaccessible Docs for Neurodivergent Minds', 'XQ-hOq0UP2M'],
    ['DevConf.IN 2025 · Pune', 'No User Left Behind: Bridging Accessibility and Documentation', 'mVeOitKAd5Q'],
    ['DevConf.IN 2025 · Pune', 'Open Docs, Open Doors: Getting Started with Open Source Documentation', 'vXyLxQpw-1s']
  ];
  const play = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const mic = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0h-1.6a4.4 4.4 0 0 1-8.8 0zM11.2 18h1.6v3h-1.6z"/></svg>';
  $('#talkList').innerHTML = talks.map(([e, t, id]) => id
    ? `<a class="talk" href="https://youtu.be/${id}" target="_blank" rel="noopener"><span class="ico">${play}</span><span><span class="ev">${e}</span><b>${t}</b></span><span class="go">Watch on YouTube</span></a>`
    : `<div class="talk f"><span class="ico">${mic}</span><span><span class="ev">${e}</span><b>${t}</b></span><span class="go">Recording coming soon</span></div>`).join('');

  // Smooth scroll
  let lenis = null;
  if (window.gsap) gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis && window.gsap) {
    lenis = new Lenis({ autoRaf: false, anchors: { offset: -72 } });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const go = (hash) => {
    const el = $(hash);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -72 }); else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    history.replaceState(null, '', hash);
  };

  // Sidebar drawer
  const side = $('#side'), scrim = $('#scrim'), menu = $('#menu');
  const drawer = (open) => {
    side.classList.toggle('open', open); scrim.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
  };
  menu.addEventListener('click', () => drawer(!side.classList.contains('open')));
  scrim.addEventListener('click', () => drawer(false));
  $$('.side a').forEach((a) => a.addEventListener('click', () => drawer(false)));

  // TOC + scrollspy + breadcrumb + prev/next
  const secs = $$('.doc section[id]');
  const names = Object.fromEntries($$('.side a').map((a) => [a.getAttribute('href').slice(1), a.textContent]));
  const groups = {};
  let g = '';
  $$('.side > *').forEach((el) => { if (el.classList.contains('grp')) g = el.textContent; else groups[el.getAttribute('href').slice(1)] = g; });
  $('#tocList').innerHTML = secs.map((s) => `<a href="#${s.id}">${names[s.id]}</a>`).join('');
  const crumb = $('#crumb'), crumbGrp = $('.crumbs span').nextSibling;
  const prev = $('.pn a'), next = $('.pn .nx');
  const setActive = (id) => {
    $$('.side a, .toc a').forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + id));
    crumb.textContent = names[id];
    crumbGrp.textContent = ` ${groups[id]} `;
    const i = secs.findIndex((s) => s.id === id);
    const p = secs[Math.max(0, i - 1)], n = secs[Math.min(secs.length - 1, i + 1)];
    prev.href = '#' + p.id; prev.lastChild.textContent = names[p.id];
    next.href = '#' + n.id; next.lastChild.textContent = names[n.id];
  };
  if (window.ScrollTrigger) {
    secs.forEach((s) => ScrollTrigger.create({ trigger: s, start: 'top 40%', end: 'bottom 40%', onToggle: (st) => st.isActive && setActive(s.id) }));
  }
  setActive('intro');
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const h = a.getAttribute('href');
    if (h.length > 1 && $(h)) { e.preventDefault(); go(h); }
  }));

  // Version selector jumps to that release in the changelog
  $('#ver').addEventListener('change', (e) => {
    go('#experience');
    const v = e.target.value.slice(0, 4);
    const row = $$('.log > li').find((li) => $('.v', li).textContent === v);
    if (row && window.gsap) gsap.fromTo(row, { backgroundColor: '#f2f8c8' }, { backgroundColor: 'rgba(0,0,0,0)', duration: 1.6, delay: .6 });
  });

  // ⌘K search over headings, changelog lines and talks
  const index = [];
  secs.forEach((s) => {
    index.push({ t: names[s.id], d: groups[s.id], h: '#' + s.id });
    $$('h3, .log ul li, .tbl td:first-child, .talk b, .tool, dt', s).forEach((el) => {
      const text = el.textContent.replace(/^(Added|Improved|Experimental)/, '').trim();
      if (text) index.push({ t: text.length > 90 ? text.slice(0, 88) + '…' : text, d: names[s.id], h: '#' + s.id });
    });
  });
  const sm = $('#sm'), q = $('#q'), res = $('#res');
  let sel = 0, hits = [];
  const draw = () => {
    const v = q.value.trim().toLowerCase();
    hits = (v ? index.filter((x) => x.t.toLowerCase().includes(v) || x.d.toLowerCase().includes(v)) : index.filter((x) => x.t === names[x.h.slice(1)])).slice(0, 8);
    sel = Math.min(sel, Math.max(0, hits.length - 1));
    res.innerHTML = hits.length ? hits.map((x, i) => `<li><a href="${x.h}" class="${i === sel ? 'sel' : ''}">${x.t}<span>${x.d}</span></a></li>`).join('') : '<li class="none">No results. Try "release notes", "AI" or "GitBook"</li>';
  };
  const openS = () => { sm.hidden = false; q.value = ''; sel = 0; draw(); q.focus(); lenis && lenis.stop(); if (window.gsap && !reduce) gsap.from('.sm-box', { y: -8, opacity: 0, duration: .2, ease: 'power2.out' }); };
  const closeS = () => { sm.hidden = true; lenis && lenis.start(); };
  $('#openSearch').addEventListener('click', openS);
  sm.addEventListener('click', (e) => { if (e.target === sm) closeS(); });
  q.addEventListener('input', () => { sel = 0; draw(); });
  res.addEventListener('click', (e) => { const a = e.target.closest('a'); if (a) { e.preventDefault(); e.stopPropagation(); closeS(); go(a.getAttribute('href')); } });
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); sm.hidden ? openS() : closeS(); return; }
    if (e.key === '/' && sm.hidden && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); openS(); return; }
    if (sm.hidden) return;
    if (e.key === 'Escape') closeS();
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, hits.length - 1); draw(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); draw(); }
    if (e.key === 'Enter' && hits[sel]) { closeS(); go(hits[sel].h); }
  });

  // Copy buttons
  const toast = $('#toast');
  $$('.copy').forEach((b) => b.addEventListener('click', async () => {
    const text = b.dataset.copy === 'mail' ? $('#mail-txt').textContent : $('#skills-json').textContent;
    try { await navigator.clipboard.writeText(text); } catch (_) { /* clipboard may be blocked */ }
    b.textContent = 'Copied';
    toast.hidden = false;
    setTimeout(() => { b.textContent = 'Copy'; toast.hidden = true; }, 1400);
  }));

  // Was this helpful
  $$('.helpful button').forEach((b) => b.addEventListener('click', () => {
    $$('.helpful button').forEach((x) => x.classList.toggle('on', x === b));
    $('#thanks').hidden = false;
  }));

  // Motion
  if (!window.gsap || reduce) return;
  gsap.from('.hero-txt > *', { y: 16, opacity: 0, duration: .6, stagger: .08, ease: 'power3.out' });
  gsap.from('.pic', { y: 20, opacity: 0, duration: .8, delay: .2, ease: 'power3.out' });
  gsap.from('.side a, .side .grp', { x: -8, opacity: 0, duration: .4, stagger: .02, delay: .1, ease: 'power2.out' });
  $$('.stats b').forEach((b) => {
    const o = { v: 0 }, n = +b.dataset.n, p = b.dataset.p || '', s = b.dataset.s || '';
    gsap.to(o, { v: n, duration: 1.4, ease: 'power2.out', scrollTrigger: { trigger: b, start: 'top 90%', once: true }, onUpdate: () => { b.textContent = p + Math.round(o.v) + s; } });
  });
  ScrollTrigger.batch('.log > li, .steps li, .card, .tool, .talk, .tbl tr, .call, .code, .dl div', {
    start: 'top 92%', once: true,
    onEnter: (els) => gsap.from(els, { y: 14, opacity: 0, duration: .5, stagger: .05, ease: 'power2.out', overwrite: true })
  });
  $$('.bar em').forEach((em) => gsap.from(em, { scaleX: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: em, start: 'top 90%', once: true } }));
})();
