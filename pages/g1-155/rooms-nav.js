(function () {
  'use strict';

  const IDEAL_ITEMS = [
    {
      key: 'living',
      emoji: '🛋️',
      title: '客厅（理想静奢大宽厅）',
      sub: '纯平原顶 / 书墙 / 视廊 / 3000K 暮色',
      count: '4 图',
      href: './rooms.html#living'
    },
    {
      key: 'kitchen',
      emoji: '🍽️',
      title: '开放式餐厨（28F 蒲河河景）',
      sub: '全瓷砖 / 橡木 / 莱姆石 / 棋盘格',
      count: '5 图',
      href: './rooms.html#kitchen'
    },
    {
      key: 'master',
      emoji: '🛏️',
      title: '东南角窗主卧（ZJC3717）',
      sub: '纯平无主灯 / 悬浮梳妆与阅读角',
      count: '2 图',
      href: './rooms.html#master'
    },
    {
      key: 'entry',
      emoji: '🚪',
      title: '入户玄关 & 800 杂物库',
      sub: '悬浮鞋柜感应灯 / 隐形推拉储藏间',
      count: '1 图',
      href: './rooms.html#entry'
    },
    {
      key: 'study',
      emoji: '📚',
      title: '北书房 & 主卧衣帽间',
      sub: '2.75×2.9m 步入衣帽 + 河景书桌',
      count: '1 图',
      href: './rooms.html#study'
    },
    {
      key: 'bath',
      emoji: '🛁',
      title: '主卫 & 干湿分离公卫',
      sub: '2.3×2.9m 明卫莱姆石 Spa',
      count: '1 图',
      href: './rooms.html#bath'
    },
    {
      key: 'bedrooms',
      emoji: '🛏️',
      title: '南向次卧 & 西南次卧',
      sub: '极简地台床 / 满墙哑光无拉手衣柜',
      count: '1 图',
      href: './rooms.html#bedrooms'
    }
  ];

  const REAL_ITEMS = [
    {
      key: 'master-bedroom',
      emoji: '🛏️',
      title: '主卧家具摆放 · 床/衣柜/沙发/贵妃椅',
      sub: '3.8×5.4m 实测平面图 + 4 套同机位效果图',
      count: '5 图 + 平面',
      href: './master-bedroom.html',
      featured: true
    },
    {
      key: 'north-study',
      emoji: '📚',
      title: '北卧书房 · 大书柜 + 书桌 4 方案',
      sub: '2.75×2.90m 实测平面图 + 4 套同机位效果图',
      count: '5 图 + 平面',
      href: './north-study.html',
      featured: true
    },
    {
      key: 'real-compare',
      emoji: '🪟',
      title: '实际客厅窗 · 欧式 vs 理想家具',
      sub: '同窗同机位拉帘 / 并排 / 瞬切对比',
      count: '3 组 A/B',
      href: './real-living-compare.html',
      featured: true
    },
    {
      key: 'living-room',
      emoji: '🛋️',
      title: '实际客厅窗 · 欧式老家具全档案',
      sub: '4 布局 / 8 色地板 / 5 种灯具',
      count: '40 图',
      href: './living-room.html'
    },
    {
      key: 'site',
      emoji: '🏗️',
      title: '毛坯原图 → 1:1 改造对比',
      sub: '真实毛坯三段窗现场对比',
      count: '5 图',
      href: './living-room.html#site'
    },
    {
      key: 'real-kitchen',
      emoji: '🍽️',
      title: '28F 蒲河河景开放餐厨 · 三玻平开门',
      sub: '3.3×4.5m 实测平面图 + 4 套同机位效果图',
      count: '5 图 + 平面',
      href: './kitchen.html',
      featured: true
    }
  ];

  const canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
  const controllers = [];

  function closeAllExcept(exceptCtrl) {
    controllers.forEach((c) => {
      if (c !== exceptCtrl) c.close();
    });
  }

  function mountDropdown(mount, cfg) {
    const activePage = mount.dataset.active || 'index';
    const isActiveSection = cfg.isSectionActive(activePage);
    mount.classList.add('relative', 'inline-block');

    const triggerCls = isActiveSection
      ? cfg.activeTriggerCls
      : cfg.idleTriggerCls;

    mount.innerHTML = `
      <button type="button" class="${triggerCls}" data-dd-trigger aria-haspopup="menu" aria-expanded="false">
        <span>${cfg.label}</span>
        <span class="text-[10px] opacity-85 transition-transform duration-150" data-dd-caret>▾</span>
      </button>
      <div class="hidden absolute left-0 top-full pt-1.5 z-50 w-72 max-w-[calc(100vw-2rem)]" data-dd-panel role="menu">
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl shadow-xl overflow-hidden backdrop-blur">
          <div class="px-3.5 py-2 border-b border-[var(--border)] bg-[var(--background)]/70 flex items-center justify-between text-[11px] font-bold text-[var(--muted-foreground)]">
            <span>${cfg.headerTitle}</span>
            <span class="tabular-nums">${cfg.headerBadge}</span>
          </div>
          <div class="py-1 divide-y divide-[var(--border)]/40" data-dd-list></div>
          ${cfg.footerHtml}
        </div>
      </div>
    `;

    const trigger = mount.querySelector('[data-dd-trigger]');
    const caret = mount.querySelector('[data-dd-caret]');
    const panel = mount.querySelector('[data-dd-panel]');
    const list = mount.querySelector('[data-dd-list]');

    let isOpen = false;
    let hoverTimer = null;

    function renderItems() {
      const currentKey = cfg.getActiveKey(activePage);
      list.innerHTML = cfg.items.map((item) => {
        const active = item.key === currentKey;
        const rowCls = active
          ? cfg.activeRowCls
          : 'hover:bg-[var(--background)] text-[var(--foreground)]';
        const badgeCls = active
          ? cfg.activeBadgeCls
          : item.featured
            ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
            : item.key === 'living'
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              : 'bg-[var(--background)] border border-[var(--border)] text-[var(--muted-foreground)]';
        return `
          <a href="${item.href}" role="menuitem" data-dd-link class="flex items-center justify-between gap-2.5 px-3.5 py-2.5 transition-colors ${rowCls}">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="text-base leading-none shrink-0">${item.emoji}</span>
              <div class="min-w-0">
                <div class="text-xs font-bold leading-snug truncate">${item.title}</div>
                <div class="text-[11px] text-[var(--muted-foreground)] truncate">${item.sub}</div>
              </div>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold tabular-nums shrink-0 ${badgeCls}">${item.count}</span>
          </a>
        `;
      }).join('');

      panel.querySelectorAll('[data-dd-link]').forEach((a) => {
        a.addEventListener('click', () => setOpen(false));
      });
    }

    const ctrl = {
      close: () => setOpen(false)
    };
    controllers.push(ctrl);

    function setOpen(next) {
      if (hoverTimer) {
        clearTimeout(hoverTimer);
        hoverTimer = null;
      }
      if (next) closeAllExcept(ctrl);
      isOpen = next;
      panel.classList.toggle('hidden', !next);
      trigger.setAttribute('aria-expanded', String(next));
      caret.style.transform = next ? 'rotate(180deg)' : '';
      if (next) renderItems();
    }

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(!isOpen);
    });

    if (canHover) {
      mount.addEventListener('mouseenter', () => {
        if (hoverTimer) { clearTimeout(hoverTimer); hoverTimer = null; }
        setOpen(true);
      });
      mount.addEventListener('mouseleave', () => {
        hoverTimer = setTimeout(() => setOpen(false), 140);
      });
    }

    document.addEventListener('click', (e) => {
      if (isOpen && !mount.contains(e.target)) setOpen(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) setOpen(false);
    });

    window.addEventListener('hashchange', () => renderItems());

    panel.querySelectorAll('[data-dd-footer-link]').forEach((a) => {
      a.addEventListener('click', () => setOpen(false));
    });

    renderItems();
  }

  // Mount Dropdown 1: 理想效果图
  document.querySelectorAll('[data-renders-menu]').forEach((mount) => {
    mountDropdown(mount, {
      label: '🖼️ 理想效果图',
      headerTitle: 'AX-G1-HXFD · 各房间理想效果图',
      headerBadge: '全屋 15 图',
      items: IDEAL_ITEMS,
      isSectionActive: (ap) => ap === 'rooms',
      activeTriggerCls: 'px-3 py-2 rounded-xl border border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)] text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer',
      idleTriggerCls: 'px-3 py-2 rounded-xl border border-[var(--primary)]/40 bg-[var(--primary)]/10 hover:bg-[var(--primary)]/20 text-xs font-semibold text-[var(--primary)] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer',
      activeRowCls: 'bg-[var(--primary)]/12 text-[var(--primary)]',
      activeBadgeCls: 'bg-[var(--primary)] text-[var(--primary-foreground)]',
      getActiveKey: (ap) => {
        if (ap !== 'rooms') return '';
        const h = (window.location.hash || '').replace('#', '');
        if (h.startsWith('living')) return 'living';
        if (IDEAL_ITEMS.some((i) => i.key === h)) return h;
        return '';
      },
      footerHtml: `
        <a href="./rooms.html" data-dd-footer-link class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-t border-[var(--border)] bg-[var(--background)]/60 hover:bg-[var(--primary)]/10 text-xs font-bold text-[var(--primary)] transition-colors">
          <span>✨ 全屋理想效果图总览（15 图）</span>
          <span>→</span>
        </a>
      `
    });
  });

  // Mount Dropdown 2: 实际建筑对比
  document.querySelectorAll('[data-real-menu]').forEach((mount) => {
    mountDropdown(mount, {
      label: '🏗️ 实际建筑对比',
      headerTitle: '实际建筑落地 · 逐项实景对比',
      headerBadge: '已上线 6 项',
      items: REAL_ITEMS,
      isSectionActive: (ap) => ap === 'real-compare' || ap === 'living-room' || ap === 'master-bedroom' || ap === 'north-study' || ap === 'kitchen',
      activeTriggerCls: 'px-3 py-2 rounded-xl border border-amber-600 bg-amber-600 text-white text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer',
      idleTriggerCls: 'px-3 py-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-xs font-semibold text-emerald-700 dark:text-emerald-300 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer',
      activeRowCls: 'bg-amber-500/12 text-amber-700 dark:text-amber-300',
      activeBadgeCls: 'bg-amber-600 text-white',
      getActiveKey: (ap) => {
        if (ap === 'master-bedroom') return 'master-bedroom';
        if (ap === 'north-study') return 'north-study';
        if (ap === 'kitchen') return 'real-kitchen';
        if (ap === 'real-compare') return 'real-compare';
        if (ap === 'living-room') {
          return (window.location.hash || '') === '#site' ? 'site' : 'living-room';
        }
        if (ap === 'rooms' && (window.location.hash || '') === '#kitchen') return 'real-kitchen';
        return '';
      },
      footerHtml: `
        <div class="px-3.5 py-2 border-t border-[var(--border)] bg-[var(--background)]/40 text-[11px] text-[var(--muted-foreground)]">
          🛠️ 其余房间将按建筑实际尺寸逐项补充
        </div>
      `
    });
  });

  // Load unified top navigation bar on static GitHub Pages (no-op when local server already injected it)
  if (!document.getElementById('reno-global-nav') && !window.__renoSiteNavLoaded) {
    const cur = document.currentScript;
    const baseSrc = cur && cur.src ? cur.src.replace(/rooms-nav\.js(?:\?.*)?$/, 'site-nav.js') : '/pages/g1-155/site-nav.js';
    const s = document.createElement('script');
    s.src = baseSrc;
    s.defer = true;
    (document.head || document.body || document.documentElement).appendChild(s);
  }
})();
