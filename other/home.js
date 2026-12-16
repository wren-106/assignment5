/* home.js · V6 首页：一次性开场动效 + 无相框 3D 自动轮播
   渐进增强：无 JS 时三个状态是普通链接平铺，开场不出现。 */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 一次性开场 ---------- */
  var intro = document.getElementById('intro');
  if (intro && document.documentElement.classList.contains('intro-pending')) {
    var v = document.getElementById('intro-v');
    var skip = document.getElementById('intro-skip');
    var sound = document.getElementById('intro-sound');
    var bar = document.getElementById('intro-bar');
    var finished = false;
    var KEY = 'home-intro:done';

    function done() {
      if (finished) return;
      finished = true;
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
      try { v.pause(); } catch (e) {}
      intro.classList.add('is-out');
      setTimeout(function () {
        document.documentElement.classList.remove('intro-pending');
        document.body.classList.remove('intro-on');
        var h = document.getElementById('hero-title');
        if (h && h.focus) h.focus({ preventScroll: true });
      }, reduce ? 0 : 460);
    }

    if (!v || !v.canPlayType || !v.canPlayType('video/mp4')) {
      done();
    } else {
      document.body.classList.add('intro-on');
      v.muted = true;
      var p = v.play();
      if (p && p.catch) p.catch(done);          /* 自动播放被拦：直接进正文 */
      v.addEventListener('ended', done);
      v.addEventListener('timeupdate', function () {
        if (v.duration && bar) bar.style.width = (v.currentTime / v.duration * 100) + '%';
      });
      v.addEventListener('error', done);
      setTimeout(done, 9000);                    /* 兜底：绝不把人困在开场里 */
      if (skip) skip.addEventListener('click', done);
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !finished) done(); });
      if (sound) sound.addEventListener('click', function () {
        v.muted = !v.muted;
        sound.setAttribute('aria-pressed', String(!v.muted));
        sound.textContent = v.muted ? '♪ 开启声音' : '♪ 关闭声音';
      });
    }
  }

  /* ---------- 无相框 3D 自动轮播 ---------- */
  var stage = document.getElementById('carousel-stage');
  var region = document.getElementById('carousel');
  var states = stage ? Array.prototype.slice.call(stage.querySelectorAll('.state')) : [];
  if (stage && states.length === 3) {
    var dots = Array.prototype.slice.call(document.querySelectorAll('[data-go]'));
    var noteNo = document.querySelector('[data-note-no]');
    var noteTitle = document.querySelector('[data-note-title]');
    var noteDesc = document.querySelector('[data-note-desc]');
    var noteLink = document.querySelector('[data-note-link]');
    var pauseBtn = document.querySelector('[data-autoplay]');
    var hintText = document.querySelector('[data-hint-text]');
    var active = 0;
    var PERIOD = 4000;                 /* 自动切换间隔 */

    var timer = null;
    var userPaused = false;            /* 用户按了「暂停」 */
    var hoverPaused = false;           /* 鼠标悬停 */
    var focusPaused = false;           /* 键盘焦点在轮播内 */
    var dragging = false;              /* 正在拖拽 */
    var inView = true;                 /* 轮播在视口内 */

    var NOTE = [
      { no: '01 / 03', title: '打招呼', desc: '一个网络与新媒体专业的学生，把「别人的东西有没有被读懂」当成自己的问题。', href: 'index01.html', label: '进入个人简介' },
      { no: '02 / 03', title: '思考探索', desc: '四次练习，四次暴露短板。这一页记的是做得不够好的部分。', href: 'index08.html', label: '进入学习与成长' },
      { no: '03 / 03', title: '专注创作', desc: '四件作品，四种媒介。形式差别很大，回答的却是同一件事。', href: 'index02.html', label: '进入作品集' }
    ];

    function setActive(n) {
      active = (n + states.length) % states.length;
      for (var i = 0; i < states.length; i++) {
        var rel = (i - active + states.length) % states.length;
        states[i].classList.toggle('is-active', rel === 0);
        states[i].classList.toggle('is-right', rel === 1);
        states[i].classList.toggle('is-left', rel === 2);
      }
      for (var j = 0; j < dots.length; j++) {
        dots[j].setAttribute('aria-current', String(Number(dots[j].getAttribute('data-go')) === active));
      }
      var m = NOTE[active];
      if (noteNo) noteNo.textContent = m.no;
      if (noteTitle) noteTitle.textContent = m.title;
      if (noteDesc) noteDesc.textContent = m.desc;
      if (noteLink) { noteLink.href = m.href; noteLink.innerHTML = m.label + ' <span class="arw">→</span>'; }
    }

    /* 自动轮播调度：任一暂停条件成立就停表 */
    function clearTimer() {
      if (timer) { clearTimeout(timer); timer = null; }
    }
    function canAuto() {
      return !reduce && !userPaused && !hoverPaused && !focusPaused && !dragging && inView && !document.hidden;
    }
    function queue() {
      clearTimer();
      if (!canAuto()) return;
      timer = setTimeout(function () {
        timer = null;
        if (!canAuto()) return;
        setActive(active + 1);
        queue();
      }, PERIOD);
    }
    function go(n) {
      var next = (n + states.length) % states.length;
      if (next !== active) setActive(next);
      queue();                        /* 手动切换后重新计时 */
    }

    setActive(0);

    for (var i = 0; i < states.length; i++) {
      (function (el) {
        var idx = Number(el.getAttribute('data-index'));
        el.addEventListener('click', function (e) {
          if (idx !== active) { e.preventDefault(); go(idx); }
        });
        el.draggable = false;               /* 关掉链接原生拖放，否则拖拽切换会被 dragstart 打断 */
        var im = el.querySelector('img');
        if (im) im.draggable = false;
      })(states[i]);
    }

    var prev = document.querySelector('[data-prev]');
    var next = document.querySelector('[data-next]');
    if (prev) prev.addEventListener('click', function () { go(active - 1); });
    if (next) next.addEventListener('click', function () { go(active + 1); });
    for (var d = 0; d < dots.length; d++) {
      (function (btn) {
        btn.addEventListener('click', function () { go(Number(btn.getAttribute('data-go'))); });
      })(dots[d]);
    }

    if (region) region.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1); }
    });

    /* 悬停 / 键盘聚焦暂停，移开继续 */
    region.addEventListener('mouseenter', function () { hoverPaused = true; clearTimer(); });
    region.addEventListener('mouseleave', function () { hoverPaused = false; queue(); });
    region.addEventListener('focusin', function (e) {
      if (e.target && e.target.matches && e.target.matches(':focus-visible')) { focusPaused = true; clearTimer(); }
    });
    region.addEventListener('focusout', function (e) {
      if (!region.contains(e.relatedTarget)) { focusPaused = false; queue(); }
    });

    /* 暂停 / 继续按钮 */
    function syncPauseBtn() {
      if (!pauseBtn) return;
      pauseBtn.textContent = userPaused ? '继续' : '暂停';
      pauseBtn.setAttribute('aria-pressed', String(userPaused));
    }
    if (pauseBtn) {
      if (reduce) {
        pauseBtn.hidden = true;
        if (hintText) hintText.textContent = '拖拽 / 方向键 / 点击两侧切换';
      } else {
        syncPauseBtn();
        pauseBtn.addEventListener('click', function () {
          userPaused = !userPaused;
          syncPauseBtn();
          if (userPaused) clearTimer(); else queue();
        });
      }
    }

    /* 拖拽切换：与书架同一套 pointer 逻辑，拖动后吞掉 click */
    var down = false, startX = 0, moved = 0;
    stage.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      down = true; moved = 0; startX = e.clientX; dragging = true; clearTimer();
      stage.classList.add('is-dragging');
    });
    stage.addEventListener('pointermove', function (e) {
      if (!down) return;
      if (Math.abs(e.clientX - startX) > 6) moved = 1;
    });
    function endDrag() {
      if (!down) return;
      down = false; dragging = false;
      stage.classList.remove('is-dragging');
      queue();
    }
    stage.addEventListener('pointercancel', endDrag);
    stage.addEventListener('pointerleave', endDrag);
    stage.addEventListener('click', function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = 0; }
    }, true);
    stage.addEventListener('pointerup', function (e) {
      var dx = e.clientX - startX;
      if (moved && Math.abs(dx) > 40) { setActive(active + (dx < 0 ? 1 : -1)); }
      endDrag();
    });

    /* 离开视口 / 切到后台：不空转 */
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView) queue(); else clearTimer();
      }, { threshold: 0.25 }).observe(stage);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) clearTimer(); else queue();
    });

    queue();
  }
})();

