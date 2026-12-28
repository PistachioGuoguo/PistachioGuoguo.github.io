(function () {
  // 1. Shared Light/Dark Theme Sync (same key as index.html & living-room.html)
  const THEME_KEY = 'g1-155-theme';
  function applyTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.textContent = dark ? '☀️ 浅色模式' : '🌙 深色模式';
  }
  applyTheme(localStorage.getItem(THEME_KEY) === 'dark');
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const nextDark = !document.documentElement.classList.contains('dark');
      localStorage.setItem(THEME_KEY, nextDark ? 'dark' : 'light');
      applyTheme(nextDark);
    });
  }

  // 2. Auto-injected Full-Screen Gallery Lightbox with Prev/Next & Keyboard Nav
  const lb = document.createElement('div');
  lb.id = 'guide-lightbox';
  lb.className = 'fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/92 p-3 sm:p-6';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', '图片放大画廊预览');
  lb.innerHTML = `
    <div class="relative max-w-6xl w-full flex flex-col items-center gap-3">
      <div class="w-full flex items-center justify-between gap-2 text-white text-xs sm:text-sm">
        <span id="glb-caption" class="font-medium truncate"></span>
        <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button id="glb-prev" type="button" class="px-2.5 sm:px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 transition-colors text-xs font-semibold">← 上一张</button>
          <span id="glb-counter" class="text-[11px] sm:text-xs text-white/75 tabular-nums px-1"></span>
          <button id="glb-next" type="button" class="px-2.5 sm:px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 transition-colors text-xs font-semibold">下一张 →</button>
          <a id="glb-raw" href="#" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 transition-colors text-xs hidden sm:inline-flex">原图 ↗</a>
          <button id="glb-close" type="button" class="px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors text-xs font-semibold">关闭 (Esc)</button>
        </div>
      </div>
      <img id="glb-img" src="" alt="" class="max-h-[78vh] w-auto max-w-full rounded-xl border border-white/15 object-contain shadow-2xl" />
    </div>
  `;
  document.body.appendChild(lb);

  const lbImg = document.getElementById('glb-img');
  const lbCap = document.getElementById('glb-caption');
  const lbRaw = document.getElementById('glb-raw');
  const lbCounter = document.getElementById('glb-counter');
  const lbPrev = document.getElementById('glb-prev');
  const lbNext = document.getElementById('glb-next');

  let gallery = [];
  let currentIndex = 0;

  function showAt(idx) {
    if (!gallery.length) return;
    currentIndex = (idx + gallery.length) % gallery.length;
    const item = gallery[currentIndex];
    lbImg.src = item.src;
    lbImg.alt = item.caption || '';
    lbCap.textContent = item.caption || '';
    lbRaw.href = item.src;
    const multi = gallery.length > 1;
    lbCounter.textContent = multi ? `${currentIndex + 1} / ${gallery.length}` : '';
    lbPrev.classList.toggle('hidden', !multi);
    lbNext.classList.toggle('hidden', !multi);
  }

  function openLightbox(src, caption, clickedEl) {
    const nodes = Array.from(document.querySelectorAll('img.zoomable')).filter((el) => {
      const style = window.getComputedStyle(el);
      return style.display !== 'none' && style.visibility !== 'hidden';
    });
    if (clickedEl && nodes.length > 0) {
      gallery = nodes.map((el) => ({
        src: el.currentSrc || el.src,
        caption: el.dataset.caption || el.alt || ''
      }));
      const foundIdx = nodes.indexOf(clickedEl);
      currentIndex = foundIdx >= 0 ? foundIdx : 0;
    } else {
      gallery = [{ src, caption: caption || '' }];
      currentIndex = 0;
    }
    showAt(currentIndex);
    lb.classList.remove('hidden');
    lb.classList.add('flex');
  }

  function closeLightbox() {
    lb.classList.add('hidden');
    lb.classList.remove('flex');
    lbImg.src = '';
    gallery = [];
  }

  lbPrev.addEventListener('click', () => showAt(currentIndex - 1));
  lbNext.addEventListener('click', () => showAt(currentIndex + 1));
  document.getElementById('glb-close').addEventListener('click', closeLightbox);
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (lb.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft' && gallery.length > 1) showAt(currentIndex - 1);
    if (e.key === 'ArrowRight' && gallery.length > 1) showAt(currentIndex + 1);
  });

  // Delegate click on any img.zoomable so dynamic switchers work seamlessly
  document.addEventListener('click', (e) => {
    const img = e.target.closest('img.zoomable');
    if (!img) return;
    openLightbox(img.currentSrc || img.src, img.dataset.caption || img.alt || '', img);
  });

  // 3. Declarative A/B Switcher Helper (100% backward compatible)
  window.GuideUI = {
    openLightbox,
    bindSwitcher(cfg) {
      let currentKey = cfg.defaultKey;
      const img = document.getElementById(cfg.imgId);
      const badge = cfg.badgeId ? document.getElementById(cfg.badgeId) : null;
      const note = cfg.noteId ? document.getElementById(cfg.noteId) : null;
      const raw = cfg.rawId ? document.getElementById(cfg.rawId) : null;
      const activeCls = cfg.activeClass || 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]';
      const inactiveCls = cfg.inactiveClass || 'border-[var(--border)] bg-[var(--background)] hover:border-[var(--primary)]/60 text-[var(--foreground)]';

      function render() {
        const cur = cfg.items[currentKey];
        if (!cur) return;
        document.querySelectorAll(cfg.buttonsSelector).forEach((btn) => {
          const isAct = btn.dataset.key === currentKey;
          const base = btn.dataset.base || '';
          const actTone = btn.dataset.activeClass || activeCls;
          btn.className = `${base} ${isAct ? actTone : inactiveCls}`.trim();
        });
        if (img) {
          img.src = cur.src;
          img.alt = cur.badge || cur.label || '';
          img.dataset.caption = cur.caption || cur.badge || cur.label || '';
        }
        if (badge) badge.textContent = cur.badge || cur.label || '';
        if (note) note.innerHTML = cur.note || '';
        if (raw) raw.href = cur.src;
      }

      document.querySelectorAll(cfg.buttonsSelector).forEach((btn) => {
        btn.addEventListener('click', () => {
          currentKey = btn.dataset.key;
          render();
        });
      });

      render();
    }
  };

  // Load unified top navigation bar on static GitHub Pages (no-op when local server already injected it)
  if (!document.getElementById('reno-global-nav') && !window.__renoSiteNavLoaded) {
    const cur = document.currentScript;
    const baseSrc = cur && cur.src ? cur.src.replace(/guide-shared\.js(?:\?.*)?$/, '../site-nav.js') : '/pages/g1-155/site-nav.js';
    const s = document.createElement('script');
    s.src = baseSrc;
    s.defer = true;
    (document.head || document.body || document.documentElement).appendChild(s);
  }
})();
