/**
 * Interactive controller for /tinh-bhxh-mot-lan/
 */
import { calculateBhxhLumpSum } from './calculators.js';
import {
  copyTextWithFeedback,
  formatVND,
  parseMoneyInput,
} from './core.js';

const form = document.getElementById('bhxh-form');
if (form) {
  const periodsWrap = document.getElementById('bhxh-periods');
  const addPeriodBtn = document.getElementById('bhxh-add-period');
  const copyBtn = document.getElementById('bhxh-copy-btn');

  const outTotal = document.getElementById('bhxh-out-total');
  const outTotalSub = document.getElementById('bhxh-out-total-sub');
  const outMbqtl = document.getElementById('bhxh-out-mbqtl');
  const outMbqtlSub = document.getElementById('bhxh-out-mbqtl-sub');
  const outDuration = document.getElementById('bhxh-out-duration');
  const outDurationSub = document.getElementById('bhxh-out-duration-sub');
  const eligibilityCallout = document.getElementById('bhxh-eligibility-callout');
  const summaryBody = document.getElementById('bhxh-summary-body');
  const yearBody = document.getElementById('bhxh-year-body');

  let periods = [
    { fromMonth: 1, fromYear: 2020, toMonth: 12, toYear: 2022, monthlySalary: 8_000_000 },
    { fromMonth: 1, fromYear: 2023, toMonth: 12, toYear: 2025, monthlySalary: 12_000_000 },
  ];

  let lastResult = null;

  const yearOptions = (selected) => {
    let html = '';
    for (let y = 2027; y >= 1990; y--) {
      html += `<option value="${y}"${y === selected ? ' selected' : ''}>${y}</option>`;
    }
    return html;
  };

  const monthOptions = (selected) => {
    let html = '';
    for (let m = 1; m <= 12; m++) {
      html += `<option value="${m}"${m === selected ? ' selected' : ''}>Tháng ${m}</option>`;
    }
    return html;
  };

  const renderPeriodRows = () => {
    periodsWrap.innerHTML = periods
      .map(
        (p, idx) => `
      <div class="period-card" data-period-index="${idx}">
        <div class="toolbar-row" style="margin-block-end: 0.65rem;">
          <strong style="font-size: 0.9rem;">Giai đoạn ${idx + 1}</strong>
          ${
            periods.length > 1
              ? `<button type="button" class="preset-btn" data-remove-period="${idx}" aria-label="Xóa giai đoạn ${idx + 1}">Xóa</button>`
              : ''
          }
        </div>
        <div class="period-grid">
          <div class="form-group">
            <label for="bhxh-fm-${idx}">Từ tháng</label>
            <select id="bhxh-fm-${idx}" data-field="fromMonth">${monthOptions(p.fromMonth)}</select>
          </div>
          <div class="form-group">
            <label for="bhxh-fy-${idx}">Từ năm</label>
            <select id="bhxh-fy-${idx}" data-field="fromYear">${yearOptions(p.fromYear)}</select>
          </div>
          <div class="form-group">
            <label for="bhxh-tm-${idx}">Đến tháng</label>
            <select id="bhxh-tm-${idx}" data-field="toMonth">${monthOptions(p.toMonth)}</select>
          </div>
          <div class="form-group">
            <label for="bhxh-ty-${idx}">Đến năm</label>
            <select id="bhxh-ty-${idx}" data-field="toYear">${yearOptions(p.toYear)}</select>
          </div>
        </div>
        <div class="form-group" style="margin-block-start: 0.65rem;">
          <label for="bhxh-sal-${idx}">Mức lương đóng BHXH (VNĐ/tháng)</label>
          <div class="input-wrap">
            <input
              type="text"
              id="bhxh-sal-${idx}"
              inputmode="numeric"
              data-field="monthlySalary"
              value="${p.monthlySalary.toLocaleString('vi-VN')}"
            >
            <span class="input-suffix">VNĐ</span>
          </div>
        </div>
      </div>`
      )
      .join('');

    periodsWrap.querySelectorAll('[data-period-index]').forEach((card) => {
      const idx = Number(card.dataset.periodIndex);
      card.querySelectorAll('[data-field]').forEach((input) => {
        const field = input.dataset.field;
        const sync = () => {
          if (field === 'monthlySalary') {
            const digits = input.value.replace(/[^\d]/g, '');
            const num = digits ? Number(digits) : 0;
            periods[idx].monthlySalary = num;
            input.value = num > 0 ? num.toLocaleString('vi-VN') : '';
          } else {
            periods[idx][field] = Number(input.value);
          }
          calculateAndRender();
        };
        input.addEventListener(field === 'monthlySalary' ? 'input' : 'change', sync);
      });
    });

    periodsWrap.querySelectorAll('[data-remove-period]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.removePeriod);
        periods.splice(idx, 1);
        renderPeriodRows();
        calculateAndRender();
      });
    });
  };

  const calculateAndRender = () => {
    const res = calculateBhxhLumpSum(periods);
    lastResult = res;

    outTotal.textContent = formatVND(res.lumpSum);
    outTotalSub.textContent = res.underOneYear
      ? 'Đóng dưới 12 tháng: hưởng 22% tổng lương đã đóng (tối đa 2 tháng MBQTL)'
      : `Trước 2014: ${res.yearsBefore2014} năm (×1,5) • Từ 2014: ${res.yearsFrom2014} năm (×2,0)`;

    outMbqtl.textContent = formatVND(res.mbqtl);
    outMbqtlSub.textContent = `Bình quân sau trượt giá trên ${res.totalMonths} tháng`;

    const fullY = Math.floor(res.totalMonths / 12);
    const remM = res.totalMonths % 12;
    outDuration.textContent = `${fullY} năm ${remM} tháng`;
    outDurationSub.textContent = `Tổng ${res.totalMonths} tháng đóng BHXH`;

    if (res.totalMonths === 0) {
      eligibilityCallout.className = 'callout callout-warn';
      eligibilityCallout.textContent =
        'Vui lòng chọn thời gian "Đến tháng/năm" lớn hơn hoặc bằng "Từ tháng/năm" và nhập mức lương đóng lớn hơn 0.';
    } else if (res.hasPreJuly2025) {
      eligibilityCallout.className = 'callout';
      eligibilityCallout.textContent =
        'Lưu ý Luật BHXH 41/2024/QH15: Bạn có thời gian đóng BHXH trước ngày 01/07/2025 nên vẫn thuộc diện được xem xét rút BHXH 1 lần sau 12 tháng nghỉ việc (nếu tổng thời gian đóng dưới 20 năm).';
    } else {
      eligibilityCallout.className = 'callout callout-warn';
      eligibilityCallout.textContent =
        'Lưu ý Luật BHXH 41/2024/QH15: Quá trình đóng bắt đầu từ 01/07/2025 trở đi chỉ được rút BHXH 1 lần trong các trường hợp đặc biệt (đủ tuổi nghỉ hưu nhưng chưa đủ năm đóng, ra nước ngoài định cư, mắc bệnh hiểm nghèo...).';
    }

    summaryBody.innerHTML = `
      <tr>
        <td>Tổng tiền lương đóng BHXH trước trượt giá</td>
        <td class="text-end num">${formatVND(res.totalRawSalary)}</td>
      </tr>
      <tr>
        <td>Tổng tiền lương sau điều chỉnh trượt giá (CV 340/BHXH-CSXH)</td>
        <td class="text-end num">${formatVND(res.totalAdjustedSalary)}</td>
      </tr>
      <tr>
        <td>Mức bình quân tiền lương tháng đóng BHXH (MBQTL)</td>
        <td class="text-end num"><strong>${formatVND(res.mbqtl)}</strong></td>
      </tr>
      <tr>
        <td>Mức hưởng giai đoạn trước 2014 (${res.yearsBefore2014} năm × 1,5 × MBQTL)</td>
        <td class="text-end num">${formatVND(res.amountBefore2014)}</td>
      </tr>
      <tr>
        <td>Mức hưởng giai đoạn từ 2014 trở đi (${res.yearsFrom2014} năm × 2,0 × MBQTL)</td>
        <td class="text-end num">${formatVND(res.amountFrom2014)}</td>
      </tr>
      <tr class="row-highlight">
        <td>Tổng tiền BHXH một lần dự kiến nhận được</td>
        <td class="text-end num">${formatVND(res.lumpSum)}</td>
      </tr>
    `;

    yearBody.innerHTML = res.yearBreakdown
      .map(
        (row) => `
      <tr>
        <td class="num"><strong>${row.year}</strong></td>
        <td class="text-end num">${row.months} tháng</td>
        <td class="text-end num">${row.factor.toFixed(2)}</td>
        <td class="text-end num">${formatVND(row.rawTotal, false)}</td>
        <td class="text-end num"><strong>${formatVND(row.adjustedTotal, false)}</strong></td>
      </tr>`
      )
      .join('');
  };

  addPeriodBtn.addEventListener('click', () => {
    const last = periods[periods.length - 1];
    const nextYear = last ? Math.min(2026, last.toYear + 1) : 2024;
    periods.push({
      fromMonth: 1,
      fromYear: nextYear,
      toMonth: 12,
      toYear: Math.min(2026, nextYear),
      monthlySalary: last ? last.monthlySalary : 10_000_000,
    });
    renderPeriodRows();
    calculateAndRender();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    calculateAndRender();
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      if (!lastResult) return;
      const text = [
        'Kết quả ước tính BHXH một lần 2026 — VinaFin (hesa390.cv)',
        `- Tổng thời gian đóng: ${lastResult.totalMonths} tháng`,
        `- MBQTL sau trượt giá: ${formatVND(lastResult.mbqtl)}`,
        `- Tổng tiền BHXH 1 lần dự kiến: ${formatVND(lastResult.lumpSum)}`,
      ].join('\n');
      copyTextWithFeedback(copyBtn, text);
    });
  }

  renderPeriodRows();
  calculateAndRender();
}
