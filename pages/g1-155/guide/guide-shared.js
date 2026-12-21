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

  // 2. Auto-injected Full-Screen Lightbox for every img.zoomable
  const lb = document.createElement('div');
  lb.id = 'guide-lightbox';
  lb.className = 'fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/90 p-3 sm:p-6';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', '图片放大预览');
  lb.innerHTML = `
    <div class="relative max-w-6xl w-full flex flex-col items-center gap-3">
      <div class="w-full flex items-center justify-between gap-3 text-white text-xs sm:text-sm">
        <span id="glb-caption" class="font-medium truncate"></span>
        <div class="flex items-center gap-2 shrink-0">
          <a id="glb-raw" href="#" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 transition-colors text-xs">新窗口原图 ↗</a>
          <button id="glb-close" type="button" class="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 transition-colors text-xs font-semibold">关闭 (Esc)</button>
        </div>
      </div>
      <img id="glb-img" src="" alt="" class="max-h-[82vh] w-auto max-w-full rounded-xl border border-white/15 object-contain shadow-2xl" />
    </div>
  `;
  document.body.appendChild(lb);

  const lbImg = document.getElementById('glb-img');
  const lbCap = document.getElementById('glb-caption');
  const lbRaw = document.getElementById('glb-raw');

  function openLightbox(src, caption) {
    lbImg.src = src;
    lbImg.alt = caption || '';
    lbCap.textContent = caption || '';
    lbRaw.href = src;
    lb.classList.remove('hidden');
    lb.classList.add('flex');
  }
  function closeLightbox() {
    lb.classList.add('hidden');
    lb.classList.remove('flex');
    lbImg.src = '';
  }

  document.getElementById('glb-close').addEventListener('click', closeLightbox);
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  // Delegate click on any img.zoomable so dynamic switchers work seamlessly
  document.addEventListener('click', (e) => {
    const img = e.target.closest('img.zoomable');
    if (!img) return;
    openLightbox(img.currentSrc || img.src, img.dataset.caption || img.alt || '');
  });

  // 3. Declarative A/B Switcher Helper
  // Usage:
  //   window.GuideUI.bindSwitcher({ buttonsSelector, imgId, badgeId, noteId, items, defaultKey, activeClass, inactiveClass })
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
})();
