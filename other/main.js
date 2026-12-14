/* main.js · 书架 / 贴纸飘落 / 进场 / 放大 / 年份
   所有交互均为增强：无 JS 时正文、书架、贴纸链接依然可用。 */

(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 年份 */
  var y = document.querySelectorAll('[data-year]');
  for (var i = 0; i < y.length; i++) y[i].textContent = String(new Date().getFullYear());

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

  /* ---------- 首页舞台：人物姿态切换 ---------- */
  var stage = document.querySelector('.stage__figure');
  var cards = document.querySelectorAll('.scard');
  var canHover = window.matchMedia('(hover:hover) and (pointer:fine)').matches;

  if (stage && cards.length && canHover && !reduce) {
    var pose = function (v) { stage.setAttribute('data-pose', v || 'front'); };

    for (var c = 0; c < cards.length; c++) {
      (function (card) {
        var p = card.getAttribute('data-pose') || 'front';
        card.addEventListener('mouseenter', function () { pose(p); });
        card.addEventListener('focus', function () { pose(p); });
        card.addEventListener('blur', function () { pose('front'); });
      })(cards[c]);
    }
    var cardWrap = document.querySelector('.stage__cards');
    if (cardWrap) cardWrap.addEventListener('mouseleave', function () { pose('front'); });
  }

  /* ---------- 书本弹窗 ---------- */
  var book = document.getElementById('book');
  if (book && cards.length) {
    var panels = book.querySelectorAll('.book__panel');
    var noEl = book.querySelector('[data-book-no]');
    var titleEl = book.querySelector('[data-book-title]');
    var ledeEl = book.querySelector('[data-book-lede]');
    var metaEl = book.querySelector('[data-book-meta]');
    var spread = book.querySelector('.book__spread');
    var rows = book.querySelectorAll('.wrow');
    var bm = book.querySelector('.wlist__bm');
    var canDialog = typeof book.showModal === 'function';
    var lastTrigger = null;
    var lockY = 0;
    var closing = false;

    var META = {
      bio: { no: '01 / 03', title: '个人简介', lede: '一个网络与新媒体专业的学生，把「别人的东西有没有被读懂」当成自己的问题。', meta: 'P.01 · 关于' },
      works: { no: '02 / 03', title: '作品集', lede: '四件作品，四种媒介。形式差别很大，回答的却是同一件事。', meta: 'P.02 · 作品' },
      growth: { no: '03 / 03', title: '学习与成长', lede: '四次练习，四次暴露短板。这一页记的是做得不够好的部分。', meta: 'P.03 · 成长' }
    };

    function positionBookmark() {
      if (!bm || !rows.length || !book.querySelector('.book__panel[data-panel="works"]').classList.contains('is-on')) return;
      var on = book.querySelector('.wrow.is-on') || rows[0];
      bm.style.height = on.offsetHeight + 'px';
      bm.style.transform = 'translateY(' + on.offsetTop + 'px)';
    }

    function setPanel(name) {
      for (var i = 0; i < panels.length; i++) {
        panels[i].classList.toggle('is-on', panels[i].getAttribute('data-panel') === name);
      }
      var m = META[name];
      if (m && noEl && titleEl && ledeEl && metaEl) {
        noEl.textContent = m.no;
        titleEl.textContent = m.title;
        ledeEl.textContent = m.lede;
        metaEl.textContent = m.meta;
      }
      positionBookmark();
    }

    function lockScroll() {
      lockY = window.pageYOffset || document.documentElement.scrollTop || 0;
      var b = document.body.style;
      b.position = 'fixed';
      b.top = '-' + lockY + 'px';
      b.left = '0';
      b.right = '0';
      b.width = '100%';
    }

    function unlockScroll() {
      var b = document.body.style;
      b.position = '';
      b.top = '';
      b.left = '';
      b.right = '';
      b.width = '';
      window.scrollTo(0, lockY);
    }

    function openBook(name, trigger) {
      lastTrigger = trigger || null;
      setPanel(name);
      if (canDialog) book.showModal(); else book.setAttribute('open', '');
      lockScroll();
      var first = book.querySelector('.book__close');
      if (first) first.focus({ preventScroll: true });
      requestAnimationFrame(positionBookmark);
    }

    function finishClose() {
      book.classList.remove('is-closing');
      closing = false;
      if (canDialog) { if (book.open) book.close(); } else book.removeAttribute('open');
      unlockScroll();
      if (lastTrigger && lastTrigger.focus) lastTrigger.focus({ preventScroll: true });
    }

    function closeBook() {
      if (closing) return;
      closing = true;
      book.classList.add('is-closing');
      if (reduce || !spread) { finishClose(); return; }
      var called = false;
      var onEnd = function () {
        if (called) return;
        called = true;
        spread.removeEventListener('animationend', onEnd);
        finishClose();
      };
      spread.addEventListener('animationend', onEnd);
      setTimeout(onEnd, 460);
    }

    for (var d = 0; d < cards.length; d++) {
      (function (card) {
        card.addEventListener('click', function (e) {
          if (!canDialog) return;                                  /* 无 dialog 支持：走原生跳转 */
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; /* 保留新标签打开 */
          e.preventDefault();
          openBook(card.getAttribute('data-panel'), card);
        });
      })(cards[d]);
    }

    /* 作品行：书签跟随 */
    for (var w = 0; w < rows.length; w++) {
      (function (row) {
        var activate = function () {
          for (var j = 0; j < rows.length; j++) rows[j].classList.remove('is-on');
          row.classList.add('is-on');
          positionBookmark();
        };
        row.addEventListener('mouseenter', activate);
        row.addEventListener('focus', activate);
      })(rows[w]);
    }

    book.querySelector('.book__close').addEventListener('click', closeBook);
    book.addEventListener('click', function (e) { if (e.target === book) closeBook(); });
    book.addEventListener('cancel', function (e) { e.preventDefault(); closeBook(); });
    book.addEventListener('close', function () { if (!closing) unlockScroll(); });
    window.addEventListener('resize', function () { if (book.open) positionBookmark(); });
  }
})();
