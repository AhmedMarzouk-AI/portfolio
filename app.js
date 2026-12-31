/* Ahmed Marzouk — portfolio interactions */

(function () {
  'use strict';

  root_init();
  function root_init(){ document.documentElement.classList.add('js'); }

  /* ── theme ───────────────────────────────────────── */
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem('am-theme'); } catch (e) {}
  if (stored === 'light') root.classList.add('light');

  var toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var light = root.classList.toggle('light');
      try { localStorage.setItem('am-theme', light ? 'light' : 'dark'); } catch (e) {}
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', light ? '#F2F2EE' : '#0A0B0D');
    });
  }

  /* ── stack layers ────────────────────────────────── */
  var layers = Array.prototype.slice.call(document.querySelectorAll('.layer'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.layer-panel'));
  layers.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var i = btn.getAttribute('data-layer');
      layers.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      panels.forEach(function (p) {
        p.classList.toggle('is-active', p.getAttribute('data-panel') === i);
      });
    });
  });

  /* ── current section in nav ──────────────────────── */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var targets = navLinks.map(function (a) {
    return document.querySelector(a.getAttribute('href'));
  });
  function markCurrent() {
    var pos = window.scrollY + window.innerHeight * 0.32;
    var idx = -1;
    targets.forEach(function (t, i) {
      if (t && t.offsetTop <= pos) idx = i;
    });
    navLinks.forEach(function (a, i) { a.classList.toggle('is-current', i === idx); });
  }

  /* ── back to top ─────────────────────────────────── */
  var toTop = document.getElementById('totop');
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── reveal on scroll ────────────────────────────── */
  var revealables = document.querySelectorAll(
    '.section-head, .stat-card, .stat-wide, .feature, .panel, .project, .project-more, .layer, .layer-panels, .log-year, .contact-inner'
  );
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    Array.prototype.forEach.call(revealables, function (el) {
      el.classList.add('reveal');
      io.observe(el);
    });
    /* safety net: nothing stays hidden if the observer never fires */
    window.setTimeout(function () {
      Array.prototype.forEach.call(document.querySelectorAll('.reveal:not(.in)'), function (el) {
        el.classList.add('in');
      });
    }, 1400);
  } else {
    Array.prototype.forEach.call(revealables, function (el) { el.classList.add('in'); });
  }

  /* ── scroll listener ─────────────────────────────── */
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      markCurrent();
      if (toTop) toTop.classList.toggle('show', window.scrollY > 900);
      ticking = false;
    });
  }, { passive: true });

  markCurrent();
})();
