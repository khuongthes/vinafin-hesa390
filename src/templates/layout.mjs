import { siteConfig } from '../../site.config.mjs';

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderAdSlot(slotKey, label) {
  const { enabled, publisherId, slots } = siteConfig.adsense;
  const slotId = slots?.[slotKey];

  if (enabled && publisherId && slotId) {
    return `
      <aside class="ad-slot ad-slot-live" aria-label="Quảng cáo">
        <ins class="adsbygoogle"
          style="display:block"
          data-ad-client="${escapeHtml(publisherId)}"
          data-ad-slot="${escapeHtml(slotId)}"
          data-ad-format="auto"
          data-full-width-responsive="true"></ins>
        <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
      </aside>
    `;
  }

  if (enabled && publisherId && !slotId) {
    return '';
  }

  return `
    <aside class="ad-slot" aria-label="Khu vực quảng cáo Google AdSense">
      <div>
        <strong>Vị trí quảng cáo tự động (${escapeHtml(label)})</strong><br>
        <span>Gắn Publisher ID trong <code>site.config.mjs</code> sau khi được duyệt Google AdSense để tự động hiển thị.</span>
      </div>
    </aside>
  `;
}

export function renderAffiliateSection(categoryKey, heading = 'Gợi ý sản phẩm tài chính phù hợp') {
  const items = siteConfig.affiliates?.[categoryKey] || [];
  if (!items.length) return '';

  const cards = items
    .map((item) => {
      const isExternal = /^https?:\/\//i.test(item.url);
      const attrs = isExternal
        ? 'target="_blank" rel="sponsored noopener noreferrer"'
        : '';
      return `
        <article class="affiliate-card">
          <span class="affiliate-badge">${escapeHtml(item.badge)}</span>
          <h4>${escapeHtml(item.title)}</h4>
          <p>${escapeHtml(item.description)}</p>
          <div class="affiliate-footer">
            <span class="affiliate-note">${escapeHtml(item.partnerNote)}</span>
            <a class="btn btn-subtle btn-sm" href="${escapeHtml(item.url)}" ${attrs}>${escapeHtml(item.ctaText)} →</a>
          </div>
        </article>
      `;
    })
    .join('');

  return `
    <section class="affiliate-section" aria-label="${escapeHtml(heading)}">
      <div class="affiliate-header">
        <h2>${escapeHtml(heading)}</h2>
        <span class="affiliate-disclosure">Thông tin tham khảo • Có thể chứa liên kết đối tác</span>
      </div>
      <div class="affiliate-grid">
        ${cards}
      </div>
    </section>
  `;
}

export function renderFaqSection(faqs) {
  if (!faqs?.length) return '';
  const items = faqs
    .map(
      (f) => `
      <details class="faq-item">
        <summary>${escapeHtml(f.q)}</summary>
        <div class="faq-body">${f.a}</div>
      </details>
    `
    )
    .join('');

  return `
    <section class="section" aria-labelledby="faq-heading">
      <div class="container">
        <div class="section-header">
          <h2 id="faq-heading">Câu hỏi thường gặp</h2>
        </div>
        <div class="faq-list">${items}</div>
      </div>
    </section>
  `;
}

export function renderBreadcrumb(items) {
  if (!items?.length) return '';
  const lis = items
    .map((item, idx) => {
      const isLast = idx === items.length - 1;
      if (isLast) {
        return `<li aria-current="page">${escapeHtml(item.label)}</li>`;
      }
      return `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a><span aria-hidden="true"> / </span></li>`;
    })
    .join('');
  return `<nav aria-label="Đường dẫn"><ol class="breadcrumb">${lis}</ol></nav>`;
}

