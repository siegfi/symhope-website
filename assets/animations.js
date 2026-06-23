// 1. Nav shadow on scroll
(function () {
  var nav = document.querySelector('.nav');
  if (!nav) return;
  function tick() { nav.classList.toggle('nav--scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', tick, { passive: true });
  tick();
})();

// 2 + 4. Scroll fade-in + flow-step stagger
(function () {
  var SELECTORS = [
    '.service-card', '.app-card', '.why-item',
    '.siti-banner', '.flow-connector',
    '.service-detail-inner',
    '.about-text', '.info-card', '.repo-card',
    '.contact-form', '.contact-info'
  ];

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  function enqueue(el, delay) {
    var rect = el.getBoundingClientRect();
    // Skip elements already fully visible on load
    if (rect.bottom <= window.innerHeight) return;
    el.classList.add('fade-up');
    if (delay) el.style.transitionDelay = delay;
    io.observe(el);
  }

  document.querySelectorAll(SELECTORS.join(',')).forEach(function (el) {
    enqueue(el, null);
  });

  document.querySelectorAll('.flow-step').forEach(function (el, i) {
    enqueue(el, (i * 0.13) + 's');
  });
})();

// 3. Hero stats counter (numbers only — skips 全週期)
(function () {
  var stats = document.querySelectorAll('.hero-stat-num');
  if (!stats.length) return;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      var original = el.textContent.trim();
      var m = original.match(/^(\d+)(.*)/);
      if (!m) return;
      var target = parseInt(m[1], 10);
      var suffix = m[2];
      var start = performance.now();
      var dur = 900;
      function frame(now) {
        var p = Math.min((now - start) / dur, 1);
        var ease = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * ease) + suffix;
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
      io.unobserve(el);
    });
  }, { threshold: 0.8 });

  stats.forEach(function (el) { io.observe(el); });
})();
