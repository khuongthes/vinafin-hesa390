import { siteConfig } from '../../site.config.mjs';
import {
  renderAdSlot,
  renderAffiliateSection,
  renderBreadcrumb,
  renderFaqSection,
} from './layout.mjs';
import { renderCurrencyPairLinks } from './pages-extra.mjs';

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

export function getToolPages() {
  // =========================================================================
  // 1. TRANG CHỦ (/)
  // =========================================================================
  const homePage = {
    path: '/',
    file: 'index.html',
    title: 'VinaFin — Công cụ Tài chính Cá nhân Việt Nam',
    description:
      'Bộ công cụ tài chính cá nhân Việt Nam miễn phí: tính lương Gross sang Net chuẩn Luật Thuế TNCN 2026–2027 (5 bậc), tính BHXH một lần 2026, trợ cấp thất nghiệp, lãi vay ngân hàng, tiết kiệm lãi kép và tỷ giá ngoại tệ tự động cập nhật.',
    scripts: ['/assets/home-page.js'],
    jsonLd: [
      webAppSchema(
        'VinaFin — Công cụ Tài chính Cá nhân Việt Nam',
        '/',
        'Tính lương Gross-Net 2026/2027, BHXH 1 lần, trợ cấp thất nghiệp, tính lãi vay, tiết kiệm lãi kép và quy đổi tỷ giá ngoại tệ trực tuyến.'
      ),
    ],
    bodyHtml: `
      <section class="hero">
        <div class="container">
          <span class="hero-kicker">Cập nhật Luật Thuế TNCN 2025, Luật Việc làm 2025 &amp; NĐ 399/2026</span>
          <h1>Công cụ tính toán tài chính cá nhân chuẩn xác cho người Việt</h1>
          <p class="hero-lead">
            Tra cứu nhanh lương Gross–Net theo biểu thuế 5 bậc mới (giảm trừ 15,5 triệu/tháng), tính tiền BHXH một lần theo hệ số trượt giá 2026, trợ cấp thất nghiệp, lịch trả nợ vay ngân hàng, lãi kép tiết kiệm và quy đổi tỷ giá tự động — hoàn toàn miễn phí ngay trên trình duyệt.
          </p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="/tinh-luong-gross-net/">Tính lương Gross–Net 2026/2027</a>
            <a class="btn btn-secondary" href="/tinh-bhxh-mot-lan/">Tính BHXH một lần 2026</a>
          </div>
          <div class="hero-meta">
            <span>✓ 6 công cụ lõi + 12 trang tỷ giá chuyên biệt</span>
            <span>✓ Xử lý 100% trên trình duyệt</span>
            <span>✓ Dữ liệu tỷ giá tự động cập nhật</span>
          </div>
        </div>
      </section>

      <section class="section" aria-labelledby="tools-heading">
        <div class="container">
          <div class="section-header">
            <h2 id="tools-heading">6 công cụ tài chính &amp; bảo hiểm cốt lõi</h2>
            <p>Thiết kế tối giản, kết quả tức thì, cập nhật đúng quy định pháp luật hiện hành</p>
          </div>

          <div class="tool-grid">
            <a class="tool-card" href="/tinh-luong-gross-net/">
              <span class="tool-card-tag">Thu nhập &amp; Thuế</span>
              <h3>Tính lương Gross ↔ Net &amp; Thuế TNCN</h3>
              <p>Quy đổi 2 chiều chính xác theo biểu thuế 5 bậc mới, giảm trừ 15,5 triệu/tháng, trần BHXH 50,6 triệu và lương tối thiểu vùng 2026–2027.</p>
              <span class="tool-card-cta">Mở công cụ →</span>
            </a>

            <a class="tool-card" href="/tinh-bhxh-mot-lan/">
              <span class="tool-card-tag">Bảo hiểm xã hội</span>
              <h3>Tính tiền BHXH một lần 2026</h3>
              <p>Áp dụng đầy đủ bảng hệ số trượt giá 2026 (Công văn 340/BHXH-CSXH), quy tắc làm tròn tháng lẻ và Luật BHXH 41/2024.</p>
              <span class="tool-card-cta">Mở công cụ →</span>
            </a>

            <a class="tool-card" href="/tinh-tro-cap-that-nghiep/">
              <span class="tool-card-tag">Bảo hiểm thất nghiệp</span>
              <h3>Tính trợ cấp thất nghiệp (BHTN)</h3>
              <p>Tính mức hưởng 60%, số tháng hưởng, số tháng bảo lưu và mức trần mới lên tới 28,5 triệu/tháng theo Luật Việc làm 2025.</p>
              <span class="tool-card-cta">Mở công cụ →</span>
            </a>

            <a class="tool-card" href="/tinh-lai-vay/">
              <span class="tool-card-tag">Vay vốn &amp; Trả góp</span>
              <h3>Tính lãi vay ngân hàng &amp; Trả góp</h3>
              <p>Hỗ trợ dư nợ giảm dần, trả đều hàng tháng, lãi ưu đãi kèm thả nổi sau ưu đãi. Xuất lịch trả nợ chi tiết và tải file CSV/Excel.</p>
              <span class="tool-card-cta">Mở công cụ →</span>
            </a>

            <a class="tool-card" href="/tinh-lai-tiet-kiem/">
              <span class="tool-card-tag">Tích lũy tài sản</span>
              <h3>Tính lãi tiết kiệm &amp; Lãi kép</h3>
              <p>Mô phỏng gửi tiết kiệm 1 lần hoặc tích lũy đều hằng tháng với biểu đồ tăng trưởng gốc–lãi theo từng năm.</p>
              <span class="tool-card-cta">Mở công cụ →</span>
            </a>

            <a class="tool-card" href="/ty-gia-ngoai-te/">
              <span class="tool-card-tag">Ngoại tệ tự động</span>
              <h3>Quy đổi tỷ giá ngoại tệ hôm nay</h3>
              <p>Cập nhật tự động 15+ đồng tiền phổ biến (USD, EUR, JPY, KRW, GBP, AUD, SGD...) quy đổi sang VND tức thì.</p>
              <span class="tool-card-cta">Mở công cụ →</span>
            </a>
          </div>

          ${renderAdSlot('topBanner', 'Banner trang chủ')}
        </div>
      </section>

      <section class="section" style="padding-block-start: 0;" aria-labelledby="home-fx-heading">
        <div class="container">
          <div class="panel">
            <div class="section-header" style="margin-block-end: 1rem;">
              <div>
                <h2 id="home-fx-heading">Tỷ giá tham khảo nhanh (VND)</h2>
                <p id="home-fx-status">Đang đồng bộ tỷ giá tự động...</p>
              </div>
              <a class="btn btn-secondary btn-sm" href="/ty-gia-ngoai-te/">Xem đủ 15+ ngoại tệ &amp; Quy đổi →</a>
            </div>
            <div class="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Mã tiền tệ</th>
                    <th>Tên ngoại tệ</th>
                    <th class="text-end">Tỷ giá quy đổi (1 đơn vị)</th>
                  </tr>
                </thead>
                <tbody id="home-fx-body"></tbody>
              </table>
            </div>

            <div style="margin-block-start: 1.25rem;">
              <h3 style="margin: 0 0 0.75rem; font-size: 0.98rem;">Tra cứu nhanh theo từng cặp ngoại tệ phổ biến</h3>
              ${renderCurrencyPairLinks()}
            </div>
          </div>
        </div>
      </section>

      <section class="section" style="padding-block-start: 0;">
        <div class="container">
          <div class="panel prose" style="max-inline-size: none;">
            <h2 style="margin-block-start: 0;">Điểm mới quan trọng về thuế và tiền lương 2026–2027</h2>
            <p>
              Từ kỳ tính thuế năm 2026 trở đi, chính sách thuế thu nhập cá nhân và tiền lương tại Việt Nam có nhiều điều chỉnh lớn giúp người lao động tối ưu thu nhập thực nhận:
            </p>
            <ul>
              <li><strong>Nâng mức giảm trừ gia cảnh:</strong> Bản thân người nộp thuế tăng lên <strong>15,5 triệu đồng/tháng</strong> (186 triệu/năm) và mỗi người phụ thuộc lên <strong>6,2 triệu đồng/tháng</strong> theo Luật Thuế TNCN 2025.</li>
              <li><strong>Rút gọn biểu thuế lũy tiến còn 5 bậc:</strong> Các bậc thuế suất 5%, 10%, 20%, 30% và 35% với khoảng cách nới rộng (10 – 30 – 60 – 100 triệu/tháng), giảm đáng kể số thuế phải nộp ở nhóm thu nhập trung bình và khá.</li>
              <li><strong>Trần đóng BHXH, BHYT đạt 50,6 triệu đồng/tháng:</strong> Tính bằng 20 lần mức lương cơ sở 2.530.000 đồng áp dụng từ 01/07/2026 theo Nghị định 161/2026/NĐ-CP.</li>
              <li><strong>Lương tối thiểu vùng tăng từ 01/01/2027:</strong> Theo Nghị định 399/2026/NĐ-CP, mức tối thiểu Vùng I đạt 5.700.000đ, Vùng II 5.080.000đ, Vùng III 4.450.000đ và Vùng IV 4.040.000đ, kéo theo trần đóng BHTN Vùng I lên 114 triệu đồng/tháng.</li>
            </ul>
          </div>
        </div>
      </section>
    `,
  };

  // =========================================================================
  // 2. CÔNG CỤ TÍNH LƯƠNG GROSS ↔ NET (/tinh-luong-gross-net/)
  // =========================================================================
  const salaryFaqs = [
    {
      q: 'Mức giảm trừ gia cảnh năm 2026 và 2027 là bao nhiêu?',
      plain:
        'Từ kỳ tính thuế năm 2026 (áp dụng theo Luật Thuế TNCN 2025), mức giảm trừ gia cảnh cho bản thân người nộp thuế là 15,5 triệu đồng/tháng (186 triệu đồng/năm) và mỗi người phụ thuộc là 6,2 triệu đồng/tháng (74,4 triệu đồng/năm).',
      a: '<p>Từ kỳ tính thuế năm 2026 theo Luật Thuế TNCN 2025, mức giảm trừ gia cảnh đối với bản thân người nộp thuế là <strong>15,5 triệu đồng/tháng</strong> (186 triệu đồng/năm), và mỗi người phụ thuộc là <strong>6,2 triệu đồng/tháng</strong> (74,4 triệu đồng/năm).</p>',
    },
    {
      q: 'Biểu thuế TNCN 5 bậc mới tính như thế nào?',
      plain:
        'Thu nhập tính thuế hàng tháng được chia theo 5 bậc: đến 10 triệu áp thuế 5%; trên 10 đến 30 triệu áp thuế 10%; trên 30 đến 60 triệu áp thuế 20%; trên 60 đến 100 triệu áp thuế 30%; phần vượt trên 100 triệu áp thuế 35%.',
      a: '<p>Biểu thuế lũy tiến từng phần mới gồm 5 bậc: <strong>5%</strong> (đến 10 triệu), <strong>10%</strong> (trên 10–30 triệu), <strong>20%</strong> (trên 30–60 triệu), <strong>30%</strong> (trên 60–100 triệu) và <strong>35%</strong> (trên 100 triệu đồng/tháng).</p>',
    },
    {
      q: 'Mức trần đóng BHXH, BHYT và BHTN từ 01/01/2027 có thay đổi gì?',
      plain:
        'Trần đóng BHXH và BHYT giữ ở mức 20 lần lương cơ sở (20 × 2,53 triệu = 50,6 triệu đồng/tháng). Riêng trần đóng BHTN tính bằng 20 lần lương tối thiểu vùng tăng lên theo Nghị định 399/2026/NĐ-CP: Vùng I là 114 triệu, Vùng II là 101,6 triệu, Vùng III là 89 triệu, Vùng IV là 80,8 triệu đồng/tháng.',
      a: '<p>Trần đóng <strong>BHXH &amp; BHYT</strong> bằng 20 lần lương cơ sở = <strong>50.600.000 đ/tháng</strong> (lương cơ sở 2,53 triệu theo NĐ 161/2026). Trần đóng <strong>BHTN</strong> từ 01/01/2027 (theo NĐ 399/2026) tăng lên: Vùng I <strong>114 triệu</strong>, Vùng II <strong>101,6 triệu</strong>, Vùng III <strong>89 triệu</strong>, Vùng IV <strong>80,8 triệu đ/tháng</strong>.</p>',
    },
    {
      q: 'Nên đàm phán lương Gross hay lương Net khi đi phỏng vấn?',
      plain:
        'Về bản chất toán học, nếu doanh nghiệp đóng bảo hiểm đầy đủ trên lương thực tế thì Gross và Net quy đổi tương đương nhau. Tuy nhiên, đàm phán lương Gross giúp bạn minh bạch mức đóng bảo hiểm xã hội, quyền lợi hưởng thai sản, thất nghiệp và hoàn thuế cuối năm.',
      a: '<p>Đàm phán <strong>lương Gross</strong> giúp bạn kiểm soát rõ mức lương làm căn cứ đóng BHXH (ảnh hưởng trực tiếp đến trợ cấp thất nghiệp, thai sản và lương hưu) cũng như khoản hoàn thuế TNCN khi quyết toán cuối năm.</p>',
    },
  ];

  const salaryPage = {
    path: '/tinh-luong-gross-net/',
    file: 'tinh-luong-gross-net/index.html',
    title: 'Tính lương Gross sang Net & Thuế TNCN 2026–2027 chuẩn nhất',
    description:
      'Công cụ tính lương Gross sang Net và Net sang Gross chính xác theo Luật Thuế TNCN 2025 (biểu thuế 5 bậc, giảm trừ 15,5 triệu), lương cơ sở 2,53 triệu và lương tối thiểu vùng 2026–2027.',
    scripts: ['/assets/salary-page.js'],
    jsonLd: [
      webAppSchema(
        'Công cụ Tính lương Gross–Net & Thuế TNCN 2026–2027',
        '/tinh-luong-gross-net/',
        'Quy đổi lương Gross sang Net, Net sang Gross và tính thuế thu nhập cá nhân 5 bậc mới nhất tại Việt Nam.'
      ),
      faqSchema(salaryFaqs),
    ],
    bodyHtml: `
      <section class="hero hero-compact">
        <div class="container">
          ${renderBreadcrumb([
            { label: 'Trang chủ', href: '/' },
            { label: 'Tính lương Gross–Net 2026–2027', href: '/tinh-luong-gross-net/' },
          ])}
          <h1>Tính lương Gross ↔ Net &amp; Thuế TNCN 2026–2027</h1>
          <p class="hero-lead">
            Áp dụng chính xác biểu thuế lũy tiến <strong>5 bậc mới</strong> (giảm trừ bản thân 15,5 triệu, người phụ thuộc 6,2 triệu), mức trần BHXH 50,6 triệu và lương tối thiểu vùng theo Nghị định 399/2026/NĐ-CP.
          </p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="calc-layout">
            <div class="panel calc-panel">
              <form id="salary-form" class="form-stack" novalidate>
                <fieldset>
                  <legend>Chiều quy đổi</legend>
                  <div class="radio-group">
                    <label class="radio-option">
                      <input type="radio" name="direction" value="gross-to-net" checked>
                      <span>Gross → Net</span>
                    </label>
                    <label class="radio-option">
                      <input type="radio" name="direction" value="net-to-gross">
                      <span>Net → Gross</span>
                    </label>
                  </div>
                </fieldset>

                <div class="form-group">
                  <label for="salary-income">Thu nhập hàng tháng (VNĐ)</label>
                  <div class="input-wrap">
                    <input
                      type="text"
                      id="salary-income"
                      name="income"
                      inputmode="numeric"
                      value="30000000"
                      required
                      aria-describedby="salary-income-error"
                    >
                    <span class="input-suffix">VNĐ</span>
                  </div>
                  <p id="salary-income-error" class="field-error" role="alert"></p>
                  <div class="preset-row" aria-label="Chọn nhanh mức lương">
                    <button type="button" class="preset-btn" data-preset-salary="15000000">15 tr</button>
                    <button type="button" class="preset-btn" data-preset-salary="25000000">25 tr</button>
                    <button type="button" class="preset-btn" data-preset-salary="35000000">35 tr</button>
                    <button type="button" class="preset-btn" data-preset-salary="50000000">50 tr</button>
                    <button type="button" class="preset-btn" data-preset-salary="80000000">80 tr</button>
                  </div>
                </div>

                <div class="form-group">
                  <label for="salary-regime">Áp dụng quy định pháp luật</label>
                  <select id="salary-regime" name="regime">
                    <option value="2027" selected>Từ 01/01/2027 (NĐ 399/2026 &amp; Thuế 5 bậc)</option>
                    <option value="2026">Năm 2026 từ 01/07 (NĐ 293/2025 &amp; Thuế 5 bậc)</option>
                    <option value="legacy2025">Quy định cũ trước 2026 (Biểu 7 bậc — so sánh)</option>
                  </select>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="salary-dependents">Số người phụ thuộc</label>
                    <input type="number" id="salary-dependents" name="dependents" min="0" max="20" step="1" value="0">
                  </div>
                </div>

                <fieldset>
                  <legend>Vùng lương tối thiểu (tính trần BHTN)</legend>
                  <div class="radio-group">
                    <label class="radio-option">
                      <input type="radio" name="region" value="1" checked>
                      <span>Vùng I</span>
                    </label>
                    <label class="radio-option">
                      <input type="radio" name="region" value="2">
                      <span>Vùng II</span>
                    </label>
                    <label class="radio-option">
                      <input type="radio" name="region" value="3">
                      <span>Vùng III</span>
                    </label>
                    <label class="radio-option">
                      <input type="radio" name="region" value="4">
                      <span>Vùng IV</span>
                    </label>
                  </div>
                  <p class="field-hint">Hà Nội, TP.HCM, Hải Phòng, Bình Dương, Đồng Nai đa số thuộc Vùng I.</p>
                </fieldset>

                <fieldset>
                  <legend>Mức lương đóng bảo hiểm</legend>
                  <div class="radio-group">
                    <label class="radio-option">
                      <input type="radio" name="ins_mode" value="official" checked>
                      <span>Trên lương chính thức</span>
                    </label>
                    <label class="radio-option">
                      <input type="radio" name="ins_mode" value="custom">
                      <span>Mức đóng khác</span>
                    </label>
                  </div>
                </fieldset>

                <div class="form-group" id="custom-ins-group" hidden>
                  <label for="salary-custom-ins">Nhập mức lương đóng bảo hiểm (VNĐ)</label>
                  <div class="input-wrap">
                    <input type="text" id="salary-custom-ins" name="custom_ins" inputmode="numeric" value="6000000">
                    <span class="input-suffix">VNĐ</span>
                  </div>
                </div>

                <div class="toolbar-row">
                  <button type="submit" class="btn btn-primary" style="flex: 1;">Tính lương ngay</button>
                  <button type="button" id="salary-copy-btn" class="btn btn-secondary">Sao chép</button>
                </div>
              </form>
            </div>

            <div class="calc-results" aria-live="polite" role="status">
              <div class="kpi-grid">
                <div class="kpi-card kpi-card-highlight">
                  <span id="out-primary-label" class="kpi-label">Lương Net thực nhận / tháng</span>
                  <strong id="out-primary-value" class="kpi-value num">—</strong>
                  <span id="out-primary-sub" class="kpi-sub"></span>
                </div>

                <div class="kpi-card">
                  <span id="out-secondary-label" class="kpi-label">Lương Gross đầu vào</span>
                  <strong id="out-secondary-value" class="kpi-value num">—</strong>
                  <span id="out-secondary-sub" class="kpi-sub"></span>
                </div>

                <div class="kpi-card">
                  <span class="kpi-label">Tổng bảo hiểm NLĐ đóng (10,5%)</span>
                  <strong id="out-ins-value" class="kpi-value num">—</strong>
                  <span id="out-ins-sub" class="kpi-sub"></span>
                </div>

                <div class="kpi-card">
                  <span class="kpi-label">Thuế TNCN phải nộp</span>
                  <strong id="out-tax-value" class="kpi-value num">—</strong>
                  <span id="out-tax-sub" class="kpi-sub"></span>
                </div>
              </div>

              <div id="salary-compare-callout" class="callout" hidden></div>

              <div class="panel">
                <h2 style="margin: 0 0 0.85rem; font-size: 1.05rem;">Cơ cấu phân bổ thu nhập Gross</h2>
                <div class="ratio-bar-track" aria-hidden="true">
                  <div id="seg-net" class="ratio-seg-net" style="width: 85%;"></div>
                  <div id="seg-ins" class="ratio-seg-ins" style="width: 10%;"></div>
                  <div id="seg-tax" class="ratio-seg-tax" style="width: 5%;"></div>
                </div>
                <div class="ratio-legend">
                  <span class="legend-item"><span class="legend-dot" style="background: var(--brand);"></span><span id="legend-net"></span></span>
                  <span class="legend-item"><span class="legend-dot" style="background: var(--accent-blue);"></span><span id="legend-ins"></span></span>
                  <span class="legend-item"><span class="legend-dot" style="background: var(--accent-amber);"></span><span id="legend-tax"></span></span>
                </div>
              </div>

              <div class="panel">
                <h2 style="margin: 0 0 0.85rem; font-size: 1.05rem;">Diễn giải chi tiết (VNĐ/tháng)</h2>
                <div class="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Khoản mục</th>
                        <th class="text-end">Số tiền</th>
                      </tr>
                    </thead>
                    <tbody id="salary-breakdown-body"></tbody>
                  </table>
                </div>
              </div>

              <div class="panel">
                <h2 style="margin: 0 0 0.85rem; font-size: 1.05rem;">Chi tiết thuế TNCN theo từng bậc</h2>
                <div class="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Bậc thuế</th>
                        <th class="text-end">Thuế suất</th>
                        <th class="text-end">Thu nhập tính thuế</th>
                        <th class="text-end">Tiền thuế</th>
                      </tr>
                    </thead>
                    <tbody id="salary-tax-bracket-body"></tbody>
                  </table>
                </div>
              </div>

              <div class="panel">
                <h2 style="margin: 0 0 0.85rem; font-size: 1.05rem;">Chi phí thực tế doanh nghiệp chi trả</h2>
                <div class="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Khoản mục</th>
                        <th class="text-end">Số tiền</th>
                      </tr>
                    </thead>
                    <tbody id="salary-employer-body"></tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          ${renderAffiliateSection('salary', 'Tối ưu tài chính cho người đi làm')}
          ${renderAdSlot('inArticle', 'Giữa trang Tính lương')}
        </div>
      </section>

      ${renderFaqSection(salaryFaqs)}
    `,
  };

  // =========================================================================
  // 3. CÔNG CỤ TÍNH LÃI VAY NGÂN HÀNG (/tinh-lai-vay/)
  // =========================================================================
  const loanFaqs = [
    {
      q: 'Vay theo dư nợ giảm dần và trả đều hàng tháng (Annuity) khác nhau thế nào?',
      plain:
        'Với dư nợ giảm dần, tiền gốc trả đều mỗi tháng còn tiền lãi giảm dần theo dư nợ còn lại nên tổng tiền trả tháng đầu cao nhất và giảm dần về sau. Với trả đều hàng tháng (Annuity), tổng tiền gốc + lãi bằng nhau mỗi tháng giúp dễ cân đối ngân sách, nhưng tổng tiền lãi cả kỳ sẽ cao hơn một chút.',
      a: '<p><strong>Dư nợ giảm dần:</strong> Gốc chia đều mỗi tháng, lãi giảm dần nên số tiền trả tháng đầu cao nhất và nhẹ dần về sau (tổng lãi thấp hơn). <strong>Trả đều hàng tháng (Annuity):</strong> Tổng tiền góp cố định suốt kỳ ưu đãi, dễ lập kế hoạch chi tiêu hằng tháng.</p>',
    },
    {
      q: 'Lãi suất ưu đãi và lãi suất thả nổi sau ưu đãi là gì?',
      plain:
        'Các ngân hàng thường áp dụng lãi suất ưu đãi thấp trong 6–24 tháng đầu tiên (ví dụ 6%/năm), sau đó chuyển sang lãi suất thả nổi (thường bằng lãi suất tiết kiệm 12 tháng cộng biên độ 3–3,5%/năm). Bạn nên nhập cả hai mức này để tránh sốc dòng tiền khi hết ưu đãi.',
      a: '<p>Ngân hàng thường ưu đãi lãi thấp trong 6–24 tháng đầu, sau đó thả nổi theo thị trường (thường từ 9,5%–11,5%/năm). Nhập cả <strong>số tháng ưu đãi</strong> và <strong>lãi suất thả nổi dự kiến</strong> vào công cụ để tính chính xác áp lực trả nợ dài hạn.</p>',
    },
    {
      q: 'Tỷ lệ trả nợ hàng tháng nên chiếm tối đa bao nhiêu % thu nhập?',
      plain:
        'Nguyên tắc an toàn tài chính cá nhân khuyến nghị tổng số tiền trả nợ hàng tháng không nên vượt quá 35–40% tổng thu nhập ròng (Net) của hộ gia đình để đảm bảo an toàn khi lãi suất thả nổi tăng.',
      a: '<p>Theo nguyên tắc an toàn tài chính, tổng tiền trả nợ gốc và lãi mỗi tháng chỉ nên chiếm tối đa <strong>35% – 40% thu nhập thực nhận</strong> để giữ biên an toàn khi lãi suất biến động.</p>',
    },
  ];

  const loanPage = {
    path: '/tinh-lai-vay/',
    file: 'tinh-lai-vay/index.html',
    title: 'Tính lãi vay ngân hàng & Lịch trả nợ chi tiết theo tháng',
    description:
      'Công cụ tính lãi suất vay mua nhà, mua xe, vay tiêu dùng trả góp theo dư nợ giảm dần hoặc trả đều. Hỗ trợ lãi ưu đãi + thả nổi và xuất bảng lịch trả nợ CSV.',
    scripts: ['/assets/loan-page.js'],
    jsonLd: [
      webAppSchema(
        'Công cụ Tính lãi vay ngân hàng & Trả góp',
        '/tinh-lai-vay/',
        'Tính tiền trả góp hàng tháng, tổng tiền lãi và lịch trả nợ chi tiết khi vay ngân hàng tại Việt Nam.'
      ),
      faqSchema(loanFaqs),
    ],
    bodyHtml: `
      <section class="hero hero-compact">
        <div class="container">
          ${renderBreadcrumb([
            { label: 'Trang chủ', href: '/' },
            { label: 'Tính lãi vay ngân hàng', href: '/tinh-lai-vay/' },
          ])}
          <h1>Tính lãi vay ngân hàng &amp; Bảng lịch trả nợ</h1>
          <p class="hero-lead">
            Ước tính chính xác số tiền gốc và lãi phải trả hàng tháng cho khoản vay mua nhà, mua ô tô hoặc trả góp tiêu dùng — hỗ trợ cả giai đoạn <strong>lãi suất ưu đãi &amp; thả nổi</strong>.
          </p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="calc-layout">
            <div class="panel calc-panel">
              <form id="loan-form" class="form-stack" novalidate>
                <div class="form-group">
                  <label for="loan-principal">Số tiền cần vay (VNĐ)</label>
                  <div class="input-wrap">
                    <input type="text" id="loan-principal" name="principal" inputmode="numeric" value="1000000000" required aria-describedby="loan-principal-error">
                    <span class="input-suffix">VNĐ</span>
                  </div>
                  <p id="loan-principal-error" class="field-error" role="alert"></p>
                  <div class="preset-row" aria-label="Chọn nhanh số tiền vay">
                    <button type="button" class="preset-btn" data-preset-loan="100000000">100 tr</button>
                    <button type="button" class="preset-btn" data-preset-loan="500000000">500 tr</button>
                    <button type="button" class="preset-btn" data-preset-loan="1000000000">1 tỷ</button>
                    <button type="button" class="preset-btn" data-preset-loan="2000000000">2 tỷ</button>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="loan-term">Thời hạn vay</label>
                    <input type="number" id="loan-term" name="term" min="1" max="50" step="1" value="15">
                  </div>
                  <div class="form-group">
                    <label for="loan-term-unit">Đơn vị</label>
                    <select id="loan-term-unit" name="term_unit">
                      <option value="years" selected>Năm</option>
                      <option value="months">Tháng</option>
                    </select>
                  </div>
                </div>

                <div class="form-group">
                  <label for="loan-rate">Lãi suất ban đầu / ưu đãi (%/năm)</label>
                  <div class="input-wrap">
                    <input type="number" id="loan-rate" name="rate" min="0" max="50" step="0.1" value="6.5">
                    <span class="input-suffix">%/năm</span>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="loan-promo-months">Thời gian ưu đãi (tháng)</label>
                    <input type="number" id="loan-promo-months" name="promo_months" min="0" max="360" step="1" value="12">
                    <p class="field-hint">Nhập 0 nếu lãi cố định suốt kỳ.</p>
                  </div>
                  <div class="form-group">
                    <label for="loan-floating-rate">Lãi thả nổi sau ưu đãi (%)</label>
                    <input type="number" id="loan-floating-rate" name="floating_rate" min="0" max="50" step="0.1" value="10.0">
                  </div>
                </div>

                <fieldset>
                  <legend>Phương thức trả nợ</legend>
                  <div class="radio-group" style="grid-template-columns: 1fr;">
                    <label class="radio-option">
                      <input type="radio" name="loan_method" value="reducing" checked>
                      <span>Dư nợ giảm dần (Gốc đều, lãi giảm dần)</span>
                    </label>
                    <label class="radio-option">
                      <input type="radio" name="loan_method" value="annuity">
                      <span>Trả đều hàng tháng (Annuity / PMT)</span>
                    </label>
                    <label class="radio-option">
                      <input type="radio" name="loan_method" value="flat">
                      <span>Lãi phẳng trên dư nợ gốc ban đầu</span>
                    </label>
                  </div>
                </fieldset>

                <button type="submit" class="btn btn-primary">Tính lịch trả nợ</button>
              </form>
            </div>

            <div class="calc-results" aria-live="polite" role="status">
              <div class="kpi-grid kpi-grid-3">
                <div class="kpi-card kpi-card-highlight">
                  <span class="kpi-label">Trả tháng đầu tiên</span>
                  <strong id="loan-out-first" class="kpi-value num">—</strong>
                  <span id="loan-out-first-sub" class="kpi-sub"></span>
                </div>
                <div class="kpi-card">
                  <span class="kpi-label">Tổng tiền lãi phải trả</span>
                  <strong id="loan-out-interest" class="kpi-value num">—</strong>
                  <span id="loan-out-interest-sub" class="kpi-sub"></span>
                </div>
                <div class="kpi-card">
                  <span class="kpi-label">Tổng gốc + lãi</span>
                  <strong id="loan-out-total" class="kpi-value num">—</strong>
                  <span id="loan-out-total-sub" class="kpi-sub"></span>
                </div>
              </div>

              <div class="panel">
                <h2 style="margin: 0 0 0.85rem; font-size: 1.05rem;">Tỷ trọng Tiền gốc và Tiền lãi</h2>
                <div class="ratio-bar-track" aria-hidden="true">
                  <div id="loan-seg-principal" class="ratio-seg-net" style="width: 60%;"></div>
                  <div id="loan-seg-interest" class="ratio-seg-tax" style="width: 40%;"></div>
                </div>
                <div class="ratio-legend">
                  <span class="legend-item"><span class="legend-dot" style="background: var(--brand);"></span><span id="loan-legend-principal"></span></span>
                  <span class="legend-item"><span class="legend-dot" style="background: var(--accent-amber);"></span><span id="loan-legend-interest"></span></span>
                </div>
              </div>

              <div class="panel">
                <div class="toolbar-row" style="margin-block-end: 0.9rem;">
                  <h2 style="margin: 0; font-size: 1.05rem;">Lịch trả nợ chi tiết (VNĐ)</h2>
                  <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                    <button type="button" id="loan-toggle-all" class="btn btn-secondary btn-sm" hidden>Xem tất cả</button>
                    <button type="button" id="loan-export-csv" class="btn btn-subtle btn-sm">Tải file CSV / Excel</button>
                  </div>
                </div>
                <div class="table-scroll table-scroll-tall">
                  <table>
                    <thead>
                      <tr>
                        <th>Kỳ trả</th>
                        <th class="text-end">Lãi suất</th>
                        <th class="text-end">Tiền gốc</th>
                        <th class="text-end">Tiền lãi</th>
                        <th class="text-end">Tổng trả</th>
                        <th class="text-end">Dư nợ còn lại</th>
                      </tr>
                    </thead>
                    <tbody id="loan-schedule-body"></tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          ${renderAffiliateSection('loan', 'Gợi ý giải pháp vay vốn & trả góp')}
          ${renderAdSlot('inArticle', 'Giữa trang Tính lãi vay')}
        </div>
      </section>

      ${renderFaqSection(loanFaqs)}
    `,
  };

  // =========================================================================
  // 4. CÔNG CỤ TÍNH LÃI TIẾT KIỆM & LÃI KÉP (/tinh-lai-tiet-kiem/)
  // =========================================================================
  const savingsFaqs = [
    {
      q: 'Lãi kép là gì và tại sao thời gian lại quan trọng nhất?',
      plain:
        'Lãi kép là việc tiền lãi sinh ra ở kỳ trước tiếp tục được nhập vào gốc để sinh lãi ở kỳ sau. Càng đầu tư hoặc tích lũy đều đặn trong thời gian dài, đường cong tăng trưởng tài sản càng dốc mạnh.',
      a: '<p><strong>Lãi kép</strong> xảy ra khi tiền lãi mỗi kỳ được tái tục nhập vào vốn gốc để tiếp tục sinh lời. Nhờ hiệu ứng tuyết lăn, sau 10–20 năm, phần tiền lãi sinh ra có thể vượt xa tổng số tiền gốc bạn đã bỏ vào.</p>',
    },
    {
      q: 'Gửi tiết kiệm online có an toàn và lãi cao hơn gửi tại quầy không?',
      plain:
        'Gửi tiết kiệm online tại các ngân hàng thương mại Việt Nam được bảo vệ tương đương sổ tiết kiệm giấy theo quy định bảo hiểm tiền gửi, đồng thời thường có lãi suất cao hơn từ 0,1% đến 0,5%/năm do ngân hàng tiết kiệm chi phí vận hành quầy.',
      a: '<p>Tiết kiệm trực tuyến tại các ngân hàng được cấp phép tại Việt Nam có độ an toàn pháp lý tương đương gửi tại quầy và thường được <strong>cộng thêm 0,1% – 0,5%/năm</strong> lãi suất.</p>',
    },
  ];

  const savingsPage = {
    path: '/tinh-lai-tiet-kiem/',
    file: 'tinh-lai-tiet-kiem/index.html',
    title: 'Tính lãi suất gửi tiết kiệm ngân hàng & Lãi kép trực tuyến',
    description:
      'Công cụ tính lãi suất gửi tiết kiệm có kỳ hạn và tính lãi kép tích lũy hàng tháng kèm biểu đồ tăng trưởng tài sản trực quan từng năm.',
    scripts: ['/assets/savings-page.js'],
    jsonLd: [
      webAppSchema(
        'Công cụ Tính lãi tiết kiệm & Lãi kép',
        '/tinh-lai-tiet-kiem/',
        'Tính tiền lãi gửi tiết kiệm ngân hàng và mô phỏng tích lũy lãi kép dài hạn.'
      ),
      faqSchema(savingsFaqs),
    ],
    bodyHtml: `
      <section class="hero hero-compact">
        <div class="container">
          ${renderBreadcrumb([
            { label: 'Trang chủ', href: '/' },
            { label: 'Tính lãi tiết kiệm & Lãi kép', href: '/tinh-lai-tiet-kiem/' },
          ])}
          <h1>Tính lãi suất tiết kiệm &amp; Lãi kép</h1>
          <p class="hero-lead">
            Tính nhanh tiền lãi gửi tiết kiệm ngân hàng hoặc lập kế hoạch tích lũy dài hạn với tiền góp đều hằng tháng và biểu đồ tăng trưởng trực quan.
          </p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="calc-layout">
            <div class="panel calc-panel">
              <form id="savings-form" class="form-stack" novalidate>
                <div class="form-group">
                  <label for="sav-initial">Số tiền gửi ban đầu (VNĐ)</label>
                  <div class="input-wrap">
                    <input type="text" id="sav-initial" name="initial" inputmode="numeric" value="100000000">
                    <span class="input-suffix">VNĐ</span>
                  </div>
                </div>

                <div class="form-group">
                  <label for="sav-monthly">Góp thêm mỗi tháng (VNĐ — nhập 0 nếu gửi 1 lần)</label>
                  <div class="input-wrap">
                    <input type="text" id="sav-monthly" name="monthly" inputmode="numeric" value="5000000">
                    <span class="input-suffix">VNĐ</span>
                  </div>
                </div>

                <div class="form-group">
                  <label for="sav-rate">Lãi suất / Lợi suất kỳ vọng (%/năm)</label>
                  <div class="input-wrap">
                    <input type="number" id="sav-rate" name="rate" min="0" max="50" step="0.1" value="6.0">
                    <span class="input-suffix">%/năm</span>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label for="sav-duration">Thời gian gửi</label>
                    <input type="number" id="sav-duration" name="duration" min="1" max="50" step="1" value="10">
                  </div>
                  <div class="form-group">
                    <label for="sav-unit">Đơn vị</label>
                    <select id="sav-unit" name="unit">
                      <option value="years" selected>Năm</option>
                      <option value="months">Tháng</option>
                    </select>
                  </div>
                </div>

                <div class="form-group">
                  <label for="sav-compound">Kỳ ghép lãi (Tái tục nhập gốc)</label>
                  <select id="sav-compound" name="compound">
                    <option value="monthly" selected>Ghép lãi hàng tháng</option>
                    <option value="quarterly">Ghép lãi hàng quý (3 tháng)</option>
                    <option value="yearly">Ghép lãi hàng năm (12 tháng)</option>
                    <option value="end">Lãi đơn (nhận cuối kỳ, không ghép lãi)</option>
                  </select>
                </div>

                <div class="form-group">
                  <span class="field-hint">Chọn nhanh kịch bản mẫu:</span>
                  <div class="preset-row">
                    <button type="button" class="preset-btn" data-preset-savings="200000000|0|5.8|12|months">Tiết kiệm 200tr / 12T</button>
                    <button type="button" class="preset-btn" data-preset-savings="50000000|5000000|7.5|10|years">Tích lũy 5tr/tháng (10 năm)</button>
                    <button type="button" class="preset-btn" data-preset-savings="100000000|10000000|10|15|years">Đầu tư quỹ 10tr/tháng (15 năm)</button>
                  </div>
                </div>

                <button type="submit" class="btn btn-primary">Tính kết quả tích lũy</button>
              </form>
            </div>

            <div class="calc-results" aria-live="polite" role="status">
              <div class="kpi-grid kpi-grid-3">
                <div class="kpi-card kpi-card-highlight">
                  <span class="kpi-label">Tổng giá trị nhận được</span>
                  <strong id="sav-out-final" class="kpi-value num">—</strong>
                  <span id="sav-out-final-sub" class="kpi-sub"></span>
                </div>
                <div class="kpi-card">
                  <span class="kpi-label">Tổng tiền lãi sinh ra</span>
                  <strong id="sav-out-interest" class="kpi-value num">—</strong>
                  <span id="sav-out-interest-sub" class="kpi-sub"></span>
                </div>
                <div class="kpi-card">
                  <span class="kpi-label">Tổng vốn đã góp</span>
                  <strong id="sav-out-principal" class="kpi-value num">—</strong>
                  <span id="sav-out-principal-sub" class="kpi-sub"></span>
                </div>
              </div>

              <div class="panel">
                <div class="toolbar-row" style="margin-block-end: 0.75rem;">
                  <h2 style="margin: 0; font-size: 1.05rem;">Biểu đồ tăng trưởng tài sản</h2>
                  <div class="ratio-legend" style="margin: 0;">
                    <span class="legend-item"><span class="legend-dot" style="background: var(--accent-blue);"></span>Vốn góp</span>
                    <span class="legend-item"><span class="legend-dot" style="background: var(--brand);"></span>Lãi tích lũy</span>
                  </div>
                </div>
                <div id="sav-chart-wrap" class="chart-box"></div>
              </div>

              <div class="panel">
                <h2 style="margin: 0 0 0.85rem; font-size: 1.05rem;">Bảng tăng trưởng theo từng mốc</h2>
                <div class="table-scroll table-scroll-tall">
                  <table>
                    <thead>
                      <tr>
                        <th>Mốc thời gian</th>
                        <th class="text-end">Tổng vốn góp</th>
                        <th class="text-end">Lãi tích lũy</th>
                        <th class="text-end">Tổng số dư</th>
                      </tr>
                    </thead>
                    <tbody id="sav-growth-body"></tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          ${renderAffiliateSection('savings', 'Kênh gửi tiết kiệm & tích lũy đáng tham khảo')}
          ${renderAdSlot('inArticle', 'Giữa trang Tính lãi tiết kiệm')}
        </div>
      </section>

      ${renderFaqSection(savingsFaqs)}
    `,
  };

  // =========================================================================
  // 5. CÔNG CỤ TỶ GIÁ NGOẠI TỆ TỰ ĐỘNG (/ty-gia-ngoai-te/)
  // =========================================================================
  const fxFaqs = [
    {
      q: 'Tỷ giá trên VinaFin được cập nhật tự động như thế nào?',
      plain:
        'Hệ thống tự động đồng bộ tỷ giá thị trường quốc tế (mid-market rate) định kỳ mỗi giờ thông qua Cloudflare Edge API mà không cần nhập tay, đảm bảo tốc độ phản hồi nhanh và dữ liệu luôn mới.',
      a: '<p>Hệ thống tự động đồng bộ tỷ giá tham chiếu quốc tế (mid-market rate) định kỳ qua máy chủ biên <strong>Cloudflare Edge</strong>. Khi giao dịch mua/bán ngoại tệ thực tế tại ngân hàng thương mại, tỷ giá sẽ có thêm biên độ chênh lệch mua–bán tùy từng ngân hàng.</p>',
    },
    {
      q: 'Tỷ giá mid-market khác gì tỷ giá mua/bán tại ngân hàng?',
      plain:
        'Tỷ giá mid-market là mức trung bình giữa giá mua và giá bán trên thị trường liên ngân hàng. Ngân hàng thương mại và thẻ thanh toán quốc tế thường cộng thêm phí chuyển đổi hoặc chênh lệch từ 0,5% đến 3% so với mức này.',
      a: '<p>Tỷ giá trung tâm/mid-market là điểm giữa của giá mua và bán trên thị trường liên ngân hàng. Khi rút tiền hoặc quẹt thẻ quốc tế, ngân hàng thường áp thêm biên độ chênh lệch và phí chuyển đổi ngoại tệ (thường 1% – 3,5%).</p>',
    },
  ];

  const currencyPage = {
    path: '/ty-gia-ngoai-te/',
    file: 'ty-gia-ngoai-te/index.html',
    title: 'Quy đổi tỷ giá ngoại tệ hôm nay (USD, EUR, JPY, KRW sang VND)',
    description:
      'Công cụ quy đổi tỷ giá ngoại tệ sang tiền Việt Nam (VND) tự động cập nhật: USD, EUR, JPY, KRW, GBP, AUD, SGD, THB, CNY và nhiều đồng tiền phổ biến.',
    scripts: ['/assets/currency-page.js'],
    jsonLd: [
      webAppSchema(
        'Công cụ Quy đổi Tỷ giá Ngoại tệ Tự động',
        '/ty-gia-ngoai-te/',
        'Quy đổi trực tuyến 15+ ngoại tệ phổ biến sang VND với dữ liệu tỷ giá cập nhật tự động.'
      ),
      faqSchema(fxFaqs),
    ],
    bodyHtml: `
      <section class="hero hero-compact">
        <div class="container">
          ${renderBreadcrumb([
            { label: 'Trang chủ', href: '/' },
            { label: 'Tỷ giá ngoại tệ hôm nay', href: '/ty-gia-ngoai-te/' },
          ])}
          <h1>Quy đổi tỷ giá ngoại tệ tự động cập nhật</h1>
          <p class="hero-lead">
            Tra cứu và chuyển đổi nhanh giữa <strong>VND</strong> và 15+ ngoại tệ phổ biến nhất (USD, EUR, Yên Nhật, Won Hàn Quốc, Bảng Anh, Đô la Úc...) theo dữ liệu đồng bộ tự động.
          </p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="calc-layout">
            <div class="panel calc-panel">
              <form id="fx-form" class="form-stack" novalidate>
                <div class="form-group">
                  <label for="fx-amount">Số tiền cần quy đổi</label>
                  <input type="number" id="fx-amount" name="amount" min="0" step="any" value="100">
                </div>

                <div class="form-group">
                  <label for="fx-from">Từ tiền tệ</label>
                  <select id="fx-from" name="from"></select>
                </div>

                <div class="fx-swap-row">
                  <button type="button" id="fx-swap-btn" class="btn btn-secondary btn-sm">⇅ Đảo chiều tiền tệ</button>
                  <button type="button" id="fx-refresh-btn" class="btn btn-subtle btn-sm">↻ Làm mới tỷ giá</button>
                </div>

                <div class="form-group">
                  <label for="fx-to">Sang tiền tệ</label>
                  <select id="fx-to" name="to"></select>
                </div>

                <div class="form-group">
                  <span class="field-hint">Cặp tiền tệ phổ biến:</span>
                  <div class="preset-row">
                    <button type="button" class="preset-btn" data-fx-pair="USD|VND|100">100 USD → VND</button>
                    <button type="button" class="preset-btn" data-fx-pair="EUR|VND|100">100 EUR → VND</button>
                    <button type="button" class="preset-btn" data-fx-pair="JPY|VND|10000">1 Man Yên → VND</button>
                    <button type="button" class="preset-btn" data-fx-pair="KRW|VND|100000">100k Won → VND</button>
                    <button type="button" class="preset-btn" data-fx-pair="VND|USD|10000000">10tr VND → USD</button>
                  </div>
                </div>
              </form>
            </div>

            <div class="calc-results" aria-live="polite" role="status">
              <div class="panel" style="display: grid; gap: 0.75rem;">
                <div>
                  <span id="fx-status-badge" class="status-badge">Đang đồng bộ tỷ giá...</span>
                </div>
                <div>
                  <span class="kpi-label">Kết quả quy đổi</span>
                  <strong id="fx-out-result" class="kpi-value num" style="display: block; font-size: clamp(1.75rem, 4cqi, 2.35rem); color: var(--brand-ink);">—</strong>
                </div>
                <div style="display: grid; gap: 0.25rem; font-size: 0.9rem; color: var(--ink-secondary);">
                  <span id="fx-out-rate-line" class="num"></span>
                  <span id="fx-out-inverse-line" class="num"></span>
                </div>
              </div>

              <div class="panel">
                <h2 style="margin: 0 0 0.85rem; font-size: 1.05rem;">Bảng quy đổi nhanh theo mệnh giá</h2>
                <div class="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Mệnh giá</th>
                        <th class="text-end">Giá trị quy đổi</th>
                      </tr>
                    </thead>
                    <tbody id="fx-quick-body"></tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          <div class="panel" style="margin-block-start: 1.5rem;">
            <h2 style="margin: 0 0 0.85rem; font-size: 1.15rem;">Bảng tỷ giá 15 ngoại tệ phổ biến so với VND</h2>
            <div class="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Mã</th>
                    <th>Tên ngoại tệ</th>
                    <th class="text-end">1 đơn vị = VND</th>
                    <th class="text-end">100 đơn vị = VND</th>
                    <th class="text-end">Thao tác</th>
                  </tr>
                </thead>
                <tbody id="fx-all-rates-body"></tbody>
              </table>
            </div>
          </div>

          <div class="panel" style="margin-block-start: 1.5rem;">
            <h2 style="margin: 0 0 0.85rem; font-size: 1.1rem;">Trang quy đổi chuyên biệt từng cặp ngoại tệ</h2>
            ${renderCurrencyPairLinks()}
          </div>

          ${renderAffiliateSection('currency', 'Tối ưu chi phí khi giao dịch ngoại tệ')}
          ${renderAdSlot('inArticle', 'Giữa trang Tỷ giá ngoại tệ')}
        </div>
      </section>

      ${renderFaqSection(fxFaqs)}
    `,
  };

  return [homePage, salaryPage, loanPage, savingsPage, currencyPage];
}
