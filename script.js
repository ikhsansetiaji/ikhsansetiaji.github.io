(function () {
  'use strict';

  var doc = document.documentElement;
  doc.classList.add('js');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Mobile menu ---------- */
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');

  function setMenu(open) {
    if (!toggle || !links) return;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    links.classList.toggle('is-open', open);
  }

  if (toggle && links) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Active nav link ---------- */
  var navAnchors = links ? links.querySelectorAll('a[href^="#"]') : [];
  var sectionMap = [];
  navAnchors.forEach(function (a) {
    var id = a.getAttribute('href').slice(1);
    var target = id === 'top' ? document.querySelector('.hero') : document.getElementById(id);
    if (target) sectionMap.push({ a: a, el: target });
  });

  if ('IntersectionObserver' in window && sectionMap.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        sectionMap.forEach(function (s) {
          s.a.classList.toggle('is-active', s.el === entry.target);
        });
      });
    }, { threshold: 0.45 });
    sectionMap.forEach(function (s) { spy.observe(s.el); });
  }

  /* ---------- Skills hover preview ---------- */
  var pTitle = document.getElementById('svcPreviewTitle');
  var pText = document.getElementById('svcPreviewText');
  document.querySelectorAll('.svc').forEach(function (item) {
    function show() {
      if (pTitle) pTitle.textContent = item.getAttribute('data-title') || '';
      if (pText) pText.textContent = item.getAttribute('data-text') || '';
    }
    item.addEventListener('mouseenter', show);
    item.addEventListener('focusin', show);
  });

  /* ---------- Contact form (opens the email app) ---------- */
  var form = document.getElementById('contactForm');
  var EMAIL = 'ahmadikhsansetiaji@gmail.com';

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name.value.trim();
      var from = form.elements.email.value.trim();
      var message = form.elements.message.value.trim();

      var subject = 'Portfolio message from ' + name;
      var body = message + '\n\n--\n' + name + '\n' + from;

      window.location.href = 'mailto:' + EMAIL +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
    });
  }
})();
