/* works.js · 作品集页素白画廊：十张截图沿弧线轮转
   仅 index02.html 引入。所有卡片都是真链接；无 JS 时由 works.css 降级为平铺画廊。 */

(function () {
  'use strict';

  var ring = document.getElementById('ring');
  if (!ring) return;
  var stage = ring.querySelector('.ring__stage');
  var plates = Array.prototype.slice.call(stage.querySelectorAll('.plate'));
  var N = plates.length;
  if (!N) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dotsBox = ring.querySelector('[data-ring-dots]');
  var noEl = ring.querySelector('[data-ring-no]');
  var nameEl = ring.querySelector('[data-ring-name]');
  var subEl = ring.querySelector('[data-ring-sub]');
  var pauseBtn = ring.querySelector('[data-ring="pause"]');
  var AUTO = 3600;

  var active = 0;
  var hover = false, focused = false, inView = true, dragging = false, userPaused = false;
  var timer = null;
  var lastDrag = 0;

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------- 圆点（由脚本生成，无 JS 时不出现） ---------- */
  var dots = [];
  if (dotsBox) {
    for (var i = 0; i < N; i++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'ring__dot';
      b.setAttribute('data-i', String(i));
      b.setAttribute('aria-label', '第 ' + (i + 1) + ' 张：' + (plates[i].getAttribute('data-name') || ''));
      b.tabIndex = -1;
      dotsBox.appendChild(b);
      dots.push(b);
    }
    dotsBox.addEventListener('click', function (e) {
      var d = e.target.closest('.ring__dot');
      if (!d) return;
      go(Number(d.getAttribute('data-i')));
    });
  }

  /* ---------- 弧线几何：中间最高最大，两侧逐级下落、外倾、缩小 ---------- */
  function metrics() {
    var w = stage.clientWidth || 1200;
    if (w < 700) return { step: Math.max(76, w * 0.24), dip: 12, tilt: 4.5, show: 1 };
    if (w < 900) return { step: Math.min(232, Math.max(120, w * 0.185)), dip: 20, tilt: 6, show: 1 };
    return { step: Math.min(232, Math.max(120, w * 0.185)), dip: 20, tilt: 6, show: 2 };
  }

  function layout() {
    var m = metrics();
    for (var i = 0; i < N; i++) {
      var p = plates[i];
      var o = ((i - active) % N + N) % N;
      if (o > N / 2) o -= N;
      var ao = Math.abs(o);
      var hidden = ao > m.show + 0.01;
      /* 隐藏的牌叠在最外侧可见牌背后，不往画面外跑，避免任何横向溢出 */
      var xo = Math.max(-m.show, Math.min(m.show, o));
      var yo = Math.min(ao, m.show + 1);
      p.style.setProperty('--x', (xo * m.step).toFixed(1) + 'px');
      p.style.setProperty('--y', (yo * yo * m.dip).toFixed(1) + 'px');
      p.style.setProperty('--r', (xo * m.tilt).toFixed(2) + 'deg');
      p.style.setProperty('--s', Math.max(0.68, 1 - ao * 0.1).toFixed(3));
      p.style.zIndex = String(Math.round(20 - Math.min(ao, m.show + 1) * 4));
      p.style.opacity = hidden ? '0' : String(Math.max(0.55, 1 - ao * 0.15));
      p.style.pointerEvents = hidden ? 'none' : '';
      p.classList.toggle('is-active', i === active);
      p.setAttribute('aria-hidden', hidden ? 'true' : 'false');
      p.tabIndex = hidden ? -1 : 0;
    }
    if (noEl) noEl.textContent = pad(active + 1);
    if (nameEl) nameEl.textContent = plates[active].getAttribute('data-name') || '';
    if (subEl) subEl.textContent = plates[active].getAttribute('data-sub') || '';
    for (var d = 0; d < dots.length; d++) {
      if (d === active) dots[d].setAttribute('aria-current', 'true');
      else dots[d].removeAttribute('aria-current');
    }
  }

  /* ---------- 计时：悬停 / 聚焦 / 拖拽 / 离屏 / 后台 / 手动暂停时停表 ---------- */
  function canRun() {
    return !reduce && !userPaused && !hover && !focused && !dragging && inView && !document.hidden;
  }
  function sync() {
    if (timer) { clearTimeout(timer); timer = null; }
    if (canRun()) {
      timer = setTimeout(function () { go(active + 1); }, AUTO);
    }
  }
  function go(i) {
    active = ((i % N) + N) % N;
    layout();
    sync();
  }
  function step(dir) { go(active + dir); }

  /* ---------- 按钮 ---------- */
  ring.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-ring]');
    if (!btn || btn.tagName !== 'BUTTON') return;
    var act = btn.getAttribute('data-ring');
    if (act === 'prev') step(-1);
    else if (act === 'next') step(1);
    else if (act === 'pause') {
      userPaused = !userPaused;
      btn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
      btn.textContent = userPaused ? '继续' : '暂停';
      sync();
    }
  });

  /* ---------- 卡片：点两侧先转到中间，点中间那张进入对应作品页 ---------- */
  stage.addEventListener('click', function (e) {
    var a = e.target.closest('.plate');
    if (!a) return;
    if (Date.now() - lastDrag < 450) { e.preventDefault(); return; }
    var idx = plates.indexOf(a);
    if (idx !== active) { e.preventDefault(); go(idx); }
  }, true);

  /* ---------- 键盘 ← → ---------- */
  ring.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  });

  /* ---------- 拖拽切换（位移超过阈值才翻一张） ---------- */
  var down = false, startX = 0, moved = 0;
  stage.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    down = true; startX = e.clientX; moved = 0;
    dragging = true; stage.classList.add('is-dragging'); sync();
  });
  window.addEventListener('pointermove', function (e) {
    if (!down) return;
    if (Math.abs(e.clientX - startX) > 8) moved = 1;
  });
  function endDrag(e) {
    if (!down) return;
    down = false; dragging = false; stage.classList.remove('is-dragging');
    var dx = (e && typeof e.clientX === 'number' ? e.clientX : startX) - startX;
    if (dx <= -42) step(1);
    else if (dx >= 42) step(-1);
    else sync();
    if (moved) lastDrag = Date.now();
  }
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  /* ---------- 悬停 / 焦点 / 视口 / 后台 ---------- */
  ring.addEventListener('mouseenter', function () { hover = true; sync(); });
  ring.addEventListener('mouseleave', function () { hover = false; sync(); });
  ring.addEventListener('focusin', function () { focused = true; sync(); });
  ring.addEventListener('focusout', function (e) {
    if (!ring.contains(e.relatedTarget)) { focused = false; sync(); }
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      sync();
    }, { threshold: 0.05 }).observe(ring);
  }
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('resize', layout);

  if (reduce && pauseBtn) pauseBtn.hidden = true;

  layout();
  sync();
})();
