/**
 * Shared client utilities for VinaFin:
 * - Responsive single-tree popover navbar controller (Modern Web Guidance)
 * - Vietnamese currency formatting & parsing
 * - Clipboard & CSV export helpers
 * - Live exchange-rate API client with fallback
 */

import { FALLBACK_VND_PER_UNIT } from './calculators.js';

const vndFormatter = new Intl.NumberFormat('vi-VN', {
  maximumFractionDigits: 0,
});

const decimalFormatter = new Intl.NumberFormat('vi-VN', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function formatVND(value, withUnit = true) {
  const num = Number.isFinite(Number(value)) ? Math.round(Number(value)) : 0;
  return withUnit ? `${vndFormatter.format(num)}\u00A0₫` : vndFormatter.format(num);
}

export function formatCompactVND(value) {
  const num = Number(value) || 0;
  const abs = Math.abs(num);
  if (abs >= 1_000_000_000) {
    return `${decimalFormatter.format(num / 1_000_000_000)} tỷ`;
  }
  if (abs >= 1_000_000) {
    return `${decimalFormatter.format(num / 1_000_000)} tr`;
  }
  if (abs >= 1_000) {
    return `${decimalFormatter.format(num / 1_000)} nghìn`;
  }
  return vndFormatter.format(Math.round(num));
}

export function formatNumber(value, maxDecimals = 2) {
  const num = Number(value);
  if (!Number.isFinite(num)) return '0';
  return new Intl.NumberFormat('vi-VN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  }).format(num);
}

export function parseMoneyInput(raw) {
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : 0;
  const cleaned = String(raw || '').replace(/[^\d]/g, '');
  if (!cleaned) return 0;
  return Number(cleaned);
}

export function attachMoneyFormatter(inputEl, onValidChange) {
  if (!inputEl) return;

  const formatCurrent = () => {
    const val = parseMoneyInput(inputEl.value);
    inputEl.value = val > 0 ? vndFormatter.format(val) : '';
  };

  inputEl.addEventListener('input', () => {
    const rawDigits = inputEl.value.replace(/[^\d]/g, '');
    if (!rawDigits) {
      inputEl.value = '';
    } else {
      const formatted = vndFormatter.format(Number(rawDigits));
      inputEl.value = formatted;
    }
    inputEl.removeAttribute('aria-invalid');
    if (typeof onValidChange === 'function') onValidChange();
  });

  inputEl.addEventListener('blur', () => {
    formatCurrent();
  });

  formatCurrent();
}

export function copyTextWithFeedback(buttonEl, text) {
  if (!navigator.clipboard) return;
  const original = buttonEl.textContent;
  navigator.clipboard.writeText(text).then(() => {
    buttonEl.textContent = 'Đã sao chép kết quả';
    setTimeout(() => {
      buttonEl.textContent = original;
    }, 2000);
  });
}

export function downloadCsv(filename, headers, rows) {
  const escapeCell = (val) => {
    const str = String(val ?? '');
    if (/[",\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const lines = [
    headers.map(escapeCell).join(','),
    ...rows.map((r) => r.map(escapeCell).join(',')),
  ];
  // UTF-8 BOM so Microsoft Excel opens Vietnamese accents cleanly
  const blob = new Blob([`\uFEFF${lines.join('\r\n')}`], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function fetchExchangeRates() {
  try {
    const res = await fetch('/api/rates', {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data && data.vndPerUnit && data.vndPerUnit.USD) {
      return data;
    }
    throw new Error('Invalid rates payload');
  } catch {
    return {
      base: 'VND',
      live: false,
      source: 'Tỷ giá tham khảo cục bộ',
      updatedAt: new Date().toISOString(),
      vndPerUnit: FALLBACK_VND_PER_UNIT,
    };
  }
}

export function formatUpdatedTime(isoString) {
  try {
    const dt = new Date(isoString);
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(dt);
  } catch {
    return '';
  }
}

/**
 * Single-tree responsive navbar controller following Modern Web Guidance:
 * - Conditionally loads popover polyfill only if unsupported
 * - Measures natural inline fit via ResizeObserver without hardcoded breakpoints
 * - Uses temporary `is-measuring` class to prevent resize flicker
 */
export function initNavbar() {
  const header = document.querySelector('.site-header');
  const inner = header?.querySelector('.header-inner');
  const menu = document.getElementById('site-menu');
  if (!header || !inner || !menu) return;

  if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
    import('https://unpkg.com/@oddbird/popover-polyfill@0.4.2/dist/popover.min.js').catch(() => {});
  }

  let lastCollapsedWidth = 0;

  const updateLayout = () => {
    const isCurrentlyWide = header.classList.contains('is-wide');
    const currentWidth = header.clientWidth;

    if (!isCurrentlyWide && currentWidth <= lastCollapsedWidth && lastCollapsedWidth > 0) {
      return;
    }

    const wasOpen = menu.matches(':popover-open');
    header.classList.add('is-measuring');
    header.classList.add('is-wide');
    menu.removeAttribute('popover');

    const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;

    if (fitsInline) {
      lastCollapsedWidth = 0;
    } else {
      header.classList.remove('is-wide');
      menu.setAttribute('popover', 'auto');
      lastCollapsedWidth = currentWidth;
      if (wasOpen && typeof menu.showPopover === 'function') {
        try {
          menu.showPopover();
        } catch {
          // Ignore if polyfill not ready
        }
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove('is-measuring');
    });
  };

  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(updateLayout);
    observer.observe(header);
    observer.observe(menu);
  }

  updateLayout();
}

/**
 * Floating quick scroll controls (top / bottom) with rAF throttling and reduced-motion support.
 */
export function initScrollControls() {
  const wrap = document.getElementById('scroll-fab');
  const topBtn = document.getElementById('scroll-top-btn');
  const bottomBtn = document.getElementById('scroll-bottom-btn');
  if (!wrap || !topBtn || !bottomBtn) return;

  const getBehavior = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: getBehavior() });
  });

  bottomBtn.addEventListener('click', () => {
    const maxScroll = document.documentElement.scrollHeight;
    window.scrollTo({ top: maxScroll, behavior: getBehavior() });
  });

  let ticking = false;
  const syncState = () => {
    ticking = false;
    const docHeight = document.documentElement.scrollHeight;
    const viewHeight = window.innerHeight;
    const scrollable = docHeight > viewHeight + 120;

    wrap.hidden = !scrollable;
    if (!scrollable) return;

    const y = window.scrollY || document.documentElement.scrollTop || 0;
    const atTop = y <= 60;
    const atBottom = y + viewHeight >= docHeight - 40;

    topBtn.disabled = atTop;
    bottomBtn.disabled = atBottom;
  };

  const onScrollOrResize = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(syncState);
    }
  };

  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize, { passive: true });
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(onScrollOrResize).observe(document.body);
  }
  syncState();
}

// Auto-initialize navigation and scroll controls on every page
initNavbar();
initScrollControls();
