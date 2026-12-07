/* Raja Rajeswari Javvadi — site interactions
   Small, dependency-free modules. Everything degrades gracefully:
   content is visible without JS, and motion respects reduced-motion. */
(function () {
  'use strict';

  var doc = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FORM_ENDPOINT = 'https://formsubmit.co/ajax/rajarajeswarijavvadi@gmail.com';

  /* ---------- Navigation: scrolled state, active link, floating WhatsApp ---------- */
  function initNav() {
    var nav = document.getElementById('nav');
    var wa = document.getElementById('waFloat');
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
    var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });

    function update() {
      var y = window.scrollY || doc.scrollTop;
      nav.classList.toggle('scrolled', y > 8);
      if (wa) wa.classList.toggle('show', y > window.innerHeight * 0.8);

      var current = 0;
      targets.forEach(function (el, i) { if (el && el.getBoundingClientRect().top <= 160) current = i; });
      if (window.innerHeight + y >= doc.scrollHeight - 4) current = targets.length - 1;
      links.forEach(function (a, i) { a.classList.toggle('active', i === current); });
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ---------- Mobile menu ---------- */
  function initMenu() {
    var btn = document.getElementById('menuBtn');
    var menu = document.getElementById('mobileMenu');
    if (!btn || !menu) return;

    function set(open) {
      menu.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      btn.innerHTML = '<svg><use href="#' + (open ? 'i-x' : 'i-menu') + '"/></svg>';
      document.body.style.overflow = open ? 'hidden' : '';
    }
    btn.addEventListener('click', function () { set(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 920) set(false); });
  }

  /* ---------- Scroll reveal (only elements below the fold wait) ---------- */
  function initReveal() {
    doc.classList.add('js');
    var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    var process = document.getElementById('processSteps');

    function showAll() {
      items.forEach(function (el) { el.classList.add('in'); });
      if (process) process.classList.add('in');
    }
    if (reduceMotion || !('IntersectionObserver' in window)) { showAll(); return; }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

    items.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in');
      else io.observe(el);
    });
    // Safety net so nothing stays hidden (e.g. when printing or in odd viewports)
    setTimeout(showAll, 5000);
  }

  /* ---------- Hero background: a calm, waving field of points ---------- */
  function initCanvas() {
    var canvas = document.getElementById('heroCanvas');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = 0, h = 0, cols = 0, rows = 0, gap = 34;
    var running = false, raf = 0, t = 0;
    var mouse = { x: -9999, y: -9999 };

    function resize() {
      var r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gap = w < 640 ? 28 : 34;
      cols = Math.ceil(w / gap) + 1; rows = Math.ceil(h / gap) + 1;
      draw();
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < cols; i++) {
        for (var j = 0; j < rows; j++) {
          var x = i * gap, y = j * gap;
          var wave = Math.sin(i * 0.22 + t * 0.9) * Math.cos(j * 0.28 - t * 0.6);
          var dx = x - mouse.x, dy = y - mouse.y;
          var near = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 220);
          // fade out toward the left/bottom so text stays crisp
          var fade = Math.min(1, x / (w * 0.9)) * Math.max(0, 1 - y / (h * 1.05));
          var a = (0.05 + 0.16 * (wave + 1) / 2 + near * 0.45) * fade;
          if (a < 0.015) continue;
          var size = 0.8 + (wave + 1) * 0.45 + near * 1.6;
          ctx.fillStyle = near > 0.05 ? 'rgba(179,163,247,' + a.toFixed(3) + ')' : 'rgba(242,240,234,' + a.toFixed(3) + ')';
          ctx.beginPath();
          ctx.arc(x, y + wave * 4, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function loop() {
      t += 0.012;
      draw();
      raf = requestAnimationFrame(loop);
    }
    function start() { if (!running && !reduceMotion) { running = true; raf = requestAnimationFrame(loop); } }
    function stop() { running = false; cancelAnimationFrame(raf); }

    window.addEventListener('resize', resize);
    canvas.parentElement.addEventListener('pointermove', function (e) {
      var r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      if (reduceMotion) draw();
    });
    canvas.parentElement.addEventListener('pointerleave', function () { mouse.x = mouse.y = -9999; if (reduceMotion) draw(); });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { e[0].isIntersecting ? start() : stop(); }).observe(canvas);
    } else { start(); }
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
    resize();
  }

  /* ---------- Enquiry form (FormSubmit, delivered to Raja Rajeswari's inbox) ---------- */
  function initForm() {
    var form = document.getElementById('enquiryForm');
    if (!form) return;
    var status = document.getElementById('formStatus');
    var btn = document.getElementById('submitBtn');
    var btnHTML = btn.innerHTML;
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function fieldOf(el) { return el.closest('.field'); }
    function validate() {
      var ok = true;
      var nameField = form.elements.namedItem('name');
      var emailField = form.elements.namedItem('email');
      var messageField = form.elements.namedItem('message');
      var projectField = form.elements.namedItem('project_type');
      [nameField, emailField, projectField, messageField].forEach(function (el) {
        if (!el) { ok = false; return; }
        var v = (el.value || '').trim();
        var bad = !v || (el === emailField && !emailRe.test(v));
        var field = fieldOf(el);
        if (field) field.classList.toggle('invalid', bad);
        if (bad && ok) { el.focus(); ok = false; }
      });
      return ok;
    }
    ['input', 'change'].forEach(function (ev) {
      form.addEventListener(ev, function (e) {
        var f = e.target.closest && e.target.closest('.field');
        if (f && f.classList.contains('invalid')) f.classList.remove('invalid');
      });
    });

    function show(type, html) {
      status.className = 'form-status show ' + type;
      status.innerHTML = html;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.className = 'form-status';
      var honeyField = form.elements.namedItem('_honey');
      if (honeyField && honeyField.value) return; // bot
      if (!validate()) return;

      var data = {
        name: form.elements.namedItem('name').value.trim(),
        email: form.elements.namedItem('email').value.trim(),
        project_type: form.elements.namedItem('project_type').value,
        budget: form.elements.namedItem('budget').value,
        message: form.elements.namedItem('message').value.trim(),
        _subject: 'New project enquiry: ' + form.elements.namedItem('project_type').value + ' (' + form.elements.namedItem('name').value.trim() + ')',
        _replyto: form.elements.namedItem('email').value.trim(),
        _template: 'table',
        _captcha: 'false'
      };

      btn.disabled = true;
      btn.textContent = 'Sending…';

      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      })
        .then(function (res) { return res.json().catch(function () { return {}; }).then(function (j) { return { ok: res.ok, body: j }; }); })
        .then(function (r) {
          var success = r.ok && (r.body.success === true || r.body.success === 'true');
          if (success) {
            form.reset();
            show('ok', '<strong>Thank you, your message has been sent.</strong> I\'ll reply to ' + escapeHTML(data.email) + ' within 24 hours.');
          } else {
            throw new Error((r.body && r.body.message) || 'Request failed');
          }
        })
        .catch(function () {
          show('err', 'Your message couldn\'t be sent right now. Please email me at <a href="mailto:rajarajeswarijavvadi@gmail.com">rajarajeswarijavvadi@gmail.com</a> or <a href="https://wa.me/919912577123" target="_blank" rel="noopener">message me on WhatsApp</a>.');
        })
        .then(function () { btn.disabled = false; btn.innerHTML = btnHTML; });
    });
  }

  function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }

  function initYear() {
    var y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
  }


  /* ---------- Toast ---------- */
  var toastTimer;
  function toast(msg) {
    var t = document.getElementById('toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }
  function copyText(text, msg) {
    function ok() { toast(msg || 'Copied'); }
    function fb() {
      var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); ok(); } catch (e) { toast('Press Ctrl+C to copy'); }
      document.body.removeChild(ta);
    }
    try { navigator.clipboard.writeText(text).then(ok, fb); } catch (e) { fb(); }
  }

  /* ---------- Work filter ---------- */
  function initFilter() {
    var btns = document.querySelectorAll('.chip-btn');
    var cases = document.querySelectorAll('.case');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-filter');
        btns.forEach(function (x) { var on = x === b; x.classList.toggle('active', on); x.setAttribute('aria-pressed', on); });
        cases.forEach(function (c) {
          var show = f === 'all' || c.getAttribute('data-cat').split(' ').indexOf(f) > -1;
          c.hidden = !show;
          if (show) {
            c.querySelectorAll('.reveal').forEach(function (r) { r.classList.add('in'); });
            c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop');
          }
        });
      });
    });
  }

  /* ---------- Brief builder ---------- */
  function initBrief() {
    var form = document.getElementById('briefForm'); if (!form) return;
    var out = document.getElementById('briefText'), wa = document.getElementById('briefWa');
    var text = '';
    function val(name) { var e = form.querySelector('input[name="' + name + '"]:checked'); return e ? e.value : ''; }
    function build() {
      var feats = Array.prototype.map.call(form.querySelectorAll('input[name="feat"]:checked'), function (e) { return e.value; });
      var idea = form.idea.value.trim();
      text = 'Hi Raja Rajeswari, I\'d like to discuss a project.\n\n' +
        'Project: ' + val('type') + '\n' +
        'Includes: ' + (feats.length ? feats.join(', ') : 'Not sure yet') + '\n' +
        'Stage: ' + val('stage') + '\n' +
        'Timeline: ' + val('time') + (idea ? '\n\nIdea: ' + idea : '');
      out.textContent = text;
      wa.href = 'https://wa.me/919912577123?text=' + encodeURIComponent(text);
    }
    form.addEventListener('input', build); form.addEventListener('change', build); build();
    document.getElementById('briefCopy').addEventListener('click', function () { copyText(text, 'Brief copied'); });
    document.getElementById('briefUse').addEventListener('click', function () {
      var f = document.getElementById('enquiryForm'), sel = f.elements.namedItem('project_type'), t = val('type');
      Array.prototype.forEach.call(sel.options, function (o) { if (o.text === t) sel.value = o.value || o.text; });
      f.elements.namedItem('message').value = text.replace('Hi Raja Rajeswari, I\'d like to discuss a project.\n\n', '');
      fieldOf(sel).classList.remove('invalid'); fieldOf(f.elements.namedItem('message')).classList.remove('invalid');
      document.getElementById('contact').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      toast('Brief added to the form. Add your name and email.');
      setTimeout(function () { f.elements.namedItem('name').focus({ preventScroll: true }); }, 700);
    });
  }
  function fieldOf(el) { return el.closest('.field'); }

  /* ---------- Contact extras: IST clock, copy email ---------- */
  function initContactExtras() {
    var c = document.getElementById('istClock');
    function tick() {
      try { c.textContent = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true }) + ' IST'; } catch (e) { c.textContent = 'IST'; }
    }
    if (c) { tick(); setInterval(tick, 20000); }
    var b = document.getElementById('copyEmail');
    if (b) b.addEventListener('click', function () { copyText('rajarajeswarijavvadi@gmail.com', 'Email copied'); });
  }

  /* ---------- Scroll progress + magnetic buttons ---------- */
  function initPolish() {
    var bar = document.createElement('div'); bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
    window.addEventListener('scroll', function () {
      var max = doc.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
    }, { passive: true });
    if (reduceMotion || !window.matchMedia('(hover: hover)').matches) return;
    document.querySelectorAll('.btn-primary').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.12) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.2) + 'px)';
      });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }


  /* ---------- Motion: hero word reveal, stagger, parallax, tilt ---------- */
  function initMotion() {
    if (reduceMotion) return;
    // Headline: words rise one by one
    var h1 = document.querySelector('.hero h1');
    if (h1) {
      var i = 0;
      (function split(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (n) {
          if (n.nodeType === 3) {
            var frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(function (t) {
              if (!t) return;
              if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(' ')); return; }
              var w = document.createElement('span'); w.className = 'w';
              var s = document.createElement('span'); s.textContent = t;
              s.style.transitionDelay = (0.15 + i++ * 0.07) + 's';
              w.appendChild(s); frag.appendChild(w);
            });
            node.replaceChild(frag, n);
          } else if (n.nodeType === 1) { split(n); }
        });
      })(h1);
      h1.classList.add('split');
      requestAnimationFrame(function () { requestAnimationFrame(function () { h1.classList.add('go'); }); });
    }
    // Stagger siblings in grids
    ['.services', '.cases', '.steps', '.expertise-grid', '.about-grid'].forEach(function (sel) {
      var p = document.querySelector(sel);
      if (!p) return;
      Array.prototype.slice.call(p.children).forEach(function (c, k) { c.style.transitionDelay = (k * 0.09) + 's'; });
    });
    // Hero portrait parallax + card tilt (fine pointers only)
    var fig = document.querySelector('.portrait figure');
    var canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
    if (fig && canHover) {
      var hero = document.querySelector('.hero');
      hero.addEventListener('mousemove', function (e) {
        var r = hero.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        fig.style.transform = 'perspective(900px) rotateY(' + (x * 6) + 'deg) rotateX(' + (-y * 6) + 'deg) translateY(' + (-y * 6) + 'px)';
      });
      hero.addEventListener('mouseleave', function () { fig.style.transform = ''; });
    }
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY || 0;
        if (fig && y < 900) fig.parentNode.style.transform = 'translateY(' + (y * 0.06) + 'px)';
        ticking = false;
      });
    }, { passive: true });

    // Subtle pointer spotlight and 3D lift for desktop cards only.
    if (canHover) {
      var cards = document.querySelectorAll('.service, .case, .form-card, .brief-out, .step');
      cards.forEach(function (card) {
        card.addEventListener('pointermove', function (e) {
          var r = card.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width;
          var y = (e.clientY - r.top) / r.height;
          card.style.setProperty('--mx', (x * 100) + '%');
          card.style.setProperty('--my', (y * 100) + '%');
          if (card.classList.contains('case') || card.classList.contains('form-card') || card.classList.contains('brief-out')) {
            card.style.transform = 'perspective(1100px) rotateX(' + ((.5 - y) * 2.2) + 'deg) rotateY(' + ((x - .5) * 2.2) + 'deg) translateY(-3px)';
          }
        });
        card.addEventListener('pointerleave', function () { card.style.transform = ''; });
      });
    }
  }

  initReveal();
  initMotion();
  initFilter();
  initBrief();
  initContactExtras();
  initPolish();
  initNav();
  initMenu();
  initCanvas();
  initForm();
  initYear();
})();
