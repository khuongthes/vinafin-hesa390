/**
 * Interactive controller for /tinh-lai-vay/
 */
import { calculateLoan } from './calculators.js';
import {
  attachMoneyFormatter,
  downloadCsv,
  formatCompactVND,
  formatVND,
  parseMoneyInput,
} from './core.js';

const form = document.getElementById('loan-form');
if (form) {
  const principalInput = document.getElementById('loan-principal');
  const principalError = document.getElementById('loan-principal-error');
  const termInput = document.getElementById('loan-term');
  const termUnitSelect = document.getElementById('loan-term-unit');
  const rateInput = document.getElementById('loan-rate');
  const promoMonthsInput = document.getElementById('loan-promo-months');
  const floatingRateInput = document.getElementById('loan-floating-rate');

  const outFirstPay = document.getElementById('loan-out-first');
  const outFirstSub = document.getElementById('loan-out-first-sub');
  const outTotalInterest = document.getElementById('loan-out-interest');
  const outInterestSub = document.getElementById('loan-out-interest-sub');
  const outTotalPayment = document.getElementById('loan-out-total');
  const outTotalSub = document.getElementById('loan-out-total-sub');

  const segPrincipal = document.getElementById('loan-seg-principal');
  const segInterest = document.getElementById('loan-seg-interest');
  const legendPrincipal = document.getElementById('loan-legend-principal');
  const legendInterest = document.getElementById('loan-legend-interest');

  const scheduleBody = document.getElementById('loan-schedule-body');
  const toggleAllBtn = document.getElementById('loan-toggle-all');
  const exportCsvBtn = document.getElementById('loan-export-csv');

  let showAllRows = false;
  let lastResult = null;

  const getMethod = () => {
    const checked = form.querySelector('input[name="loan_method"]:checked');
    return checked ? checked.value : 'reducing';
  };

  const renderSchedule = (result) => {
    const limit = showAllRows ? result.schedule.length : Math.min(24, result.schedule.length);
    const rows = result.schedule.slice(0, limit);

    scheduleBody.innerHTML = rows
      .map(
        (item) => `
      <tr>
        <td class="num">Tháng ${item.month}</td>
        <td class="text-end num">${item.rateAnnual}%</td>
        <td class="text-end num">${formatVND(item.principal, false)}</td>
        <td class="text-end num">${formatVND(item.interest, false)}</td>
        <td class="text-end num"><strong>${formatVND(item.payment, false)}</strong></td>
        <td class="text-end num">${formatVND(item.remainingBalance, false)}</td>
      </tr>`
      )
      .join('');

    if (toggleAllBtn) {
      if (result.schedule.length > 24) {
        toggleAllBtn.hidden = false;
        toggleAllBtn.textContent = showAllRows
          ? 'Thu gọn bảng (24 tháng đầu)'
          : `Xem toàn bộ ${result.schedule.length} tháng`;
      } else {
        toggleAllBtn.hidden = true;
      }
    }
  };

  const render = () => {
    const principal = parseMoneyInput(principalInput.value);
    const termRaw = Math.max(1, Number(termInput.value) || 1);
    const months =
      termUnitSelect.value === 'years'
        ? Math.min(600, Math.round(termRaw * 12))
        : Math.min(600, Math.round(termRaw));
    const annualRate = Math.max(0, Number(rateInput.value) || 0);
    const promoMonths = Math.max(0, Math.floor(Number(promoMonthsInput.value) || 0));
    const floatingRate =
      floatingRateInput.value !== '' ? Math.max(0, Number(floatingRateInput.value) || 0) : null;
    const method = getMethod();

    const result = calculateLoan({
      principal,
      months,
      annualRate,
      method,
      promoMonths,
      floatingRate,
    });
    lastResult = result;

    outFirstPay.textContent = formatVND(result.firstMonthPayment);
    outFirstSub.textContent =
      result.maxMonthlyPayment !== result.firstMonthPayment
        ? `Cao nhất: ${formatVND(result.maxMonthlyPayment)} • Tháng cuối: ${formatVND(result.lastMonthPayment)}`
        : `Tháng cuối: ${formatVND(result.lastMonthPayment)}`;

    outTotalInterest.textContent = formatVND(result.totalInterest);
    const interestRatio =
      result.principal > 0 ? ((result.totalInterest / result.principal) * 100).toFixed(1) : '0';
    outInterestSub.textContent = `Bằng ${interestRatio}% số tiền gốc vay`;

    outTotalPayment.textContent = formatVND(result.totalPayment);
    outTotalSub.textContent = `Trong ${result.months} tháng (${formatCompactVND(result.principal)} gốc + ${formatCompactVND(result.totalInterest)} lãi)`;

    const total = result.totalPayment > 0 ? result.totalPayment : 1;
    const pPct = (result.principal / total) * 100;
    const iPct = (result.totalInterest / total) * 100;
    segPrincipal.style.width = `${pPct.toFixed(2)}%`;
    segInterest.style.width = `${iPct.toFixed(2)}%`;
    legendPrincipal.textContent = `Tiền gốc: ${pPct.toFixed(1)}% (${formatCompactVND(result.principal)})`;
    legendInterest.textContent = `Tiền lãi: ${iPct.toFixed(1)}% (${formatCompactVND(result.totalInterest)})`;

    renderSchedule(result);
  };

  attachMoneyFormatter(principalInput, () => {
    principalError.textContent = '';
    render();
  });

  principalInput.addEventListener('blur', () => {
    const val = parseMoneyInput(principalInput.value);
    if (val <= 0) {
      principalInput.setAttribute('aria-invalid', 'true');
      principalError.textContent = 'Vui lòng nhập số tiền vay lớn hơn 0 đồng.';
    } else {
      principalInput.removeAttribute('aria-invalid');
      principalError.textContent = '';
    }
  });

  [termInput, rateInput, promoMonthsInput, floatingRateInput].forEach((el) => {
    el.addEventListener('input', render);
  });

  form.addEventListener('change', render);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (parseMoneyInput(principalInput.value) <= 0) {
      principalInput.setAttribute('aria-invalid', 'true');
      principalError.textContent = 'Vui lòng nhập số tiền vay lớn hơn 0 đồng.';
      principalInput.focus();
      return;
    }
    render();
  });

  form.querySelectorAll('[data-preset-loan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      principalInput.value = Number(btn.dataset.presetLoan).toLocaleString('vi-VN');
      principalInput.removeAttribute('aria-invalid');
      principalError.textContent = '';
      render();
    });
  });

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener('click', () => {
      showAllRows = !showAllRows;
      if (lastResult) renderSchedule(lastResult);
    });
  }

  if (exportCsvBtn) {
    exportCsvBtn.addEventListener('click', () => {
      if (!lastResult) return;
      downloadCsv(
        `lich-tra-no-vinafin-${lastResult.months}-thang.csv`,
        ['Tháng', 'Lãi suất (%/năm)', 'Tiền gốc (VNĐ)', 'Tiền lãi (VNĐ)', 'Tổng trả tháng (VNĐ)', 'Dư nợ còn lại (VNĐ)'],
        lastResult.schedule.map((r) => [
          r.month,
          r.rateAnnual,
          r.principal,
          r.interest,
          r.payment,
          r.remainingBalance,
        ])
      );
    });
  }

  render();
}
