/* ═══════════════════════════════════════
   KWANTOWY TALIZMAN — Micro-interactions
   Lightweight, no dependencies
   ═══════════════════════════════════════ */

(function () {
  'use strict';

  // ── 1. SCROLL REVEAL (IntersectionObserver) ──
  function initReveal() {
    var els = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
      });

      els.forEach(function (el) { observer.observe(el); });
    } else {
      // Fallback: show all
      els.forEach(function (el) { el.classList.add('visible'); });
    }
  }

  // ── 2. STICKY CTA (show after scrolling past hero) ──
  function initStickyCta() {
    var stickyCta = document.getElementById('sticky-cta');
    var hero = document.getElementById('hero');
    if (!stickyCta || !hero) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          stickyCta.classList.remove('visible');
        } else {
          stickyCta.classList.add('visible');
        }
      });
    }, {
      threshold: 0.1
    });

    observer.observe(hero);
  }

  // ── 3. GLITCH INTENSIFY (random glitch bursts) ──
  function initGlitchBursts() {
    var glitchEls = document.querySelectorAll('.glitch');
    if (glitchEls.length === 0) return;

    function triggerBurst() {
      glitchEls.forEach(function (el) {
        el.style.animation = 'none';
        el.offsetHeight; // force reflow
        el.classList.add('glitch-burst');
      });

      setTimeout(function () {
        glitchEls.forEach(function (el) {
          el.classList.remove('glitch-burst');
        });
      }, 200);

      // Schedule next burst randomly between 4-10 seconds
      var nextDelay = 4000 + Math.random() * 6000;
      setTimeout(triggerBurst, nextDelay);
    }

    // Inject burst keyframes
    var style = document.createElement('style');
    style.textContent = [
      '.glitch-burst { animation: glitch-intense .2s steps(2) !important; }',
      '@keyframes glitch-intense {',
      '  0% { transform: translate(0); filter: hue-rotate(0deg); }',
      '  20% { transform: translate(-4px, 2px); filter: hue-rotate(90deg); }',
      '  40% { transform: translate(3px, -3px); filter: hue-rotate(-90deg); }',
      '  60% { transform: translate(-2px, 1px) skewX(2deg); filter: hue-rotate(180deg); }',
      '  80% { transform: translate(4px, -1px) skewX(-1deg); filter: hue-rotate(-45deg); }',
      '  100% { transform: translate(0); filter: hue-rotate(0deg); }',
      '}'
    ].join('\n');
    document.head.appendChild(style);

    // First burst after 3 seconds
    setTimeout(triggerBurst, 3000);
  }

  // ── 4. FLICKER SYNC (random flicker on terminal) ──
  function initFlickerSync() {
    var flickerEl = document.querySelector('.flicker');
    if (!flickerEl) return;

    function doFlicker() {
      flickerEl.style.opacity = '0.5';
      setTimeout(function () {
        flickerEl.style.opacity = '1';
        setTimeout(function () {
          flickerEl.style.opacity = '0.7';
          setTimeout(function () {
            flickerEl.style.opacity = '1';
          }, 60);
        }, 80);
      }, 50);

      var nextDelay = 5000 + Math.random() * 8000;
      setTimeout(doFlicker, nextDelay);
    }

    setTimeout(doFlicker, 6000);
  }

  // ── 5. SMOOTH SCROLL for anchor links ──
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (targetId === '#') return;
        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // ── 6. ASTEROID PARTICLES (cursor repulsion) ──
  function initAsteroids() {
    var sections = document.querySelectorAll('[data-asteroids]');
    if (sections.length === 0) return;

    var mouse = { x: -9999, y: -9999 };
    var REPULSE_RADIUS = 120;
    var REPULSE_FORCE = 8;
    var FRICTION = 0.94;
    var DRIFT_SPEED = 0.15;
    var allAsteroids = [];

    // Track mouse globally
    document.addEventListener('mousemove', function (e) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });
    document.addEventListener('mouseleave', function () {
      mouse.x = -9999;
      mouse.y = -9999;
    });
    // Touch support
    document.addEventListener('touchmove', function (e) {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
      }
    }, { passive: true });
    document.addEventListener('touchend', function () {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    sections.forEach(function (section) {
      var rect = section.getBoundingClientRect();
      var count = 8 + Math.floor(Math.random() * 7); // 8-14 asteroids

      for (var i = 0; i < count; i++) {
        var size = 12 + Math.random() * 38; // 12-50px
        var el = document.createElement('div');
        el.className = 'asteroid';
        el.style.width = size + 'px';
        el.style.height = size + 'px';

        // Randomize shape slightly
        var br1 = 35 + Math.random() * 20;
        var br2 = 35 + Math.random() * 20;
        var br3 = 35 + Math.random() * 20;
        var br4 = 35 + Math.random() * 20;
        el.style.borderRadius = br1 + '% ' + br2 + '% ' + br3 + '% ' + br4 + '% / ' +
          (35 + Math.random() * 20) + '% ' +
          (35 + Math.random() * 20) + '% ' +
          (35 + Math.random() * 20) + '% ' +
          (35 + Math.random() * 20) + '%';

        // Opacity variation
        el.style.opacity = (0.15 + Math.random() * 0.3).toFixed(2);

        // Random rotation
        var rotation = Math.random() * 360;

        var asteroid = {
          el: el,
          section: section,
          x: Math.random() * 100,  // % position within section
          y: Math.random() * 100,
          vx: (Math.random() - 0.5) * DRIFT_SPEED,
          vy: (Math.random() - 0.5) * DRIFT_SPEED,
          size: size,
          rotation: rotation,
          rotationSpeed: (Math.random() - 0.5) * 0.3
        };

        section.appendChild(el);
        allAsteroids.push(asteroid);
      }
    });

    function animate() {
      for (var i = 0; i < allAsteroids.length; i++) {
        var a = allAsteroids[i];
        var sRect = a.section.getBoundingClientRect();
        var sW = sRect.width;
        var sH = sRect.height;

        // Convert % position to px (relative to viewport)
        var absX = sRect.left + (a.x / 100) * sW;
        var absY = sRect.top + (a.y / 100) * sH;

        // Center of asteroid
        var cx = absX + a.size / 2;
        var cy = absY + a.size / 2;

        // Distance from mouse
        var dx = cx - mouse.x;
        var dy = cy - mouse.y;
        var dist = Math.sqrt(dx * dx + dy * dy);

        // Repulsion
        if (dist < REPULSE_RADIUS && dist > 0) {
          var force = (REPULSE_RADIUS - dist) / REPULSE_RADIUS * REPULSE_FORCE;
          a.vx += (dx / dist) * force;
          a.vy += (dy / dist) * force;
        }

        // Apply friction
        a.vx *= FRICTION;
        a.vy *= FRICTION;

        // Gentle drift (add tiny random drift to keep them alive)
        a.vx += (Math.random() - 0.5) * 0.02;
        a.vy += (Math.random() - 0.5) * 0.02;

        // Update position (in %)
        a.x += (a.vx / sW) * 100;
        a.y += (a.vy / sH) * 100;

        // Wrap around edges with padding
        if (a.x < -5) a.x = 105;
        if (a.x > 105) a.x = -5;
        if (a.y < -5) a.y = 105;
        if (a.y > 105) a.y = -5;

        // Rotation
        a.rotation += a.rotationSpeed;

        // Apply transform
        a.el.style.transform = 'translate(' +
          ((a.x / 100) * sW).toFixed(1) + 'px, ' +
          ((a.y / 100) * sH).toFixed(1) + 'px) rotate(' +
          a.rotation.toFixed(1) + 'deg)';
      }

      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }

  // ── INIT ──
  document.addEventListener('DOMContentLoaded', function () {
    initReveal();
    initStickyCta();
    initGlitchBursts();
    initFlickerSync();
    initSmoothScroll();
    initAsteroids();
  });

})();

