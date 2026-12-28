(function () {
  'use strict';

  // Duplicate guard: skip when local renovation-web already injected the nav bar
  if (document.getElementById('reno-global-nav') || window.__renoSiteNavLoaded) {
    return;
  }
  window.__renoSiteNavLoaded = true;

  const THEME_KEY = 'g1-155-theme';
  try {
    if (localStorage.getItem(THEME_KEY) === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}

  const FURNITURE_ITEMS = [
    {
      key: 'living',
      emoji: '🛋️',
      label: '客厅',
      sub: '4.8×5.05m · 4 布局 / 44 图',
      href: '/pages/g1-155/living-room.html',
    },
    {
      key: 'bedroom',
      emoji: '🛏️',
      label: '主卧',
      sub: '3.8×5.4m · 上北下南平面 + 4 效果图',
      href: '/pages/g1-155/master-bedroom.html',
    },
    {
      key: 'sw-bedroom',
      emoji: '🛏️',
      label: '西次卧',
      sub: '3.75×5.05m · 暗卫管位处理 + 4 方案',
      href: '/pages/g1-155/sw-bedroom.html',
    },
    {
      key: 'study',
      emoji: '📚',
      label: '北卧书房',
      sub: '2.75×2.90m · 大书柜 + 书桌 4 方案',
      href: '/pages/g1-155/north-study.html',
    },
    {
      key: 'kitchen',
      emoji: '🍽️',
      label: '厨房',
      sub: '3.3×4.5m · 蒲河河景 + 三玻平开门 + 4 方案',
      href: '/pages/g1-155/kitchen.html',
    },
    {
      key: 'bath',
      emoji: '🛁',
      label: '主卫',
      sub: '2.30×2.90m · 上北下南平面 + 4 效果图',
      href: '/pages/g1-155/master-bath.html',
    },
    {
      key: 'guest-bath',
      emoji: '🚿',
      label: '客卫',
      sub: '1.95×2.90m · 干湿分离平面 + 4 效果图',
      href: '/pages/g1-155/guest-bath.html',
    },
  ];

  const EXTEND_ITEMS = [
    {
      key: 'rooms',
      emoji: '✨',
      label: '理想效果图',
      sub: '2.69m 纯平原顶 · 15 图 / 7 空间',
      href: '/pages/g1-155/rooms.html',
    },
    {
      key: 'compare',
      emoji: '🪟',
      label: '实景对比',
      sub: '欧式老家具 vs 理想家具 · 3 组 A/B',
      href: '/pages/g1-155/real-living-compare.html',
    },
    {
      key: 'guide',
      emoji: '📖',
      label: '设计画册',
      sub: '7 大理想视觉画册 · 95 图 + 清单',
      href: '/pages/g1-155/design-guide.html',
    },
    {
      key: 'volumes',
      emoji: '📚',
      label: '40 辑专栏',
      sub: 'Vol.01–40 深度设计专栏全目录',
      href: '/pages/g1-155/guide/vol-01-subtraction.html',
    },
    {
      key: 'masters',
      emoji: '🏛️',
      label: '极简大师',
      sub: '8 位极简建筑宗师真实作品集',
      href: '/pages/minimalist-masters/index.html',
    },
  ];

  const NAV_ITEMS = [
    { id: 'floorplan', href: '/pages/g1-155/index.html', label: '户型结构' },
    {
      id: 'furniture',
      href: '/pages/g1-155/furniture.html',
      label: '家具布置',
      children: FURNITURE_ITEMS,
      dropdownHead: '全屋家具布置 · 7 大空间',
      dropdownFoot: '查看家具布置总览 →',
    },
    {
      id: 'extend',
      label: '设计拓展',
      children: EXTEND_ITEMS,
      dropdownHead: '设计拓展 · 5 大专题',
    },
  ];

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function resolveActive() {
    const p = (location.pathname || '').toLowerCase();
    const h = (location.hash || '').replace('#', '').toLowerCase();
    if (p.endsWith('/pages/g1-155/') || p.endsWith('/pages/g1-155') || p.endsWith('/pages/g1-155/index.html')) {
      return { tab: 'floorplan', sub: '' };
    }
    if (p.endsWith('/pages/g1-155/furniture.html')) return { tab: 'furniture', sub: '' };
    if (p.endsWith('/pages/g1-155/living-room.html')) return { tab: 'furniture', sub: 'living' };
    if (p.endsWith('/pages/g1-155/master-bedroom.html')) return { tab: 'furniture', sub: 'bedroom' };
    if (p.endsWith('/pages/g1-155/sw-bedroom.html')) return { tab: 'furniture', sub: 'sw-bedroom' };
    if (p.endsWith('/pages/g1-155/north-study.html')) return { tab: 'furniture', sub: 'study' };
    if (p.endsWith('/pages/g1-155/kitchen.html')) return { tab: 'furniture', sub: 'kitchen' };
    if (p.endsWith('/pages/g1-155/master-bath.html')) return { tab: 'furniture', sub: 'bath' };
    if (p.endsWith('/pages/g1-155/guest-bath.html')) return { tab: 'furniture', sub: 'guest-bath' };
    if (p.endsWith('/pages/g1-155/rooms.html')) {
      if (h === 'kitchen' || h === 'bath') return { tab: 'furniture', sub: h };
      return { tab: 'extend', sub: 'rooms' };
    }
    if (p.endsWith('/pages/g1-155/real-living-compare.html')) return { tab: 'extend', sub: 'compare' };
    if (p.indexOf('/pages/g1-155/guide/vol-') !== -1) return { tab: 'extend', sub: 'volumes' };
    if (p.endsWith('/pages/g1-155/design-guide.html') || p.indexOf('/pages/g1-155/guide/') !== -1) {
      return { tab: 'extend', sub: 'guide' };
    }
    if (p.indexOf('/pages/minimalist-masters') !== -1) return { tab: 'extend', sub: 'masters' };
    return { tab: '', sub: '' };
  }

  function renderNavLinks(activeTab, activeSub) {
    return NAV_ITEMS.map((item) => {
      const isAct = item.id === activeTab;
      if (!item.children || !item.children.length) {
        return `<a class="rgn-link${isAct ? ' is-active' : ''}" data-nav-id="${esc(item.id)}" href="${esc(item.href)}">${esc(item.label)}</a>`;
      }
      const itemsHtml = item.children
        .map((child) => {
          const subAct = isAct && child.key === activeSub;
          return `<a class="rgn-dd-item${subAct ? ' is-active' : ''}" data-dd-sub="${esc(child.key)}" href="${esc(child.href)}" role="menuitem">
            <span class="rgn-dd-emoji" aria-hidden="true">${esc(child.emoji)}</span>
            <span class="rgn-dd-text">
              <span class="rgn-dd-label">${esc(child.label)}</span>
              <span class="rgn-dd-sub">${esc(child.sub)}</span>
            </span>
          </a>`;
        })
        .join('');

      const triggerInner = item.href
        ? `<a class="rgn-link${isAct ? ' is-active' : ''}" data-nav-id="${esc(item.id)}" href="${esc(item.href)}">${esc(item.label)}</a>
          <button type="button" class="rgn-dd-caret" data-reno-dd-btn aria-haspopup="menu" aria-expanded="false" aria-label="展开${esc(item.label)}子菜单">▾</button>`
        : `<button type="button" class="rgn-link rgn-dd-btn${isAct ? ' is-active' : ''}" data-nav-id="${esc(item.id)}" data-reno-dd-btn aria-haspopup="menu" aria-expanded="false"><span>${esc(item.label)}</span><span class="rgn-dd-caret" aria-hidden="true">▾</span></button>`;

      const footHtml = item.dropdownFoot && item.href
        ? `<a class="rgn-dd-foot" href="${esc(item.href)}">${esc(item.dropdownFoot)}</a>`
        : '';

      return `<div class="rgn-dd" data-reno-dd>
        <div class="rgn-dd-trigger${isAct ? ' is-active' : ''}" data-nav-trigger="${esc(item.id)}">
          ${triggerInner}
        </div>
        <div class="rgn-dd-panel" data-reno-dd-panel role="menu">
          <div class="rgn-dd-menu">
            <div class="rgn-dd-head">${esc(item.dropdownHead || item.label)}</div>
            ${itemsHtml}
            ${footHtml}
          </div>
        </div>
      </div>`;
    }).join('');
  }

  const STYLE_CSS = `
@media print { .reno-global-nav { display: none !important; } }
.reno-global-nav {
  position: sticky;
  top: 0;
  z-index: 60;
  width: 100%;
  box-sizing: border-box;
  background: rgba(246, 244, 239, 0.94);
  border-bottom: 1px solid #e3dfd6;
  color: #1c1917;
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Segoe UI", sans-serif;
  line-height: 1.4;
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}
html.dark .reno-global-nav {
  background: rgba(11, 17, 32, 0.94);
  border-bottom-color: #1f2a3d;
  color: #f1f5f9;
}
.reno-global-nav *, .reno-global-nav *::before, .reno-global-nav *::after {
  box-sizing: border-box;
}
.reno-global-nav a { text-decoration: none; color: inherit; }
.rgn-inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: 10px 20px 8px;
}
.rgn-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.rgn-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.rgn-mark {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #0f766e;
  color: #ffffff;
  flex-shrink: 0;
}
html.dark .rgn-mark { background: #2dd4bf; color: #042f2e; }
.rgn-title {
  display: block;
  font-size: 14.5px;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: inherit;
}
.rgn-sub {
  display: block;
  font-size: 11px;
  color: #6b655d;
}
html.dark .rgn-sub { color: #94a3b8; }
.rgn-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.rgn-btn {
  display: inline-flex;
  align-items: center;
  padding: 5px 11px;
  border-radius: 9px;
  font-size: 12px;
  font-weight: 600;
  background: #ffffff;
  border: 1px solid #e3dfd6;
  color: #1c1917;
  cursor: pointer;
  white-space: nowrap;
  font-family: inherit;
  transition: border-color 0.15s, color 0.15s;
}
.rgn-btn:hover { border-color: #0f766e; color: #0f766e; }
html.dark .rgn-btn {
  background: #111827;
  border-color: #1f2a3d;
  color: #f1f5f9;
}
html.dark .rgn-btn:hover { border-color: #2dd4bf; color: #2dd4bf; }
.rgn-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  overflow: visible;
  padding-top: 8px;
}
.rgn-link {
  display: inline-flex;
  align-items: center;
  padding: 5px 11px;
  border-radius: 8px;
  font-size: 12.5px;
  font-weight: 600;
  color: #6b655d !important;
  white-space: nowrap;
  transition: background 0.15s, color 0.15s;
}
.rgn-link:hover { background: #ebe7de; color: #1c1917 !important; }
html.dark .rgn-link { color: #94a3b8 !important; }
html.dark .rgn-link:hover { background: #182235; color: #f1f5f9 !important; }
.rgn-link.is-active {
  background: rgba(15, 118, 110, 0.12) !important;
  color: #0f766e !important;
}
html.dark .rgn-link.is-active {
  background: rgba(45, 212, 191, 0.16) !important;
  color: #2dd4bf !important;
}
.rgn-dd { position: relative; display: inline-flex; align-items: center; }
.rgn-dd-trigger {
  display: inline-flex;
  align-items: center;
  border-radius: 8px;
  transition: background 0.15s;
}
.rgn-dd-trigger .rgn-link { padding-right: 4px; border-radius: 8px 0 0 8px; background: transparent !important; }
.rgn-dd-btn { border: none; background: transparent !important; cursor: pointer; font-family: inherit; gap: 4px; padding-right: 9px !important; border-radius: 8px !important; }
.rgn-dd-btn .rgn-dd-caret { padding: 0; }
.rgn-dd-trigger.is-active { background: rgba(15, 118, 110, 0.12); }
html.dark .rgn-dd-trigger.is-active { background: rgba(45, 212, 191, 0.16); }
.rgn-dd-trigger:hover { background: #ebe7de; }
html.dark .rgn-dd-trigger:hover { background: #182235; }
.rgn-dd-caret {
  border: none;
  background: transparent;
  color: #6b655d;
  font-size: 11px;
  line-height: 1;
  padding: 6px 8px 6px 2px;
  cursor: pointer;
  border-radius: 0 8px 8px 0;
  font-family: inherit;
  transition: transform 0.15s, color 0.15s;
}
.rgn-dd-trigger.is-active .rgn-dd-caret { color: #0f766e; }
html.dark .rgn-dd-caret { color: #94a3b8; }
html.dark .rgn-dd-trigger.is-active .rgn-dd-caret { color: #2dd4bf; }
.rgn-dd.is-open .rgn-dd-caret { transform: rotate(180deg); }
.rgn-dd-panel {
  display: none;
  position: absolute;
  left: 0;
  top: 100%;
  padding-top: 6px;
  z-index: 80;
  width: 268px;
  max-width: calc(100vw - 24px);
}
.rgn-dd.is-open .rgn-dd-panel { display: block; }
.rgn-dd-menu {
  background: #ffffff;
  border: 1px solid #d6d1c6;
  border-radius: 14px;
  box-shadow: 0 14px 36px rgba(28, 25, 23, 0.16);
  overflow: hidden;
}
html.dark .rgn-dd-menu {
  background: #111827;
  border-color: #2c3a52;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.55);
}
.rgn-dd-head {
  padding: 8px 12px;
  font-size: 11px;
  font-weight: 700;
  color: #6b655d;
  background: #f6f4ef;
  border-bottom: 1px solid #e3dfd6;
}
html.dark .rgn-dd-head {
  color: #94a3b8;
  background: #0f172a;
  border-bottom-color: #1f2a3d;
}
.rgn-dd-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-bottom: 1px solid rgba(227, 223, 214, 0.6);
  transition: background 0.12s;
}
.rgn-dd-item:last-child { border-bottom: none; }
html.dark .rgn-dd-item { border-bottom-color: rgba(31, 42, 61, 0.7); }
.rgn-dd-item:hover { background: #f3f0e9; }
html.dark .rgn-dd-item:hover { background: #1a2438; }
.rgn-dd-item.is-active { background: rgba(15, 118, 110, 0.1); }
html.dark .rgn-dd-item.is-active { background: rgba(45, 212, 191, 0.14); }
.rgn-dd-emoji { font-size: 16px; line-height: 1; flex-shrink: 0; }
.rgn-dd-text { display: flex; flex-direction: column; min-width: 0; }
.rgn-dd-label { font-size: 13px; font-weight: 700; color: #1c1917; }
html.dark .rgn-dd-label { color: #f1f5f9; }
.rgn-dd-item.is-active .rgn-dd-label { color: #0f766e; }
html.dark .rgn-dd-item.is-active .rgn-dd-label { color: #2dd4bf; }
.rgn-dd-sub { font-size: 11px; color: #6b655d; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
html.dark .rgn-dd-sub { color: #94a3b8; }
.rgn-dd-foot {
  display: block;
  padding: 9px 12px;
  font-size: 12px;
  font-weight: 700;
  color: #0f766e !important;
  background: #f6f4ef;
  text-align: center;
}
.rgn-dd-foot:hover { background: rgba(15, 118, 110, 0.1); }
html.dark .rgn-dd-foot { color: #2dd4bf !important; background: #0f172a; }
html.dark .rgn-dd-foot:hover { background: rgba(45, 212, 191, 0.14); }
nav.sticky.top-2 {
  top: calc(var(--reno-nav-h, 96px) + 8px) !important;
}
section[id] {
  scroll-margin-top: calc(var(--reno-nav-h, 96px) + 56px);
}
@media (max-width: 640px) {
  .rgn-inner { padding: 8px 12px 6px; }
  .rgn-sub { display: none; }
}
`;

  function mount() {
    if (document.getElementById('reno-global-nav')) return;

    if (!document.getElementById('reno-global-nav-style')) {
      const styleEl = document.createElement('style');
      styleEl.id = 'reno-global-nav-style';
      styleEl.textContent = STYLE_CSS;
      (document.head || document.documentElement).appendChild(styleEl);
    }

    const active = resolveActive();
    const header = document.createElement('header');
    header.className = 'reno-global-nav';
    header.id = 'reno-global-nav';
    header.innerHTML = `
      <div class="rgn-inner">
        <div class="rgn-top">
          <a class="rgn-brand" href="/pages/g1-155/index.html">
            <span class="rgn-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 10.5 12 3l9 7.5" />
                <path d="M5 9.5V20h14V9.5" />
                <path d="M9.5 20v-5.5h5V20" />
              </svg>
            </span>
            <span>
              <span class="rgn-title">AX-G1-HXFD · 沈阳 155㎡ 东边户装修设计</span>
              <span class="rgn-sub">户型改造 · 家具布置 · 效果图 · 设计画册</span>
            </span>
          </a>
          <div class="rgn-actions">
            <a class="rgn-btn" href="/">博客首页</a>
            <button type="button" class="rgn-btn" id="reno-global-theme-toggle">深色模式</button>
          </div>
        </div>
        <nav class="rgn-nav" aria-label="全站主导航">
          ${renderNavLinks(active.tab, active.sub)}
        </nav>
      </div>`;

    document.body.insertBefore(header, document.body.firstChild);

    function syncNavH() {
      document.documentElement.style.setProperty(
        '--reno-nav-h',
        Math.ceil(header.getBoundingClientRect().height) + 'px'
      );
    }
    syncNavH();
    window.addEventListener('resize', syncNavH);
    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(syncNavH).observe(header);
    }

    // Dropdown wiring
    const canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
    const dds = Array.from(header.querySelectorAll('[data-reno-dd]'));
    dds.forEach((dd) => {
      const btn = dd.querySelector('[data-reno-dd-btn]');
      let timer = null;
      function setOpen(next) {
        if (timer) {
          clearTimeout(timer);
          timer = null;
        }
        if (next) {
          dds.forEach((other) => {
            if (other !== dd) {
              other.classList.remove('is-open');
              const ob = other.querySelector('[data-reno-dd-btn]');
              if (ob) ob.setAttribute('aria-expanded', 'false');
            }
          });
        }
        dd.classList.toggle('is-open', next);
        if (btn) btn.setAttribute('aria-expanded', String(next));
      }
      if (btn) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen(!dd.classList.contains('is-open'));
        });
      }
      if (canHover) {
        dd.addEventListener('mouseenter', () => setOpen(true));
        dd.addEventListener('mouseleave', () => {
          timer = setTimeout(() => setOpen(false), 140);
        });
      }
      dd.querySelectorAll('a[role="menuitem"]').forEach((a) => {
        a.addEventListener('click', () => setOpen(false));
      });
      document.addEventListener('click', (e) => {
        if (!dd.contains(e.target)) setOpen(false);
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setOpen(false);
      });
    });

    // Hash-aware active highlight on rooms.html (#kitchen / #bath)
    function syncActiveFromHash() {
      const cur = resolveActive();
      header.querySelectorAll('[data-nav-id]').forEach((el) => {
        el.classList.toggle('is-active', el.getAttribute('data-nav-id') === cur.tab);
      });
      header.querySelectorAll('[data-nav-trigger]').forEach((el) => {
        el.classList.toggle('is-active', el.getAttribute('data-nav-trigger') === cur.tab);
      });
      header.querySelectorAll('[data-dd-sub]').forEach((el) => {
        el.classList.toggle('is-active', el.getAttribute('data-dd-sub') === cur.sub);
      });
    }
    window.addEventListener('hashchange', syncActiveFromHash);

    // Theme sync
    const gBtn = document.getElementById('reno-global-theme-toggle');
    function syncThemeLabel() {
      const isDark = document.documentElement.classList.contains('dark');
      if (gBtn) gBtn.textContent = isDark ? '浅色模式' : '深色模式';
      const pBtn = document.getElementById('theme-toggle');
      if (pBtn && pBtn !== gBtn) pBtn.textContent = isDark ? '☀️ 浅色模式' : '🌙 深色模式';
    }
    if (gBtn) {
      gBtn.addEventListener('click', () => {
        const next = !document.documentElement.classList.contains('dark');
        document.documentElement.classList.toggle('dark', next);
        try {
          localStorage.setItem(THEME_KEY, next ? 'dark' : 'light');
        } catch (e) {}
        syncThemeLabel();
      });
    }
    const pBtn = document.getElementById('theme-toggle');
    if (pBtn) {
      pBtn.addEventListener('click', () => setTimeout(syncThemeLabel, 0));
    }
    syncThemeLabel();
  }

  if (document.body) {
    mount();
  } else {
    document.addEventListener('DOMContentLoaded', mount);
  }
})();