/* ---------- V6.1 编辑感增强：宣言视差 / 数字计数 ---------- */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 宣言带轻微视差（只做小幅垂直位移，避免横向溢出） */
  var par = document.querySelectorAll('[data-parallax]');
  if (par.length && !reduce) {
    var ptick = false;
    function updateParallax() {
      var vh = window.innerHeight;
      for (var i = 0; i < par.length; i++) {
        var el = par[i];
        var r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) continue;
        var rel = (r.top + r.height / 2 - vh / 2) / vh;
        var k = parseFloat(el.getAttribute('data-parallax')) || 0.1;
        var shift = Math.max(-20, Math.min(20, rel * -40 * k * 8));
        el.style.transform = 'translateY(' + shift.toFixed(1) + 'px)';
      }
      ptick = false;
    }
    window.addEventListener('scroll', function () {
      if (!ptick) { ptick = true; window.requestAnimationFrame(updateParallax); }
    }, { passive: true });
    updateParallax();
  }

  /* 统计数字滚动计数：从 40% 数到目标，避免 0 起跳闪烁 */
  var counts = document.querySelectorAll('[data-count]');
  if (counts.length && !reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var target = parseInt(el.getAttribute('data-count'), 10) || 0;
        var dur = 850, t0 = null;
        function step(t) {
          if (t0 === null) t0 = t;
          var k = Math.min(1, (t - t0) / dur);
          var ease = 1 - Math.pow(1 - k, 3);
          el.textContent = String(Math.round(target * (0.4 + 0.6 * ease)));
          if (k < 1) window.requestAnimationFrame(step);
        }
        window.requestAnimationFrame(step);
        io.unobserve(el);
      });
    }, { threshold: 0.6 });
    for (var c = 0; c < counts.length; c++) io.observe(counts[c]);
  }
})();
