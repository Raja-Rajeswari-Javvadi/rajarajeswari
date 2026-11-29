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

  /* ---------- Enquiry form (FormSubmit, delivered to Raja's inbox) ---------- */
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
      [form.name, form.email, form.project_type, form.message].forEach(function (el) {
        var v = (el.value || '').trim();
        var bad = !v || (el === form.email && !emailRe.test(v));
        fieldOf(el).classList.toggle('invalid', bad);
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
      if (form._honey && form._honey.value) return; // bot
      if (!validate()) return;

      var data = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        project_type: form.project_type.value,
        budget: form.budget.value,
        message: form.message.value.trim(),
        _subject: 'New project enquiry: ' + form.project_type.value + ' (' + form.name.value.trim() + ')',
        _replyto: form.email.value.trim(),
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

  initReveal();
  initNav();
  initMenu();
  initCanvas();
  initForm();
  initYear();
})();
