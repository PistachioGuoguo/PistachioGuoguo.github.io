(function () {
  'use strict';

  const ITEMS = [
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

  const canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;

  document.querySelectorAll('[data-renders-menu]').forEach((mount) => {
    const activePage = mount.dataset.active || 'index';
    const isActiveSection = activePage === 'living-room' || activePage === 'rooms';

    mount.classList.add('relative', 'inline-block');

    const triggerCls = isActiveSection
      ? 'px-3 py-2 rounded-xl border border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)] text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer'
      : 'px-3 py-2 rounded-xl border border-[var(--primary)]/40 bg-[var(--primary)]/10 hover:bg-[var(--primary)]/20 text-xs font-semibold text-[var(--primary)] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer';

    mount.innerHTML = `
      <button type="button" class="${triggerCls}" data-rm-trigger aria-haspopup="menu" aria-expanded="false">
        <span>🖼️ 效果图</span>
        <span class="text-[10px] opacity-85 transition-transform duration-150" data-rm-caret>▾</span>
      </button>
      <div class="hidden absolute left-0 top-full pt-1.5 z-50 w-72 max-w-[calc(100vw-2rem)]" data-rm-panel role="menu">
        <div class="bg-[var(--card)] border border-[var(--border)] rounded-2xl shadow-xl overflow-hidden backdrop-blur">
          <div class="px-3.5 py-2 border-b border-[var(--border)] bg-[var(--background)]/70 flex items-center justify-between text-[11px] font-bold text-[var(--muted-foreground)]">
            <span>AX-G1-HXFD · 各房间效果图</span>
            <span class="tabular-nums">全屋 15 图</span>
          </div>
          <div class="py-1 divide-y divide-[var(--border)]/40" data-rm-list></div>
          <a href="./rooms.html" data-rm-item="all" class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-t border-[var(--border)] bg-[var(--background)]/60 hover:bg-[var(--primary)]/10 text-xs font-bold text-[var(--primary)] transition-colors">
            <span>✨ 全屋理想效果图总览（15 图）</span>
            <span>→</span>
          </a>
          <a href="./living-room.html" data-rm-link class="flex items-center justify-between gap-2 px-3.5 py-2 border-t border-[var(--border)]/60 bg-[var(--background)]/30 hover:bg-[var(--background)] text-[11px] font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
            <span>📁 历史旧家具客厅档案（40 图）</span>
            <span>→</span>
          </a>
        </div>
      </div>
    `;

    const trigger = mount.querySelector('[data-rm-trigger]');
    const caret = mount.querySelector('[data-rm-caret]');
    const panel = mount.querySelector('[data-rm-panel]');
    const list = mount.querySelector('[data-rm-list]');

    let isOpen = false;
    let hoverTimer = null;

    function getActiveItemKey() {
      if (activePage === 'living-room') return 'archive';
      if (activePage === 'rooms') {
        const hash = (window.location.hash || '').replace('#', '');
        if (hash.startsWith('living')) return 'living';
        if (ITEMS.some((i) => i.key === hash)) return hash;
        return 'all';
      }
      return '';
    }

    function renderItems() {
      const currentKey = getActiveItemKey();
      list.innerHTML = ITEMS.map((item) => {
        const active = item.key === currentKey;
        const rowCls = active
          ? 'bg-[var(--primary)]/12 text-[var(--primary)]'
          : 'hover:bg-[var(--background)] text-[var(--foreground)]';
        const badgeCls = active
          ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
          : item.key === 'living'
            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
            : 'bg-[var(--background)] border border-[var(--border)] text-[var(--muted-foreground)]';
        return `
          <a href="${item.href}" role="menuitem" data-rm-link class="flex items-center justify-between gap-2.5 px-3.5 py-2.5 transition-colors ${rowCls}">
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

      panel.querySelectorAll('[data-rm-link]').forEach((a) => {
        a.addEventListener('click', () => {
          setOpen(false);
        });
      });
    }

    function setOpen(next) {
      if (hoverTimer) {
        clearTimeout(hoverTimer);
        hoverTimer = null;
      }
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

    window.addEventListener('hashchange', () => {
      if (activePage === 'rooms') renderItems();
    });

    const footerAll = mount.querySelector('[data-rm-item="all"]');
    if (footerAll) {
      footerAll.addEventListener('click', () => setOpen(false));
    }

    renderItems();
  });
})();
