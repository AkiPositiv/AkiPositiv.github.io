(function () {
  'use strict';

  var overlay = document.getElementById('train-overlay');
  var wrapper = document.querySelector('.page-wrapper');

  // ── 1. Train — Enter ─────────────────────────────────────────────────────
  if (overlay && sessionStorage.getItem('train-enter')) {
    sessionStorage.removeItem('train-enter');
    overlay.classList.add('entering');
    if (wrapper) wrapper.classList.add('page-slide-in');
  }

  // ── 2. Train — Exit ──────────────────────────────────────────────────────
  document.querySelectorAll('a[href]').forEach(function (link) {
    var href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') ||
        href.startsWith('tel:') || href.startsWith('http') || link.target === '_blank') return;
    link.addEventListener('click', function (e) {
      e.preventDefault();
      sessionStorage.setItem('train-enter', '1');
      if (overlay) overlay.classList.add('exiting');
      setTimeout(function () { window.location.href = href; }, 420);
    });
  });

  // ── 3. Scroll reveal — .reveal (scale+fade) ───────────────────────────────
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var siblings = Array.from(entry.target.parentElement.children)
        .filter(function (el) { return el.classList.contains('reveal'); });
      var idx = siblings.indexOf(entry.target);
      entry.target.style.transitionDelay = (idx * 0.1) + 's';
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { revealObserver.observe(el); });

  // ── 4. Scroll reveal — .curtain-scroll ───────────────────────────────────
  var curtainObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var siblings = Array.from(entry.target.parentElement.children)
        .filter(function (el) { return el.classList.contains('curtain-scroll'); });
      var idx = siblings.indexOf(entry.target);
      entry.target.style.transitionDelay = (idx * 0.15) + 's';
      entry.target.classList.add('curtain-visible');
      curtainObserver.unobserve(entry.target);
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.curtain-scroll').forEach(function (el) { curtainObserver.observe(el); });

  // ── 5. Counters ───────────────────────────────────────────────────────────
  var counters = document.querySelectorAll('.stat-number[data-target]');
  if (counters.length) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseInt(el.getAttribute('data-target'), 10);
        var suffix = el.getAttribute('data-suffix') || '';
        var duration = 1200;
        var startTime = performance.now();
        function tick(now) {
          var progress = Math.min((now - startTime) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(eased * target) + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { counterObserver.observe(el); });
  }

  // ── 6. Reading progress bar (injected dynamically) ────────────────────────
  var progressBar = document.createElement('div');
  progressBar.className = 'reading-progress';
  document.body.appendChild(progressBar);

  // ── 7. Back-to-top button (injected dynamically) ──────────────────────────
  var backToTop = document.createElement('a');
  backToTop.className = 'back-to-top';
  backToTop.href = '#';
  backToTop.setAttribute('aria-label', 'Наверх');
  backToTop.innerHTML = '<i class="fas fa-chevron-up"></i>';
  backToTop.addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.body.appendChild(backToTop);

  // ── 8. Scroll handler (progress + back-to-top + scroll-indicator) ─────────
  var scrollIndicator = document.getElementById('scroll-indicator');
  window.addEventListener('scroll', function () {
    var scrollY = window.scrollY;
    var docH = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (docH > 0 ? (scrollY / docH) * 100 : 0) + '%';
    backToTop.classList.toggle('visible', scrollY > 300);
    if (scrollIndicator && scrollY > 60) scrollIndicator.classList.add('hidden');
  }, { passive: true });

  // ── 9. Project filter buttons ─────────────────────────────────────────────
  var filterBtns = document.querySelectorAll('.filter-btn');
  if (filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var filter = btn.getAttribute('data-filter');
        document.querySelectorAll('.project-card').forEach(function (card) {
          if (filter === 'all') {
            card.classList.remove('filtered-out');
          } else {
            var tags = Array.from(card.querySelectorAll('.tag'))
              .map(function (t) { return t.textContent.trim(); });
            card.classList.toggle('filtered-out',
              !tags.some(function (t) { return t.indexOf(filter) !== -1; }));
          }
        });
      });
    });
  }

  // ── 10. Copy to clipboard + toast ─────────────────────────────────────────
  var toast = document.createElement('div');
  toast.className = 'toast';
  toast.id = 'copy-toast';
  toast.textContent = (window.i18n && window.i18n.t) ? window.i18n.t('copy.toast') : 'Скопировано ✓';
  document.body.appendChild(toast);

  var toastTimer;
  function showToast() {
    clearTimeout(toastTimer);
    toast.textContent = (window.i18n && window.i18n.t) ? window.i18n.t('copy.toast') : 'Скопировано ✓';
    toast.classList.add('show');
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2000);
  }

  document.querySelectorAll('[data-copy]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.stopPropagation();
      var text = el.getAttribute('data-copy');
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(showToast);
      } else {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.cssText = 'position:fixed;opacity:0;';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast();
      }
    });
  });

  // ── 11. Language skill bars ───────────────────────────────────────────────
  var langBars = document.querySelectorAll('.lang-fill[data-width]');
  if (langBars.length) {
    var langObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var fill = entry.target;
        var w = fill.getAttribute('data-width');
        setTimeout(function () { fill.style.width = w; }, 120);
        langObserver.unobserve(fill);
      });
    }, { threshold: 0.5 });
    langBars.forEach(function (el) { langObserver.observe(el); });
  }

  // ── 12. Hero image — RGB glitch on click ─────────────────────────────────
  var photoWrapper = document.querySelector('.hero-image');
  var photoImg     = photoWrapper && photoWrapper.querySelector('img');
  var isGlitching  = false;

  if (photoWrapper && photoImg) {
    photoWrapper.addEventListener('click', function (e) {
      if (isGlitching) return;
      isGlitching = true;

      var rect = photoWrapper.getBoundingClientRect();
      var cx = e.clientX - rect.left;
      var cy = e.clientY - rect.top;

      for (var i = 0; i < 3; i++) {
        (function (delay) {
          var ring = document.createElement('div');
          ring.className = 'blob-splash';
          ring.style.left = cx + 'px';
          ring.style.top  = cy + 'px';
          ring.style.animationDelay = delay + 'ms';
          photoWrapper.appendChild(ring);
          setTimeout(function () { ring.remove(); }, 900 + delay);
        }(i * 80));
      }

      photoWrapper.classList.add('photo-glitch');
      setTimeout(function () {
        photoWrapper.classList.remove('photo-glitch');
        isGlitching = false;
      }, 900);
    });
  }


  // ── 13. Hero typing effect ────────────────────────────────────────────────
  var typedEl = document.getElementById('hero-typed');
  if (typedEl && window.i18n) {
    var line1 = window.i18n.t('hero.h1a');
    var line2 = window.i18n.t('hero.h1b');
    var chars = line1.split('').concat(['\n']).concat(line2.split(''));
    var charIdx = 0;

    typedEl.innerHTML = '';

    function typeNext() {
      if (charIdx >= chars.length) {
        typedEl.dataset.typingDone = 'true';
        return;
      }
      var ch = chars[charIdx++];
      if (ch === '\n') {
        typedEl.appendChild(document.createElement('br'));
      } else {
        var last = typedEl.lastChild;
        if (last && last.nodeType === 3) {
          last.textContent += ch;
        } else {
          typedEl.appendChild(document.createTextNode(ch));
        }
      }
      setTimeout(typeNext, 42);
    }

    setTimeout(typeNext, 550);
  }

}());
