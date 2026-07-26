(function () {
  'use strict';

  // ── 1/2. Iris circle-reveal page transition ───────────────────────────────
  // Injected once per page load (before first paint, since this script runs
  // synchronously at the end of <body>) so there's no per-page markup to keep
  // in sync across index/about/projects/contact.
  var iris = document.createElement('div');
  iris.className = 'iris-overlay';
  iris.id = 'iris-overlay';
  document.body.appendChild(iris);

  var irisEnter = null;
  try { irisEnter = JSON.parse(sessionStorage.getItem('iris-enter')); } catch (e) { irisEnter = null; }

  if (irisEnter) {
    sessionStorage.removeItem('iris-enter');
    iris.style.setProperty('--ix', irisEnter.x + '%');
    iris.style.setProperty('--iy', irisEnter.y + '%');
    iris.classList.add('iris-no-transition', 'iris-covering');
    void iris.offsetWidth; // force the browser to commit the "already covering" state
    requestAnimationFrame(function () {
      iris.classList.remove('iris-no-transition');
      requestAnimationFrame(function () { iris.classList.remove('iris-covering'); });
    });
  }

  document.querySelectorAll('a[href]').forEach(function (link) {
    var href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') ||
        href.startsWith('tel:') || href.startsWith('http') || link.target === '_blank') return;
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var x, y;
      if (e.clientX || e.clientY) {
        x = (e.clientX / window.innerWidth) * 100;
        y = (e.clientY / window.innerHeight) * 100;
      } else {
        // Keyboard/no-coordinate activation (e.g. Enter on a focused link):
        // originate from the link itself rather than an arbitrary point.
        var rect = link.getBoundingClientRect();
        x = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
        y = ((rect.top + rect.height / 2) / window.innerHeight) * 100;
      }
      sessionStorage.setItem('iris-enter', JSON.stringify({ x: x, y: y }));
      iris.style.setProperty('--ix', x + '%');
      iris.style.setProperty('--iy', y + '%');
      iris.classList.add('iris-covering');
      setTimeout(function () { window.location.href = href; }, 500);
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

  // ── 14. Bold scroll effects (parallax, spine, handover, wipe, pin, tilt-entry,
  //         magnetic buttons, mesh bg, marquee) — skipped under prefers-reduced-motion ──
  var reduceMotionMQ = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduceMotion = !!(reduceMotionMQ && reduceMotionMQ.matches);

  if (!reduceMotion) {

    // Inject SVG scroll spine + mesh-gradient background (once, all pages)
    var spineWrap = document.createElement('div');
    spineWrap.className = 'scroll-spine';
    spineWrap.innerHTML = '<svg preserveAspectRatio="none"><line id="spine-line" x1="1" y1="0" x2="1" y2="100%"></line></svg>';
    document.body.appendChild(spineWrap);
    var spineLine = document.getElementById('spine-line');

    var meshBg = document.createElement('div');
    meshBg.className = 'mesh-bg';
    document.body.insertBefore(meshBg, document.body.firstChild);

    var heroEl        = document.querySelector('.hero');
    var orb1           = document.querySelector('.hero-orb-1');
    var orb2           = document.querySelector('.hero-orb-2');
    var heroGridEl     = document.querySelector('.hero-grid');
    var heroContentEl  = document.querySelector('.hero-content');
    var statsSectionEl = document.querySelector('.stats-section');
    var wipeHeadings   = document.querySelectorAll('.heading-wipe');

    var galleryPinWrap = document.getElementById('gallery-pin-wrap');
    var galleryViewport = document.getElementById('gallery-viewport');
    var galleryTrack    = document.getElementById('gallery-track');
    var galleryDots     = document.getElementById('gallery-dots');

    function buildGalleryDots() {
      if (!galleryDots || !galleryTrack) return;
      galleryDots.innerHTML = '';
      var cards = galleryTrack.querySelectorAll('.project-card:not(.filtered-out)');
      cards.forEach(function () { galleryDots.appendChild(document.createElement('span')); });
    }
    function updateGalleryDots(p) {
      if (!galleryDots) return;
      var dots = galleryDots.children;
      if (!dots.length) return;
      var idx = Math.min(dots.length - 1, Math.round(p * (dots.length - 1)));
      for (var i = 0; i < dots.length; i++) dots[i].classList.toggle('active', i === idx);
    }
    function measureGallery() {
      if (!galleryPinWrap || !galleryViewport || !galleryTrack) return;
      var desktop = window.innerWidth > 900;
      galleryViewport.classList.toggle('pin-active', desktop);
      galleryTrack.classList.toggle('pin-active', desktop);
      if (galleryDots) galleryDots.classList.toggle('pin-active', desktop);
      if (!desktop) {
        galleryPinWrap.style.height = '';
        galleryTrack.style.transform = '';
        return;
      }
      buildGalleryDots();
      var scrollDistance = Math.max(galleryTrack.scrollWidth - galleryViewport.offsetWidth, 0);
      galleryPinWrap.style.height = (galleryViewport.offsetHeight + scrollDistance) + 'px';
    }

    // About: highlight the matching sticky skills-card item as its about-skills-list
    // counterpart crosses the vertical center of the viewport (matched by FA icon).
    var aslItems = document.querySelectorAll('.about-skills-list li');
    var skillsCardItems = document.querySelectorAll('.skills-card li');
    if (aslItems.length && skillsCardItems.length) {
      var iconMap = { 'fa-globe': 'fa-code', 'fa-mobile-alt': 'fa-foursquare', 'fa-robot': 'fa-robot', 'fa-terminal': 'fa-terminal', 'fa-figma': 'fa-figma' };
      var findSkillCardItem = function (iconClass) {
        var target = iconMap[iconClass];
        if (!target) return null;
        for (var i = 0; i < skillsCardItems.length; i++) {
          if (skillsCardItems[i].querySelector('i.' + target)) return skillsCardItems[i];
        }
        return null;
      };
      var aboutSkillObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var iconEl = entry.target.querySelector('.asl-icon i');
          if (!iconEl) return;
          var iconClass = Array.prototype.find.call(iconEl.classList, function (c) { return c.indexOf('fa-') === 0; });
          var targetLi = iconClass ? findSkillCardItem(iconClass) : null;
          if (!targetLi) return;
          targetLi.classList.toggle('skill-active', entry.isIntersecting);
        });
      }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
      aslItems.forEach(function (el) { aboutSkillObserver.observe(el); });
    }

    // Magnetic pull + one-shot glow pulse for primary buttons / social links
    var magneticTargets = document.querySelectorAll('.hero-buttons .btn, .social-link');
    var pointerFine = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (pointerFine) {
      magneticTargets.forEach(function (el) {
        el.addEventListener('mousemove', function (e) {
          var rect = el.getBoundingClientRect();
          var mx = e.clientX - rect.left - rect.width / 2;
          var my = e.clientY - rect.top - rect.height / 2;
          el.style.transform = 'translate(' + (mx * 0.25) + 'px, ' + (my * 0.25 - 2) + 'px)';
        });
        el.addEventListener('mouseleave', function () { el.style.transform = ''; });
      });
    }

    // Hero badge — idle CSS swing (style.css) + JS-driven damped impulse on hover/touch
    var badgeRig = document.getElementById('hero-badge');
    if (badgeRig) {
      var badgeAngle    = 0;
      var badgeVelocity = 0;
      var badgeRAF      = null;

      function currentBadgeAngle() {
        var m = getComputedStyle(badgeRig).transform;
        if (!m || m === 'none') return 0;
        var match = /matrix\(([^)]+)\)/.exec(m);
        if (!match) return 0;
        var parts = match[1].split(',').map(parseFloat);
        return Math.atan2(parts[1], parts[0]) * (180 / Math.PI);
      }

      function stepBadgeSwing() {
        var spring   = 0.012;
        var damping  = 0.92;
        badgeVelocity += -badgeAngle * spring;
        badgeVelocity *= damping;
        badgeAngle    += badgeVelocity;

        if (Math.abs(badgeAngle) > 0.05 || Math.abs(badgeVelocity) > 0.05) {
          badgeRig.style.transform = 'rotate(' + badgeAngle.toFixed(2) + 'deg)';
          badgeRAF = requestAnimationFrame(stepBadgeSwing);
        } else {
          badgeRig.style.transform = '';
          badgeRig.style.animationPlayState = 'running';
          badgeRAF = null;
        }
      }

      function triggerBadgeImpulse(strength) {
        if (!badgeRAF) {
          badgeAngle = currentBadgeAngle();
          badgeRig.style.animationPlayState = 'paused';
        }
        badgeVelocity += strength;
        if (!badgeRAF) badgeRAF = requestAnimationFrame(stepBadgeSwing);
      }

      if (pointerFine) {
        badgeRig.addEventListener('pointerenter', function () { triggerBadgeImpulse(1.6); });
      } else {
        var badgeTouchObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            triggerBadgeImpulse(1.6);
            badgeTouchObserver.unobserve(entry.target);
          });
        }, { threshold: 0.6 });
        badgeTouchObserver.observe(badgeRig);
      }
    }
    var glowObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('glow-pulse-in');
        glowObserver.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    magneticTargets.forEach(function (el) { glowObserver.observe(el); });

    // Velocity-linked tech-stack marquee
    var techTrack = document.getElementById('tech-track');
    if (techTrack) {
      var lastScrollY = window.scrollY;
      var lastTime = performance.now();
      var decayRAF = null;
      var decayMarqueeSpeed = function () {
        var current = parseFloat(techTrack.style.getPropertyValue('--marquee-duration')) || 22;
        var next = current + (22 - current) * 0.06;
        if (Math.abs(22 - next) < 0.3) {
          techTrack.style.setProperty('--marquee-duration', '22s');
          decayRAF = null;
          return;
        }
        techTrack.style.setProperty('--marquee-duration', next + 's');
        decayRAF = requestAnimationFrame(decayMarqueeSpeed);
      };
      window.addEventListener('scroll', function () {
        var now = performance.now();
        var dy = Math.abs(window.scrollY - lastScrollY);
        var dt = Math.max(now - lastTime, 1);
        var velocity = dy / dt;
        lastScrollY = window.scrollY;
        lastTime = now;
        var duration = Math.max(22 - velocity * 40, 3);
        techTrack.style.setProperty('--marquee-duration', duration + 's');
        if (!decayRAF) decayRAF = requestAnimationFrame(decayMarqueeSpeed);
      }, { passive: true });
    }

    // Re-measure the pinned gallery after a filter change
    document.querySelectorAll('.filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () { setTimeout(measureGallery, 50); });
    });

    // Shared, rAF-throttled scroll-driven updater
    function updateScrollEffects() {
      var scrollY = window.scrollY;
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var overall = docH > 0 ? scrollY / docH : 0;

      if (orb1) orb1.style.transform = 'translateY(' + (scrollY * 0.15) + 'px)';
      if (orb2) orb2.style.transform = 'translateY(' + (scrollY * -0.22) + 'px)';
      if (heroGridEl) heroGridEl.style.transform = 'translateY(' + (scrollY * 0.08) + 'px)';

      if (heroEl && heroContentEl && statsSectionEl) {
        var heroH = heroEl.offsetHeight;
        var bandStart = heroH * 0.35;
        var t = Math.min(Math.max((scrollY - bandStart) / (heroH - bandStart), 0), 1);
        heroContentEl.style.opacity = String(1 - t * 0.35);
        heroContentEl.style.transform = 'scale(' + (1 - t * 0.05) + ')';
        statsSectionEl.style.setProperty('--stats-scale', String(0.9 + t * 0.1));
      }

      wipeHeadings.forEach(function (h) {
        var rect = h.getBoundingClientRect();
        var vh = window.innerHeight;
        var start = vh * 0.95;
        var end = vh * 0.55;
        var p = (start - rect.top) / (start - end);
        p = Math.min(Math.max(p, 0), 1);
        h.style.setProperty('--wipe', (p * 100) + '%');
      });

      if (spineLine) {
        var lineLen = window.innerHeight;
        spineLine.style.strokeDasharray = String(lineLen);
        spineLine.style.strokeDashoffset = String(lineLen * (1 - overall));
      }

      if (meshBg) {
        meshBg.style.transform = 'translate(' + (Math.sin(overall * Math.PI) * 4) + '%, ' + (overall * -8) + '%)';
      }

      if (galleryPinWrap && galleryTrack && galleryViewport && window.innerWidth > 900) {
        var scrollDistance = Math.max(galleryTrack.scrollWidth - galleryViewport.offsetWidth, 0);
        if (scrollDistance > 0) {
          var rect2 = galleryPinWrap.getBoundingClientRect();
          var traveled = Math.max(0, 90 - rect2.top);
          var p2 = Math.min(traveled / scrollDistance, 1);
          galleryTrack.style.transform = 'translateX(' + (-p2 * scrollDistance) + 'px)';
          updateGalleryDots(p2);
        }
      }
    }

    var scrollTicking = false;
    window.addEventListener('scroll', function () {
      if (!scrollTicking) {
        requestAnimationFrame(function () { updateScrollEffects(); scrollTicking = false; });
        scrollTicking = true;
      }
    }, { passive: true });
    window.addEventListener('resize', function () { measureGallery(); updateScrollEffects(); }, { passive: true });

    measureGallery();
    updateScrollEffects();
  }

}());