export function renderLayout({
  title,
  description,
  path = '/',
  scripts = [],
  jsonLd = [],
  bodyHtml = '',
  noindex = false,
}) {
  const canonicalUrl = `${siteConfig.siteUrl}${path}`;
  const fullTitle =
    path === '/'
      ? `${siteConfig.siteName} — ${siteConfig.siteFullName.replace(`${siteConfig.siteName} — `, '')}`
      : `${title} | ${siteConfig.siteName}`;

  const navItems = siteConfig.navigation
    .map((item) => {
      const current = item.href === path ? ' aria-current="page"' : '';
      return `<li><a href="${escapeHtml(item.href)}"${current}>${escapeHtml(item.label)}</a></li>`;
    })
    .join('');

  const legalItems = siteConfig.legalLinks
    .map((item) => `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a></li>`)
    .join('');

  const toolFooterItems = siteConfig.navigation
    .filter((i) => i.href !== '/')
    .map((item) => `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a></li>`)
    .join('');

  const adsenseHeadTag =
    siteConfig.adsense.enabled && siteConfig.adsense.publisherId
      ? `<meta name="google-adsense-account" content="${escapeHtml(siteConfig.adsense.publisherId)}">\n  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${escapeHtml(siteConfig.adsense.publisherId)}" crossorigin="anonymous"></script>`
      : '';

  const baseSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.siteName,
    url: siteConfig.siteUrl,
    inLanguage: 'vi-VN',
  };

  const ldScripts = [baseSchema, ...jsonLd]
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join('\n  ');

  const vSuffix = siteConfig.assetVersion ? `?v=${encodeURIComponent(siteConfig.assetVersion)}` : '';
  const moduleScripts = ['/assets/core.js', ...scripts]
    .map((src) => `<script type="module" src="${escapeHtml(src)}${vSuffix}"></script>`)
    .join('\n  ');

  const gscMetaTag = siteConfig.googleSiteVerification
    ? `<meta name="google-site-verification" content="${escapeHtml(siteConfig.googleSiteVerification)}">`
    : '';

  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  ${gscMetaTag}
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  ${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow">'}
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
  <link rel="manifest" href="/manifest.webmanifest">
  <meta name="theme-color" content="#0e6b53">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="${escapeHtml(siteConfig.locale)}">
  <meta property="og:site_name" content="${escapeHtml(siteConfig.siteName)}">
  <meta property="og:title" content="${escapeHtml(fullTitle)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${escapeHtml(fullTitle)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap">
  <link rel="stylesheet" href="/assets/styles.css${vSuffix}">
  ${adsenseHeadTag}
  ${ldScripts}
</head>
<body>
  <a class="skip-link" href="#main-content">Bỏ qua đến nội dung chính</a>

  <header class="site-header">
    <div class="header-inner">
      <a class="site-logo" href="/">
        <img class="site-logo-mark" src="/assets/favicon.svg" alt="" width="32" height="32">
        <span>
          ${escapeHtml(siteConfig.siteName)}
          <span class="site-logo-sub">Tài chính cá nhân Việt Nam</span>
        </span>
      </a>

      <nav class="site-nav" aria-label="Điều hướng chính">
        <button
          class="menu-button"
          type="button"
          popovertarget="site-menu"
          popovertargetaction="toggle"
          aria-controls="site-menu"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
          <span>Menu</span>
        </button>

        <ul id="site-menu" class="site-menu" popover="auto">
          ${navItems}
        </ul>
      </nav>
    </div>
  </header>

  <main id="main-content">
    ${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="site-logo" href="/">
            <img class="site-logo-mark" src="/assets/favicon.svg" alt="" width="32" height="32" loading="lazy">
            <span>${escapeHtml(siteConfig.siteName)}</span>
          </a>
          <p style="margin-block: 0.75rem 0; max-inline-size: 34ch;">
            ${escapeHtml(siteConfig.tagline)} Mọi phép tính xử lý trực tiếp trên trình duyệt của bạn, không lưu thông tin tài chính cá nhân.
          </p>
        </div>

        <div>
          <h2 class="footer-title">Công cụ tài chính</h2>
          <ul class="footer-links">${toolFooterItems}</ul>
        </div>

        <div>
          <h2 class="footer-title">Thông tin &amp; Pháp lý</h2>
          <ul class="footer-links">${legalItems}</ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© 2026–2027 ${escapeHtml(siteConfig.siteName)} (${escapeHtml(siteConfig.domain)}). Công cụ tham khảo miễn phí.</span>
        <span>Cập nhật theo Luật Thuế TNCN 2025 &amp; NĐ 399/2026/NĐ-CP.</span>
      </div>
    </div>
  </footer>

  <div class="scroll-fab no-print" id="scroll-fab" role="group" aria-label="Di chuyển nhanh trong trang" hidden>
    <button type="button" class="scroll-fab-btn" id="scroll-top-btn" aria-label="Lên đầu trang" title="Lên đầu trang">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    </button>
    <button type="button" class="scroll-fab-btn" id="scroll-bottom-btn" aria-label="Xuống cuối trang" title="Xuống cuối trang">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </button>
  </div>

  ${moduleScripts}
</body>
</html>
`;
}
