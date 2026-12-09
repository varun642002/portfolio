/* Premium upgrade layer: nav, 3D hero, case studies, gallery filter, contact form */
(function () {
  'use strict';
  var D = window.PORTFOLIO_DATA || { cases: [], gallery: [], filters: [] };
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc = function (x) { return String(x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* heading hierarchy: card titles sit under section h2s */
  $$('main h4').forEach(function (h) { h.setAttribute('role', 'heading'); h.setAttribute('aria-level', '3'); });

  /* ---------- navigation ---------- */
  var nav = $('nav'), btn = $('#navbtn'), drawer = $('#drawer');
  function setDrawer(open) {
    if (!btn || !drawer) return;
    drawer.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) { var a = $('a', drawer); a && a.focus(); } else btn.focus({ preventScroll: true });
  }
  if (btn && drawer) {
    btn.addEventListener('click', function () { setDrawer(btn.getAttribute('aria-expanded') !== 'true'); });
    $$('a', drawer).forEach(function (a) { a.addEventListener('click', function () { setDrawer(false); }); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer.classList.contains('open')) setDrawer(false); });
    addEventListener('resize', function () { if (innerWidth > 1060 && drawer.classList.contains('open')) setDrawer(false); });
  }
  addEventListener('scroll', function () { nav && nav.classList.toggle('compact', scrollY > 80); }, { passive: true });
  var ids = ['top', 'about', 'projects', 'experience', 'skills', 'achievements', 'contact'];
  var secs = ids.map(function (i) { return document.getElementById(i); }).filter(Boolean);
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        $$('nav .links a, #drawer a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + id); a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(function (s) { io.observe(s); });
  }

  /* ---------- 3D hero (Three.js, lazy, with static fallback) ---------- */
  function webgl() { try { var c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl'))); } catch (e) { return false; } }
  function initHero() {
    var hero = $('.hero'), cv = $('#gl3d');
    if (!hero || !cv || reduce || !webgl() || typeof THREE === 'undefined') return;
    var mobile = innerWidth < 760;
    var R;
    try { R = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: !mobile, powerPreference: 'low-power' }); } catch (e) { return; }
    R.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2));
    var scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(55, 1, .1, 100); cam.position.z = 9;
    var group = new THREE.Group(); scene.add(group);
    var ORANGE = 0xFF6B00;
    /* particles */
    var N = mobile ? 650 : 1500, pos = new Float32Array(N * 3), i;
    for (i = 0; i < N; i++) {
      var r = 4 + Math.random() * 9, t = Math.random() * Math.PI * 2, p = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(p) * Math.cos(t); pos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t) * .7; pos[i * 3 + 2] = r * Math.cos(p) - 2;
    }
    var pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    var pm = new THREE.PointsMaterial({ color: ORANGE, size: mobile ? .045 : .05, transparent: true, opacity: .75, depthWrite: false, blending: THREE.AdditiveBlending });
    var pts = new THREE.Points(pg, pm); group.add(pts);
    /* geometric objects */
    var wire = function (g, c, o) { var m = new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: o })); return m; };
    var ico = wire(new THREE.IcosahedronGeometry(1.7, 1), ORANGE, .85); ico.position.set(3.6, .4, 0); group.add(ico);
    var oct = wire(new THREE.OctahedronGeometry(.9, 0), 0xffffff, .35); oct.position.set(-4.6, 1.8, -1.5); group.add(oct);
    var tor = wire(new THREE.TorusGeometry(1.2, .32, 10, 28), ORANGE, .45); tor.position.set(-3.2, -2.1, -.5); group.add(tor);
    var box = wire(new THREE.BoxGeometry(1, 1, 1), 0xffffff, .3); box.position.set(5.6, -2.4, -2); group.add(box);
    var mx = 0, my = 0, tx = 0, ty = 0, W = 1, H = 1;
    function size() { var b = hero.getBoundingClientRect(); W = Math.max(1, b.width); H = Math.max(1, b.height); R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); ico.position.x = W < 760 ? 1.4 : 3.6; ico.position.y = W < 760 ? 2.4 : .4; }
    size(); addEventListener('resize', size);
    function move(e) { var b = hero.getBoundingClientRect(); tx = ((e.clientX - b.left) / b.width - .5) * 2; ty = ((e.clientY - b.top) / b.height - .5) * 2; }
    if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', move, { passive: true });
    var visible = true, raf = 0, last = performance.now();
    function frame(now) {
      raf = requestAnimationFrame(frame);
      var dt = Math.min(.05, (now - last) / 1000); last = now;
      mx += (tx - mx) * 3 * dt; my += (ty - my) * 3 * dt;
      group.rotation.y = mx * .25 + now * .00005; group.rotation.x = my * .12;
      ico.rotation.x += dt * .25; ico.rotation.y += dt * .3;
      oct.rotation.y += dt * .5; oct.rotation.z += dt * .2;
      tor.rotation.x += dt * .35; tor.rotation.y += dt * .2;
      box.rotation.x += dt * .3; box.rotation.y += dt * .4;
      cam.position.x = mx * .6; cam.position.y = -my * .4; cam.lookAt(0, 0, 0);
      R.render(scene, cam);
    }
    function start() { if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    function stop() { cancelAnimationFrame(raf); raf = 0; }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; visible ? start() : stop(); }).observe(hero);
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); stop(); hero.classList.remove('gl-on'); cv.classList.remove('on'); });
    cv.classList.add('on'); hero.classList.add('gl-on'); start();
  }
  function loadThree() {
    if (reduce || !webgl()) return;
    var s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'; s.async = true;
    s.onload = initHero; s.onerror = function () { /* static hero stays */ };
    document.head.appendChild(s);
  }
  /* desktop only; wait for first interaction or 4s so it never blocks first paint */
  if (innerWidth >= 900) {
    var started = false, go = function () { if (started) return; started = true; removeEventListener('pointermove', go); removeEventListener('scroll', go); loadThree(); };
    addEventListener('pointermove', go, { passive: true }); addEventListener('scroll', go, { passive: true }); setTimeout(go, 4000);
  }

  /* ---------- case-study strip + modal ---------- */
  var strip = $('#cstrip'), modal = $('#cs'), lastFocus = null;
  if (strip) {
    strip.innerHTML = D.cases.map(function (c, i) {
      return '<button class="cbtn" data-i="' + i + '" aria-haspopup="dialog"><small>0' + (i + 1) + ' · ' + esc(c.status) + '</small><b>' + esc(c.title) + '</b><span>Read case study →</span></button>';
    }).join('');
    strip.addEventListener('click', function (e) { var b = e.target.closest('.cbtn'); if (b) openCase(+b.dataset.i, b); });
  }
  function sec(h, body, wide) { return '<div class="cs-sec' + (wide ? ' wide' : '') + '"><h5>' + h + '</h5>' + body + '</div>'; }
  function list(a) { return '<ul>' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
  function openCase(i, from) {
    var c = D.cases[i]; if (!c || !modal) return;
    lastFocus = from || document.activeElement;
    var h = '<div class="cs-panel" role="document"><button class="cs-x" aria-label="Close case study">✕</button>' +
      '<div class="cs-cat">' + esc(c.cat) + '</div><h3 id="cs-title">' + esc(c.title) + '</h3><p class="cs-sum">' + esc(c.summary) + '</p>' +
      '<div class="cs-meta"><span class="pill st">' + esc(c.status) + '</span>' + c.stack.map(function (s) { return '<span class="pill">' + esc(s) + '</span>'; }).join('') + '</div>' +
      '<div class="cs-grid">' +
      sec('1 · Overview', '<p>' + esc(c.summary) + '</p>') + sec('2 · Problem', '<p>' + esc(c.problem) + '</p>') +
      sec('3 · Target users', '<p>' + esc(c.users) + '</p>') + sec('4 · Research &amp; planning', '<p>' + esc(c.research) + '</p>') +
      sec('5 · System architecture', '<div class="cs-arch">' + c.arch.map(function (a) { return '<span>' + esc(a) + '</span>'; }).join('<i>→</i>') + '</div>', true) +
      sec('6 · Technical implementation', '<p>' + esc(c.impl) + '</p>', true) +
      sec('7 · Key features', list(c.features)) + sec('8 · Challenges &amp; decisions', '<p>' + esc(c.challenges) + '</p>') +
      sec('9 · Results &amp; evidence', list(c.results), true) +
      (c.shots && c.shots.length ? sec('10 · Screenshots', '<div class="cs-shots">' + c.shots.map(function (s) { return '<img loading="lazy" src="' + esc(s) + '" alt="' + esc(c.title) + ' screenshot">'; }).join('') + '</div>', true) : sec('10 · Screenshots', '<p>Screenshots are shown in the project chapter above.</p>', true)) +
      sec('11 · Technology stack', list(c.stack), true) + '</div>' +
      '<div class="cs-links">' + (c.demo ? '<a class="btn fire sm" href="' + esc(c.demo) + '" target="_blank" rel="noopener">Live demo ↗</a>' : '') + (c.repo ? '<a class="btn sm" href="' + esc(c.repo) + '" target="_blank" rel="noopener">Repository ↗</a>' : '') + '</div>' +
      (c.note ? '<p class="cs-note">' + esc(c.note) + '</p>' : '') + '</div>';
    modal.innerHTML = h; modal.classList.add('on'); modal.setAttribute('aria-hidden', 'false'); modal.scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
    $('.cs-x', modal).focus();
  }
  function closeCase() {
    if (!modal || !modal.classList.contains('on')) return;
    modal.classList.remove('on'); modal.setAttribute('aria-hidden', 'true'); modal.innerHTML = '';
    document.documentElement.style.overflow = '';
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  }
  if (modal) {
    modal.addEventListener('click', function (e) { if (e.target === modal || e.target.closest('.cs-x')) closeCase(); });
    addEventListener('keydown', function (e) {
      if (!modal.classList.contains('on')) return;
      if (e.key === 'Escape') closeCase();
      if (e.key === 'Tab') { var f = $$('button,a[href]', modal); if (!f.length) return; var a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    });
  }

  /* ---------- filterable gallery ---------- */
  var track = $('#htrack'), fbar = $('#filters');
  if (track && fbar) {
    var cards = $$('.wcard', track);
    cards.forEach(function (c, i) {
      var g = D.gallery[i]; if (!g) return;
      c.dataset.cats = g.cats.join(' ');
      var b = document.createElement('span'); b.className = 'stat-badge'; b.textContent = g.status; c.appendChild(b);
    });
    var used = {}; cards.forEach(function (c) { (c.dataset.cats || '').split(' ').forEach(function (k) { used[k] = 1; }); });
    var fl = D.filters.filter(function (f) { return f[0] === 'all' || used[f[0]]; });
    fbar.innerHTML = fl.map(function (f, i) { return '<button type="button" data-f="' + f[0] + '" aria-pressed="' + (i === 0) + '">' + esc(f[1]) + '</button>'; }).join('');
    fbar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      $$('button', fbar).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      var f = b.dataset.f, n = 0;
      cards.forEach(function (c) { var show = f === 'all' || (c.dataset.cats || '').split(' ').indexOf(f) > -1; c.hidden = !show; if (show) n++; });
      var live = $('#fcount-live'); if (live) live.textContent = n + ' project' + (n === 1 ? '' : 's') + ' shown';
      window.ScrollTrigger && ScrollTrigger.refresh();
    });
  }

  /* ---------- contact form (validated, mailto fallback — no backend) ---------- */
  var form = $('#cform');
  if (form) {
    var status = $('#cstatus');
    var TO = 'varunaadithiya@gmail.com';
    function say(t, k) { status.textContent = t; status.className = k || ''; }
    function fail(el, msg) { el.setAttribute('aria-invalid', 'true'); var s = el.parentNode.querySelector('.err'); if (s) s.textContent = msg; }
    function clear() { $$('[aria-invalid]', form).forEach(function (x) { x.removeAttribute('aria-invalid'); }); $$('.err', form).forEach(function (x) { x.textContent = ''; }); }
    form.addEventListener('submit', function (e) {
      e.preventDefault(); clear(); say('');
      if ($('.hp', form).value) return; /* honeypot */
      var n = form.elements.name, m = form.elements.email, t = form.elements.topic, b = form.elements.message, ok = true;
      if (n.value.trim().length < 2) { fail(n, 'Please enter your name.'); ok = false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.value.trim())) { fail(m, 'Enter a valid email address.'); ok = false; }
      if (b.value.trim().length < 10) { fail(b, 'Write at least a short message (10+ characters).'); ok = false; }
      if (!ok) { say('Please fix the highlighted fields.', 'bad'); var first = $('[aria-invalid]', form); first && first.focus(); return; }
      var subj = '[Portfolio] ' + t.value + ' — ' + n.value.trim();
      var body = b.value.trim() + '\n\n— ' + n.value.trim() + ' (' + m.value.trim() + ')';
      var href = 'mailto:' + TO + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body);
      say('Opening your email app… If nothing opens, write to ' + TO + ' directly.', 'ok');
      location.href = href;
    });
  }


  /* ---------- optional ambient sound (off by default) ---------- */
  var sb = $('#snd'), ac = null, nodes = null;
  if (sb) sb.addEventListener('click', function () {
    var on = sb.getAttribute('aria-pressed') !== 'true';
    try {
      if (on) {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        if (!nodes) {
          var g = ac.createGain(); g.gain.value = 0; g.connect(ac.destination);
          var o1 = ac.createOscillator(), o2 = ac.createOscillator(); o1.type = 'sine'; o2.type = 'sine'; o1.frequency.value = 110; o2.frequency.value = 164.8;
          o1.connect(g); o2.connect(g); o1.start(); o2.start(); nodes = { g: g, o: [o1, o2] };
        }
        ac.resume(); nodes.g.gain.linearRampToValueAtTime(.04, ac.currentTime + 1.2);
      } else if (nodes) { nodes.g.gain.linearRampToValueAtTime(0, ac.currentTime + .6); }
    } catch (e) { return; }
    sb.setAttribute('aria-pressed', on ? 'true' : 'false'); sb.setAttribute('aria-label', 'Toggle ambient sound (' + (on ? 'on' : 'off') + ')'); $('span', sb).textContent = on ? 'Sound on' : 'Sound off';
  });

  /* ---------- mark loaded for CSS hooks ---------- */
  document.documentElement.classList.add('premium');
})();
