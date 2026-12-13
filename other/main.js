/* ==========================================================================
   WREN — other/main.js
   原生 ES Module，无依赖。
   功能：滚动进度 / 移动端菜单 / 元素揭示 / 案例目录高亮 / 图片放大
   ========================================================================== */

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* --------------------------------------------------------------------------
   1. 滚动进度条
   -------------------------------------------------------------------------- */
function initProgress() {
  const bar = document.querySelector(".progress");
  if (!bar) return;

  let raf = 0;
  const update = () => {
    raf = 0;
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const y = h.scrollTop || document.body.scrollTop;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
  };

  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}

/* --------------------------------------------------------------------------
   2. 移动端菜单
   -------------------------------------------------------------------------- */
function initMenu() {
  const burger = document.querySelector(".nav__burger");
  if (!burger) return;

  const close = () => {
    document.body.classList.remove("menu-open", "is-locked");
    burger.setAttribute("aria-expanded", "false");
  };

  burger.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    document.body.classList.toggle("is-locked", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });

  document.querySelectorAll(".drawer a").forEach((a) => {
    a.addEventListener("click", close);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

/* --------------------------------------------------------------------------
   3. 元素渐入
   -------------------------------------------------------------------------- */
function initReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!items.length) return;

  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.05 }
  );

  items.forEach((el) => io.observe(el));

  /* 兜底：若观察器始终未触发（某些无头/异常环境），定时强制显示，
     保证内容不会永久停留在透明状态。 */
  window.setTimeout(() => {
    items.forEach((el) => el.classList.add("is-in"));
    io.disconnect();
  }, 2600);
}

/* --------------------------------------------------------------------------
   4. 案例页目录高亮
   -------------------------------------------------------------------------- */
function initToc() {
  const links = [...document.querySelectorAll('.toc a[href^="#"]')];
  if (!links.length) return;

  const blocks = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if (!blocks.length) return;

  const setActive = (id) => {
    links.forEach((a) =>
      a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`)
    );
  };

  if (!("IntersectionObserver" in window)) return;

  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) setActive(visible[0].target.id);
    },
    { rootMargin: "-96px 0px -55% 0px", threshold: 0 }
  );

  blocks.forEach((b) => io.observe(b));
}

/* --------------------------------------------------------------------------
   5. 图片放大
   -------------------------------------------------------------------------- */
function initLightbox() {
  const dlg = document.querySelector(".lightbox");
  if (!dlg) return;

  const img = dlg.querySelector(".lightbox__img");
  const cap = dlg.querySelector(".lightbox__cap");
  const closeBtn = dlg.querySelector(".lightbox__x");

  const open = (frame) => {
    const source = frame.querySelector("img");
    if (!source) return;
    img.src = source.currentSrc || source.src;
    img.alt = source.alt || "";
    const text = frame.querySelector(".frame__cap");
    cap.textContent = text ? text.textContent.trim() : "";
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
    document.body.classList.add("is-locked");
  };

  const close = () => {
    if (typeof dlg.close === "function") dlg.close();
    else dlg.removeAttribute("open");
    document.body.classList.remove("is-locked");
    img.removeAttribute("src");
  };

  document.querySelectorAll(".frame[data-zoom]").forEach((frame) => {
    frame.addEventListener("click", () => open(frame));
    frame.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open(frame);
      }
    });
    if (!frame.hasAttribute("tabindex")) frame.setAttribute("tabindex", "0");
    frame.setAttribute("role", "button");
  });

  closeBtn.addEventListener("click", close);
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) close();
  });
  dlg.addEventListener("close", () => {
    document.body.classList.remove("is-locked");
    img.removeAttribute("src");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && dlg.hasAttribute("open")) close();
  });
}

/* --------------------------------------------------------------------------
   6. 年份
   -------------------------------------------------------------------------- */
function initYear() {
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
}

/* --------------------------------------------------------------------------
   7. 作品索引筛选
   -------------------------------------------------------------------------- */
function initFilter() {
  const btns = [...document.querySelectorAll(".filter button[data-filter]")];
  const rows = [...document.querySelectorAll("[data-media]")];
  if (!btns.length || !rows.length) return;

  const out = document.querySelector("[data-filter-count]");

  const apply = (key) => {
    btns.forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.filter === key))
    );
    let n = 0;
    rows.forEach((row) => {
      const hit = key === "all" || row.dataset.media.includes(key);
      row.hidden = !hit;
      if (hit) n += 1;
    });
    if (out) out.textContent = String(n).padStart(2, "0");
  };

  btns.forEach((b) => {
    b.addEventListener("click", () => apply(b.dataset.filter));
  });

  apply("all");
}

/* --------------------------------------------------------------------------
   启动
   -------------------------------------------------------------------------- */
initProgress();
initMenu();
initReveal();
initToc();
initLightbox();
initFilter();
initYear();
