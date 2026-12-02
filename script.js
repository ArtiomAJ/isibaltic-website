(function () {
  'use strict';

  // Footer year + years in business (company founded 2008)
  var y = new Date().getFullYear();
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = y;
  var yearsEl = document.getElementById('years');
  var years = y - 2008;

  // Mobile menu
  var nav = document.getElementById('nav');
  var toggle = document.getElementById('nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); });
    });
  }

  // Services: sticky image follows the list item in view
  var items = document.querySelectorAll('.services__list li');
  var imgs = document.querySelectorAll('.services__frame img');
  var num = document.getElementById('svc-num');
  var name = document.getElementById('svc-name');
  function setActive(i) {
    imgs.forEach(function (im) { im.classList.toggle('is-active', +im.dataset.i === i); });
    if (num) num.textContent = ('0' + (i + 1)).slice(-2);
    if (name) name.textContent = items[i].dataset.name;
  }
  function onScroll() {
    var mid = window.innerHeight * 0.42, best = 0, bestD = Infinity;
    items.forEach(function (li, i) {
      var r = li.getBoundingClientRect();
      var d = Math.abs(r.top + 60 - mid);
      if (r.top < mid + 40 && d < bestD) { best = i; bestD = d; }
    });
    setActive(best);
  }
  if (items.length && window.matchMedia('(min-width: 810px)').matches) {
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // FAQ accordion
  document.querySelectorAll('.qa__q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var qa = btn.parentElement;
      var open = qa.classList.contains('is-open');
      document.querySelectorAll('.qa').forEach(function (o) {
        o.classList.remove('is-open');
        o.querySelector('.qa__q').setAttribute('aria-expanded', 'false');
      });
      if (!open) { qa.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  // Count-up for "N metų rinkoje"
  if (yearsEl) {
    yearsEl.textContent = years;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce && 'IntersectionObserver' in window) {
      var played = false;
      yearsEl.textContent = '0';
      new IntersectionObserver(function (es, obs) {
        es.forEach(function (e) {
          if (!e.isIntersecting || played) return;
          played = true; obs.disconnect();
          var t0 = performance.now(), dur = 1400;
          (function step(t) {
            var p = Math.min(1, (t - t0) / dur), eased = 1 - Math.pow(1 - p, 3);
            yearsEl.textContent = Math.round(years * eased);
            if (p < 1) requestAnimationFrame(step);
          })(t0);
        });
      }, { threshold: 0.4 }).observe(yearsEl);
    }
  }

  // Quote form: no backend on a static host, so open the visitor's mail client
  // with the request pre-filled. Swap for Formspree / a Pages Function if desired (see README).
  var form = document.getElementById('quote-form');
  var status = document.getElementById('form-status');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll('[required]').forEach(function (f) {
        var bad = !f.value.trim();
        f.classList.toggle('invalid', bad);
        if (bad) ok = false;
      });
      if (!ok) { status.hidden = false; status.textContent = 'Prašome užpildyti vardą ir telefoną.'; return; }
      var d = new FormData(form), lines = [];
      d.forEach(function (v, k) { if (String(v).trim()) lines.push(k + ': ' + v); });
      var url = 'mailto:info@isibaltic.lt?subject=' + encodeURIComponent('Užklausa pasiūlymui iš svetainės') +
        '&body=' + encodeURIComponent(lines.join('\n'));
      status.hidden = false;
      status.textContent = 'Atidarome jūsų el. pašto programą. Jei neatsidarė, rašykite info@isibaltic.lt arba skambinkite +370 640 89 999.';
      window.location.href = url;
    });
  }

  // Scroll reveal
  var rev = document.querySelectorAll('.about__body, .about__img, .head, .reason, .panel, .faq__list, .contact__card, .form, .stat');
  rev.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    rev.forEach(function (el) { io.observe(el); });
  } else { rev.forEach(function (el) { el.classList.add('is-in'); }); }
})();
