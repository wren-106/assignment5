/* main.js · 书架 / 贴纸飘落 / 进场 / 放大 / 年份
   所有交互均为增强：无 JS 时正文、书架、贴纸链接依然可用。 */

(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 年份 */
  var y = document.querySelectorAll('[data-year]');
  for (var i = 0; i < y.length; i++) y[i].textContent = String(new Date().getFullYear());

  /* 顶部阅读进度条（仅页面含 #progress-bar 时启用） */
  var bar = document.getElementById('progress-bar');
  if (bar) {
    var pticking = false;
    function updateBar() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - doc.clientHeight;
      var p = max > 0 ? (window.pageYOffset || doc.scrollTop) / max : 0;
      if (p < 0) p = 0; else if (p > 1) p = 1;
      bar.style.width = (p * 100).toFixed(2) + '%';
      pticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!pticking) { pticking = true; window.requestAnimationFrame(updateBar); }
    }, { passive: true });
    window.addEventListener('resize', updateBar);
    updateBar();
  }

  /* 导航：点外部关闭 */
  var more = document.querySelector('.nav__more');
  if (more) {
    document.addEventListener('click', function (e) {
      if (more.open && !more.contains(e.target)) more.open = false;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') more.open = false;
    });
  }

  /* 进场：进入视口 15% 时一次性显示 */
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    if (reduce || !('IntersectionObserver' in window)) {
      for (var r = 0; r < reveals.length; r++) reveals[r].classList.add('is-in');
    } else {
      var ro = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            ro.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0.15 });
      for (var k = 0; k < reveals.length; k++) ro.observe(reveals[k]);
    }
  }

  /* 贴纸飘落：每屏一次，sessionStorage 记住 */
  var falls = document.querySelectorAll('[data-fall]');
  if (falls.length) {
    var key = 'paperfall:' + location.pathname;
    var played = [];
    try { played = JSON.parse(sessionStorage.getItem(key) || '[]'); } catch (err) { played = []; }

    var trigger = function (el, idx) {
      if (reduce) return;
      if (played.indexOf(idx) > -1) return;
      el.classList.add('is-falling');
      played.push(idx);
      try { sessionStorage.setItem(key, JSON.stringify(played)); } catch (err) {}
      el.addEventListener('animationend', function () {
        el.classList.remove('is-falling');
      }, { once: true });
    };

    if ('IntersectionObserver' in window) {
      var fo = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            trigger(en.target, Number(en.target.getAttribute('data-fall')));
            fo.unobserve(en.target);
          }
        });
      }, { threshold: 0.6 });
      for (var f = 0; f < falls.length; f++) fo.observe(falls[f]);
    }
  }

  /* 书架：键盘 + 拖动 */
  document.querySelectorAll('.shelf__track').forEach(function (track) {
    track.setAttribute('tabindex', '0');
    track.setAttribute('role', 'region');
    track.setAttribute('aria-label', '作品书架，可用左右方向键浏览');

    var step = function () {
      var book = track.querySelector('.book');
      if (!book) return 280;
      var w = book.getBoundingClientRect().width;
      var gap = parseFloat(getComputedStyle(track).columnGap) || 24;
      return Math.round(w + gap);
    };

    track.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      track.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * step(), behavior: reduce ? 'auto' : 'smooth' });
    });

    var down = false, startX = 0, startLeft = 0, moved = 0;
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      down = true; moved = 0; startX = e.clientX; startLeft = track.scrollLeft;
      track.style.cursor = 'grabbing';
    });
    track.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = 1;
      track.scrollLeft = startLeft - dx;
    });
    var end = function () {
      down = false; track.style.cursor = '';
    };
    track.addEventListener('pointerup', end);
    track.addEventListener('pointercancel', end);
    track.addEventListener('pointerleave', end);
    track.addEventListener('click', function (e) {
      if (moved) { e.preventDefault(); moved = 0; }
    }, true);
  });

  /* 图片放大 */
  var zooms = document.querySelectorAll('[data-zoom]');
  if (zooms.length && typeof HTMLDialogElement !== 'undefined') {
    var dlg = document.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.setAttribute('aria-label', '查看大图');
    dlg.innerHTML = '<button class="close" type="button" aria-label="关闭">✕</button><img alt="">';
    document.body.appendChild(dlg);
    var big = dlg.querySelector('img');

    zooms.forEach(function (img) {
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', function () {
        big.src = img.currentSrc || img.src;
        big.alt = img.alt || '';
        if (typeof dlg.showModal === 'function') dlg.showModal();
      });
    });
    dlg.querySelector('.close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  }

})();
