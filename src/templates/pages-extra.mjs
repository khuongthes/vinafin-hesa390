import { siteConfig } from '../../site.config.mjs';
import { CURRENCY_PAIR_PAGES, BHXH_SLIPPAGE_2026 } from '../assets/calculators.js';
import {
  escapeHtml,
  renderAdSlot,
  renderAffiliateSection,
  renderBreadcrumb,
  renderFaqSection,
} from './layout.mjs';

function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.plain,
      },
    })),
  };
}

function webAppSchema(name, urlPath, description) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    url: `${siteConfig.siteUrl}${urlPath}`,
    description,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'All',
    inLanguage: 'vi-VN',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'VND',
    },
  };
}

export function renderCurrencyPairLinks(activeSlug = '') {
  const links = CURRENCY_PAIR_PAGES.map((pair) => {
    const current = pair.slug === activeSlug ? ' aria-current="page"' : '';
    return `
      <a class="pair-link" href="/ty-gia/${pair.slug}/"${current}>
        <span>${escapeHtml(pair.code)} → VND</span>
        <span style="font-weight: 500; font-size: 0.8125rem; color: var(--ink-muted);">${escapeHtml(pair.shortName)}</span>
      </a>
    `;
  }).join('');

  return `<div class="pair-grid">${links}</div>`;
}

export function getExtraPages() {
  // =========================================================================
  // 1. TÍNH BHXH MỘT LẦN (/tinh-bhxh-mot-lan/)
  // =========================================================================
  const bhxhFaqs = [
    {
      q: 'Công thức tính tiền bảo hiểm xã hội một lần năm 2026 là gì?',
      plain:
        'Mức hưởng BHXH một lần bằng 1,5 tháng mức bình quân tiền lương tháng đóng BHXH (MBQTL) cho mỗi năm đóng trước năm 2014 cộng với 2,0 tháng MBQTL cho mỗi năm đóng từ năm 2014 trở đi. Tiền lương từng năm được nhân với hệ số trượt giá năm 2026 theo Công văn 340/BHXH-CSXH.',
      a: '<p>Theo Điều 70 Luật BHXH 41/2024/QH15: <strong>Mức hưởng = (1,5 × MBQTL × số năm trước 2014) + (2,0 × MBQTL × số năm từ 2014 trở đi)</strong>. Trong đó tiền lương đóng mỗi năm được điều chỉnh theo <strong>hệ số trượt giá năm 2026 (Công văn 340/BHXH-CSXH)</strong>.</p>',
    },
    {
      q: 'Quy tắc làm tròn tháng lẻ khi tính BHXH một lần như thế nào?',
      plain:
        'Khi tổng thời gian đóng từ đủ 12 tháng trở lên, từ 1 đến 6 tháng lẻ được tính là nửa năm (0,5 năm), từ 7 đến 11 tháng lẻ được làm tròn thành 1 năm. Nếu có tháng lẻ ở giai đoạn trước 2014 thì được chuyển sang giai đoạn từ 2014 trở đi để tính hệ số 2,0 có lợi hơn cho người lao động.',
      a: '<p>Khi đủ từ 12 tháng trở lên: <strong>1–6 tháng lẻ tính 0,5 năm</strong>; <strong>7–11 tháng lẻ làm tròn thành 1 năm</strong>. Đặc biệt, tháng lẻ trước năm 2014 được chuyển cộng sang giai đoạn từ 2014 trở đi để hưởng hệ số 2,0.</p>',
    },
    {
      q: 'Ai được rút BHXH một lần sau 12 tháng nghỉ việc theo Luật BHXH 2024?',
      plain:
        'Người lao động có thời gian tham gia BHXH trước ngày 01/07/2025, sau 12 tháng không thuộc đối tượng tham gia BHXH bắt buộc, không tham gia BHXH tự nguyện và có thời gian đóng dưới 20 năm vẫn được rút BHXH một lần. Người bắt đầu đóng từ 01/07/2025 trở đi chỉ được rút trong các trường hợp đặc biệt theo luật định.',
      a: '<p>Người bắt đầu đóng BHXH <strong>trước 01/07/2025</strong> (chưa đủ 20 năm đóng) sau 12 tháng nghỉ việc vẫn được rút BHXH 1 lần. Người mới bắt đầu đóng <strong>từ 01/07/2025</strong> trở đi chỉ được rút khi thuộc diện đặc biệt (đủ tuổi hưu chưa đủ năm đóng, ra nước ngoài định cư, mắc bệnh hiểm nghèo...).</p>',
    },
  ];

  const recentSlippageRows = [
    ['Trước 1995', BHXH_SLIPPAGE_2026.pre1995],
    ['2010 / 2011 / 2012', `${BHXH_SLIPPAGE_2026[2010]} / ${BHXH_SLIPPAGE_2026[2011]} / ${BHXH_SLIPPAGE_2026[2012]}`],
    ['2013 / 2014 / 2015', `${BHXH_SLIPPAGE_2026[2013]} / ${BHXH_SLIPPAGE_2026[2014]} / ${BHXH_SLIPPAGE_2026[2015]}`],
    ['2016 / 2017 / 2018', `${BHXH_SLIPPAGE_2026[2016]} / ${BHXH_SLIPPAGE_2026[2017]} / ${BHXH_SLIPPAGE_2026[2018]}`],
    ['2019 / 2020 / 2021', `${BHXH_SLIPPAGE_2026[2019]} / ${BHXH_SLIPPAGE_2026[2020]} / ${BHXH_SLIPPAGE_2026[2021]}`],
    ['2022 / 2023 / 2024', `${BHXH_SLIPPAGE_2026[2022]} / ${BHXH_SLIPPAGE_2026[2023]} / ${BHXH_SLIPPAGE_2026[2024]}`],
    ['2025 – 2026', '1.00'],
  ]
    .map(
      ([yr, val]) => `<tr><td>${yr}</td><td class="text-end num"><strong>${val}</strong></td></tr>`
    )
    .join('');

  const bhxhPage = {
    path: '/tinh-bhxh-mot-lan/',
    file: 'tinh-bhxh-mot-lan/index.html',
    title: 'Tính BHXH một lần 2026 chuẩn Công văn 340/BHXH-CSXH',
    description:
      'Công cụ tính tiền bảo hiểm xã hội (BHXH) 1 lần chính xác theo Luật BHXH 2024 và bảng hệ số trượt giá năm 2026 (Công văn 340/BHXH-CSXH). Tự động làm tròn tháng lẻ.',
    scripts: ['/assets/bhxh-page.js'],
    jsonLd: [
      webAppSchema(
        'Công cụ Tính BHXH một lần 2026',
        '/tinh-bhxh-mot-lan/',
        'Tính số tiền nhận bảo hiểm xã hội một lần theo hệ số trượt giá 2026 và quy tắc làm tròn tháng lẻ.'
      ),
      faqSchema(bhxhFaqs),
    ],
    bodyHtml: `
      <section class="hero hero-compact">
        <div class="container">
          ${renderBreadcrumb([
            { label: 'Trang chủ', href: '/' },
            { label: 'Tính BHXH một lần 2026', href: '/tinh-bhxh-mot-lan/' },
          ])}
          <h1>Tính tiền Bảo hiểm xã hội (BHXH) một lần 2026</h1>
          <p class="hero-lead">
            Tự động áp dụng <strong>hệ số trượt giá năm 2026 theo Công văn 340/BHXH-CSXH</strong>, quy tắc chuyển tháng lẻ trước 2014 và công thức theo Luật BHXH số 41/2024/QH15.
          </p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="calc-layout">
            <div class="panel calc-panel">
              <form id="bhxh-form" class="form-stack" novalidate>
                <div>
                  <h2 style="margin: 0 0 0.25rem; font-size: 1.05rem;">Quá trình đóng BHXH bắt buộc</h2>
                  <p class="field-hint">Nhập các giai đoạn theo thông tin trên ứng dụng VssID hoặc sổ BHXH.</p>
                </div>

                <div id="bhxh-periods" class="form-stack"></div>

                <div class="toolbar-row">
                  <button type="button" id="bhxh-add-period" class="btn btn-secondary btn-sm">+ Thêm giai đoạn đóng</button>
                  <button type="button" id="bhxh-copy-btn" class="btn btn-subtle btn-sm">Sao chép kết quả</button>
                </div>

                <button type="submit" class="btn btn-primary">Tính tiền BHXH 1 lần</button>
              </form>
            </div>

            <div class="calc-results" aria-live="polite" role="status">
              <div class="kpi-grid kpi-grid-3">
                <div class="kpi-card kpi-card-highlight">
                  <span class="kpi-label">Tiền BHXH 1 lần dự kiến</span>
                  <strong id="bhxh-out-total" class="kpi-value num">—</strong>
                  <span id="bhxh-out-total-sub" class="kpi-sub"></span>
                </div>
                <div class="kpi-card">
                  <span class="kpi-label">Mức bình quân (MBQTL)</span>
                  <strong id="bhxh-out-mbqtl" class="kpi-value num">—</strong>
                  <span id="bhxh-out-mbqtl-sub" class="kpi-sub"></span>
                </div>
                <div class="kpi-card">
                  <span class="kpi-label">Tổng thời gian đóng</span>
                  <strong id="bhxh-out-duration" class="kpi-value num">—</strong>
                  <span id="bhxh-out-duration-sub" class="kpi-sub"></span>
                </div>
              </div>

              <div id="bhxh-eligibility-callout" class="callout"></div>

              <div class="panel">
                <h2 style="margin: 0 0 0.85rem; font-size: 1.05rem;">Diễn giải công thức tính hưởng</h2>
                <div class="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Khoản mục</th>
                        <th class="text-end">Giá trị</th>
                      </tr>
                    </thead>
                    <tbody id="bhxh-summary-body"></tbody>
                  </table>
                </div>
              </div>

              <div class="panel">
                <h2 style="margin: 0 0 0.85rem; font-size: 1.05rem;">Chi tiết điều chỉnh trượt giá từng năm (CV 340/BHXH-CSXH)</h2>
                <div class="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Năm</th>
                        <th class="text-end">Số tháng</th>
                        <th class="text-end">Hệ số 2026</th>
                        <th class="text-end">Tổng lương gốc (₫)</th>
                        <th class="text-end">Sau trượt giá (₫)</th>
                      </tr>
                    </thead>
                    <tbody id="bhxh-year-body"></tbody>
                  </table>
                </div>
              </div>

              <div class="panel">
                <h2 style="margin: 0 0 0.85rem; font-size: 1.05rem;">Tra cứu nhanh hệ số trượt giá BHXH 2026</h2>
                <div class="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Giai đoạn / Năm đóng</th>
                        <th class="text-end">Hệ số điều chỉnh</th>
                      </tr>
                    </thead>
                    <tbody>${recentSlippageRows}</tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          ${renderAffiliateSection('bhxh', 'Quản lý & sinh lời khoản tiền BHXH nhận được')}
          ${renderAdSlot('inArticle', 'Giữa trang Tính BHXH một lần')}
        </div>
      </section>

      ${renderFaqSection(bhxhFaqs)}
    `,
  };

  // =========================================================================
  // 2. TÍNH TRỢ CẤP THẤT NGHIỆP (/tinh-tro-cap-that-nghiep/)
  // =========================================================================
  const bhtnFaqs = [
    {
      q: 'Mức hưởng trợ cấp thất nghiệp tối đa năm 2026 và 2027 là bao nhiêu?',
      plain:
        'Theo Luật Việc làm 74/2025/QH15, mức hưởng trợ cấp thất nghiệp hàng tháng bằng 60% bình quân tiền lương đóng BHTN 6 tháng liền kề, nhưng tối đa không quá 5 lần mức lương tối thiểu vùng. Từ 01/01/2027 theo NĐ 399/2026, mức tối đa đạt 28,5 triệu/tháng (Vùng I), 25,4 triệu (Vùng II), 22,25 triệu (Vùng III) và 20,2 triệu (Vùng IV).',
      a: '<p>Theo Điều 39 <strong>Luật Việc làm 74/2025/QH15</strong>, mức hưởng hàng tháng bằng <strong>60% bình quân lương 6 tháng liền kề</strong>, tối đa bằng <strong>5 lần lương tối thiểu vùng</strong>. Từ 01/01/2027 (NĐ 399/2026), trần trợ cấp tăng lên: Vùng I <strong>28,5 triệu</strong>, Vùng II <strong>25,4 triệu</strong>, Vùng III <strong>22,25 triệu</strong>, Vùng IV <strong>20,2 triệu đ/tháng</strong>.</p>',
    },
    {
      q: 'Đóng bảo hiểm thất nghiệp bao lâu thì được hưởng và hưởng mấy tháng?',
      plain:
        'Bạn cần đóng đủ từ 12 tháng BHTN trở lên trong vòng 24 tháng trước khi chấm dứt hợp đồng. Đóng từ 12 đến 36 tháng được hưởng 3 tháng trợ cấp; sau đó cứ đóng đủ thêm 12 tháng thì được hưởng thêm 1 tháng, tối đa không quá 12 tháng. Tháng lẻ dư giữa các mốc được bảo lưu cho lần sau.',
      a: '<p>Đóng đủ <strong>12 – 36 tháng</strong> hưởng <strong>3 tháng</strong> trợ cấp; cứ đóng đủ thêm <strong>12 tháng</strong> hưởng thêm <strong>1 tháng</strong> (tối đa <strong>12 tháng</strong>). Các tháng lẻ chưa hưởng hết sẽ được bảo lưu cộng dồn.</p>',
    },
    {
      q: 'Tiền trợ cấp thất nghiệp có phải đóng thuế TNCN không?',
      plain:
        'Không. Theo quy định của Luật Thuế thu nhập cá nhân, khoản trợ cấp thất nghiệp thuộc diện thu nhập được miễn thuế TNCN. Ngoài ra, người đang hưởng trợ cấp thất nghiệp còn được cấp thẻ bảo hiểm y tế miễn phí.',
      a: '<p><strong>Không phải đóng thuế TNCN.</strong> Toàn bộ tiền trợ cấp thất nghiệp được miễn thuế và bạn còn được quỹ BHTN đóng <strong>Bảo hiểm y tế (BHYT) miễn phí</strong> trong suốt thời gian hưởng trợ cấp.</p>',
    },
  ];

  const unemploymentPage = {
    path: '/tinh-tro-cap-that-nghiep/',
    file: 'tinh-tro-cap-that-nghiep/index.html',
    title: 'Tính trợ cấp thất nghiệp 2026–2027 chuẩn Luật Việc làm mới',
    description:
      'Công cụ tính mức hưởng bảo hiểm thất nghiệp (BHTN), số tháng hưởng và số tháng bảo lưu chính xác theo Luật Việc làm 74/2025/QH15 và lương tối thiểu vùng 2026–2027.',
    scripts: ['/assets/unemployment-page.js'],
    jsonLd: [
      webAppSchema(
        'Công cụ Tính Trợ cấp thất nghiệp (BHTN) 2026–2027',
        '/tinh-tro-cap-that-nghiep/',
        'Tính tiền trợ cấp thất nghiệp mỗi tháng, số tháng hưởng và trần tối đa theo vùng lương 2026–2027.'
      ),
      faqSchema(bhtnFaqs),
    ],
    bodyHtml: `
      <section class="hero hero-compact">
        <div class="container">
          ${renderBreadcrumb([
            { label: 'Trang chủ', href: '/' },
            { label: 'Tính trợ cấp thất nghiệp 2026–2027', href: '/tinh-tro-cap-that-nghiep/' },
          ])}
          <h1>Tính mức hưởng Trợ cấp thất nghiệp (BHTN) 2026–2027</h1>
          <p class="hero-lead">
            Tính ngay tiền trợ cấp thất nghiệp mỗi tháng, số tháng được hưởng và số tháng bảo lưu theo <strong>Luật Việc làm 74/2025/QH15</strong> và mức trần mới lên tới <strong>28,5 triệu/tháng</strong> từ 01/01/2027.
          </p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="calc-layout">
            <div class="panel calc-panel">
              <form id="bhtn-form" class="form-stack" novalidate>
                <fieldset>
                  <legend>Tiền lương đóng BHTN 6 tháng liền kề</legend>
                  <div class="radio-group">
                    <label class="radio-option">
                      <input type="radio" name="salary_mode" value="stable" checked>
                      <span>Không đổi trong 6 tháng</span>
                    </label>
                    <label class="radio-option">
                      <input type="radio" name="salary_mode" value="variable">
                      <span>Thay đổi theo từng tháng</span>
                    </label>
                  </div>
                </fieldset>

                <div id="bhtn-stable-group" class="form-group">
                  <label for="bhtn-avg-salary">Bình quân lương đóng BHTN 6 tháng cuối (VNĐ)</label>
                  <div class="input-wrap">
                    <input type="text" id="bhtn-avg-salary" name="avg_salary" inputmode="numeric" value="15000000">
                    <span class="input-suffix">VNĐ</span>
                  </div>
                  <div class="preset-row">
                    <button type="button" class="preset-btn" data-preset-bhtn="10000000|24">10tr / 24T</button>
                    <button type="button" class="preset-btn" data-preset-bhtn="20000000|48">20tr / 48T</button>
                    <button type="button" class="preset-btn" data-preset-bhtn="35000000|60">35tr / 60T</button>
                    <button type="button" class="preset-btn" data-preset-bhtn="55000000|72">55tr / 72T</button>
                  </div>
                </div>

                <div id="bhtn-six-months-group" class="form-stack" hidden>
                  <div class="form-row">
                    <div class="form-group"><label for="bhtn-m1">Tháng 1</label><input type="text" id="bhtn-m1" data-bhtn-month="1" inputmode="numeric" value="14000000"></div>
                    <div class="form-group"><label for="bhtn-m2">Tháng 2</label><input type="text" id="bhtn-m2" data-bhtn-month="2" inputmode="numeric" value="14000000"></div>
                    <div class="form-group"><label for="bhtn-m3">Tháng 3</label><input type="text" id="bhtn-m3" data-bhtn-month="3" inputmode="numeric" value="15000000"></div>
                    <div class="form-group"><label for="bhtn-m4">Tháng 4</label><input type="text" id="bhtn-m4" data-bhtn-month="4" inputmode="numeric" value="15000000"></div>
                    <div class="form-group"><label for="bhtn-m5">Tháng 5</label><input type="text" id="bhtn-m5" data-bhtn-month="5" inputmode="numeric" value="16000000"></div>
                    <div class="form-group"><label for="bhtn-m6">Tháng 6</label><input type="text" id="bhtn-m6" data-bhtn-month="6" inputmode="numeric" value="16000000"></div>
                  </div>
                </div>

                <div class="form-group">
                  <label for="bhtn-months">Tổng số tháng đóng BHTN chưa hưởng</label>
                  <input type="number" id="bhtn-months" name="months" min="0" max="480" step="1" value="50">
                  <p class="field-hint">Tối thiểu 12 tháng đóng để đủ điều kiện hưởng (tối đa 12 tháng trợ cấp).</p>
                </div>

                <div class="form-group">
                  <label for="bhtn-regime">Mốc áp dụng mức trần lương tối thiểu vùng</label>
                  <select id="bhtn-regime" name="regime">
                    <option value="2027" selected>Từ 01/01/2027 (NĐ 399/2026 — Trần Vùng I: 28,5tr)</option>
                    <option value="2026">Năm 2026 (NĐ 293/2025 — Trần Vùng I: 26,55tr)</option>
                  </select>
                </div>

                <fieldset>
                  <legend>Vùng lương tối thiểu nơi đóng BHTN tháng cuối</legend>
                  <div class="radio-group">
                    <label class="radio-option"><input type="radio" name="region" value="1" checked><span>Vùng I</span></label>
                    <label class="radio-option"><input type="radio" name="region" value="2"><span>Vùng II</span></label>
                    <label class="radio-option"><input type="radio" name="region" value="3"><span>Vùng III</span></label>
                    <label class="radio-option"><input type="radio" name="region" value="4"><span>Vùng IV</span></label>
                  </div>
                </fieldset>

                <div class="toolbar-row">
                  <button type="submit" class="btn btn-primary" style="flex: 1;">Tính trợ cấp ngay</button>
                  <button type="button" id="bhtn-copy-btn" class="btn btn-secondary">Sao chép</button>
                </div>
              </form>
            </div>

            <div class="calc-results" aria-live="polite" role="status">
              <div class="kpi-grid kpi-grid-3">
                <div class="kpi-card kpi-card-highlight">
                  <span class="kpi-label">Trợ cấp mỗi tháng</span>
                  <strong id="bhtn-out-monthly" class="kpi-value num">—</strong>
                  <span id="bhtn-out-monthly-sub" class="kpi-sub"></span>
                </div>
                <div class="kpi-card">
                  <span class="kpi-label">Thời gian được hưởng</span>
                  <strong id="bhtn-out-months" class="kpi-value num">—</strong>
                  <span id="bhtn-out-months-sub" class="kpi-sub"></span>
                </div>
                <div class="kpi-card">
                  <span class="kpi-label">Tổng tiền nhận dự kiến</span>
                  <strong id="bhtn-out-total" class="kpi-value num">—</strong>
                  <span id="bhtn-out-total-sub" class="kpi-sub"></span>
                </div>
              </div>

              <div id="bhtn-status-callout" class="callout"></div>

              <div class="panel">
                <h2 style="margin: 0 0 0.85rem; font-size: 1.05rem;">Diễn giải chi tiết mức hưởng BHTN</h2>
                <div class="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Khoản mục</th>
                        <th class="text-end">Giá trị</th>
                      </tr>
                    </thead>
                    <tbody id="bhtn-detail-body"></tbody>
                  </table>
                </div>
              </div>

              <div class="panel">
                <h2 style="margin: 0 0 0.85rem; font-size: 1.05rem;">Bảng mức trần trợ cấp thất nghiệp tối đa theo vùng</h2>
                <div class="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Vùng</th>
                        <th class="text-end">Trần năm 2026 (NĐ 293)</th>
                        <th class="text-end">Trần từ 01/01/2027 (NĐ 399)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td>Vùng I</td><td class="text-end num">26.550.000\u00A0₫</td><td class="text-end num"><strong>28.500.000\u00A0₫</strong></td></tr>
                      <tr><td>Vùng II</td><td class="text-end num">23.650.000\u00A0₫</td><td class="text-end num"><strong>25.400.000\u00A0₫</strong></td></tr>
                      <tr><td>Vùng III</td><td class="text-end num">20.700.000\u00A0₫</td><td class="text-end num"><strong>22.250.000\u00A0₫</strong></td></tr>
                      <tr><td>Vùng IV</td><td class="text-end num">18.500.000\u00A0₫</td><td class="text-end num"><strong>20.200.000\u00A0₫</strong></td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          ${renderAffiliateSection('unemployment', 'Hỗ trợ tài chính trong giai đoạn chuyển việc')}
          ${renderAdSlot('inArticle', 'Giữa trang Tính trợ cấp thất nghiệp')}
        </div>
      </section>

      ${renderFaqSection(bhtnFaqs)}
    `,
  };

  // =========================================================================
  // 3. 12 TRANG PROGRAMMATIC SEO TỶ GIÁ CON (/ty-gia/<slug>/)
  // =========================================================================
  const pairPages = CURRENCY_PAIR_PAGES.map((pair) => {
    const urlPath = `/ty-gia/${pair.slug}/`;
    const pairFaqs = [
      {
        q: `1 ${pair.code} (${pair.name}) bằng bao nhiêu tiền Việt Nam hôm nay?`,
        plain: `Tỷ giá ${pair.code} sang VND biến động liên tục theo thị trường ngoại hối quốc tế. Bạn có thể xem con số cập nhật tự động từng giờ ngay tại bảng quy đổi đầu trang VinaFin.`,
        a: `<p>Tỷ giá <strong>1 ${escapeHtml(pair.code)} sang VND</strong> được hệ thống VinaFin đồng bộ tự động mỗi giờ ngay ở bảng quy đổi phía trên. Bạn chỉ cần nhập bất kỳ mệnh giá nào để xem số tiền Việt tương ứng.</p>`,
      },
      {
        q: `Đổi ${pair.shortName} sang VND ở ngân hàng có chênh lệch so với tỷ giá này không?`,
        plain: `Tỷ giá hiển thị là tỷ giá trung tâm (mid-market rate). Khi đổi tiền mặt hoặc chuyển khoản tại ngân hàng thương mại Việt Nam (Vietcombank, BIDV, Techcombank, ACB...), giá mua vào thường thấp hơn và giá bán ra cao hơn khoảng 0,5% đến 2%.`,
        a: `<p>Con số hiển thị là <strong>tỷ giá tham chiếu thị trường (mid-market)</strong>. Khi mua/bán thực tế tại ngân hàng thương mại hoặc quẹt thẻ quốc tế, tỷ giá có thể chênh lệch thêm khoảng 0,5% – 2% tùy phương thức (tiền mặt hay chuyển khoản).</p>`,
      },
    ];

    return {
      path: urlPath,
      file: `ty-gia/${pair.slug}/index.html`,
      title: `Tỷ giá ${pair.code} sang VND hôm nay — Đổi ${pair.shortName} ra tiền Việt`,
      description: `Quy đổi tỷ giá ${pair.code} (${pair.name}) sang VND tự động cập nhật: ${pair.seoHighlight}. Công cụ đổi tiền miễn phí, chính xác tại ${siteConfig.siteName}.`,
      scripts: ['/assets/currency-page.js'],
      jsonLd: [
        webAppSchema(
          `Quy đổi ${pair.code} sang VND — ${pair.name}`,
          urlPath,
          `Công cụ đổi ${pair.name} (${pair.code}) sang đồng Việt Nam (VND) theo tỷ giá tự động cập nhật.`
        ),
        faqSchema(pairFaqs),
      ],
      bodyHtml: `
        <section class="hero hero-compact">
          <div class="container">
            ${renderBreadcrumb([
              { label: 'Trang chủ', href: '/' },
              { label: 'Tỷ giá ngoại tệ', href: '/ty-gia-ngoai-te/' },
              { label: `${pair.code} sang VND`, href: urlPath },
            ])}
            <h1>Đổi ${escapeHtml(pair.code)} sang VND hôm nay (${escapeHtml(pair.name)})</h1>
            <p class="hero-lead">
              Tra cứu nhanh ${escapeHtml(pair.seoHighlight)} theo tỷ giá thị trường quốc tế được đồng bộ tự động liên tục.
            </p>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="calc-layout">
              <div class="panel calc-panel">
                <form
                  id="fx-form"
                  class="form-stack"
                  data-default-from="${escapeHtml(pair.code)}"
                  data-default-to="VND"
                  data-denominations="${pair.denominations.join(',')}"
                  novalidate
                >
                  <div class="form-group">
                    <label for="fx-amount">Số tiền cần quy đổi</label>
                    <input type="number" id="fx-amount" name="amount" min="0" step="any" value="${pair.defaultAmount}">
                  </div>

                  <div class="form-group">
                    <label for="fx-from">Từ tiền tệ</label>
                    <select id="fx-from" name="from"></select>
                  </div>

                  <div class="fx-swap-row">
                    <button type="button" id="fx-swap-btn" class="btn btn-secondary btn-sm">⇅ Đảo chiều VND ↔ ${escapeHtml(pair.code)}</button>
                    <button type="button" id="fx-refresh-btn" class="btn btn-subtle btn-sm">↻ Làm mới</button>
                  </div>

                  <div class="form-group">
                    <label for="fx-to">Sang tiền tệ</label>
                    <select id="fx-to" name="to"></select>
                  </div>

                  <div class="form-group">
                    <span class="field-hint">Chọn nhanh mệnh giá ${escapeHtml(pair.code)}:</span>
                    <div class="preset-row">
                      ${pair.denominations
                        .slice(0, 5)
                        .map(
                          (amt) =>
                            `<button type="button" class="preset-btn" data-fx-pair="${pair.code}|VND|${amt}">${amt.toLocaleString('vi-VN')} ${pair.code}</button>`
                        )
                        .join('')}
                    </div>
                  </div>
                </form>
              </div>

              <div class="calc-results" aria-live="polite" role="status">
                <div class="panel" style="display: grid; gap: 0.75rem;">
                  <div>
                    <span id="fx-status-badge" class="status-badge">Đang đồng bộ tỷ giá ${escapeHtml(pair.code)}...</span>
                  </div>
                  <div>
                    <span class="kpi-label">Kết quả quy đổi ${escapeHtml(pair.code)} → VND</span>
                    <strong id="fx-out-result" class="kpi-value num" style="display: block; font-size: clamp(1.6rem, 3.8cqi, 2.25rem); color: var(--brand-ink);">—</strong>
                  </div>
                  <div style="display: grid; gap: 0.25rem; font-size: 0.9rem; color: var(--ink-secondary);">
                    <span id="fx-out-rate-line" class="num"></span>
                    <span id="fx-out-inverse-line" class="num"></span>
                  </div>
                </div>

                <div class="panel">
                  <h2 style="margin: 0 0 0.85rem; font-size: 1.05rem;">Bảng quy đổi nhanh ${escapeHtml(pair.code)} sang VND</h2>
                  <div class="table-scroll">
                    <table>
                      <thead>
                        <tr>
                          <th>Mệnh giá (${escapeHtml(pair.code)})</th>
                          <th class="text-end">Tiền Việt tương ứng (VND)</th>
                        </tr>
                      </thead>
                      <tbody id="fx-quick-body"></tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            <div class="panel" style="margin-block-start: 1.5rem;">
              <div class="toolbar-row" style="margin-block-end: 0.9rem;">
                <h2 style="margin: 0; font-size: 1.1rem;">Xem tỷ giá các ngoại tệ phổ biến khác</h2>
                <a class="btn btn-secondary btn-sm" href="/ty-gia-ngoai-te/">Bảng tổng hợp 15+ ngoại tệ →</a>
              </div>
              ${renderCurrencyPairLinks(pair.slug)}
            </div>

            ${renderAffiliateSection('currency', `Tối ưu phí giao dịch khi đổi ${pair.code}`)}
            ${renderAdSlot('inArticle', `Quảng cáo trang ${pair.code}/VND`)}
          </div>
        </section>

        ${renderFaqSection(pairFaqs)}
      `,
    };
  });

  return [bhxhPage, unemploymentPage, ...pairPages];
}
