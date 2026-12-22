/**
 * Interactive controller for /tinh-luong-gross-net/
 */
import {
  SALARY_REGIMES,
  calculateGrossToNet,
  calculateNetToGross,
} from './calculators.js';
import {
  attachMoneyFormatter,
  copyTextWithFeedback,
  formatVND,
  parseMoneyInput,
} from './core.js';

const form = document.getElementById('salary-form');
if (form) {
  const incomeInput = document.getElementById('salary-income');
  const incomeError = document.getElementById('salary-income-error');
  const dependentsInput = document.getElementById('salary-dependents');
  const regimeSelect = document.getElementById('salary-regime');
  const customInsGroup = document.getElementById('custom-ins-group');
  const customInsInput = document.getElementById('salary-custom-ins');
  const copyBtn = document.getElementById('salary-copy-btn');

  const outPrimaryLabel = document.getElementById('out-primary-label');
  const outPrimaryValue = document.getElementById('out-primary-value');
  const outPrimarySub = document.getElementById('out-primary-sub');
  const outSecondaryLabel = document.getElementById('out-secondary-label');
  const outSecondaryValue = document.getElementById('out-secondary-value');
  const outSecondarySub = document.getElementById('out-secondary-sub');
  const outTaxValue = document.getElementById('out-tax-value');
  const outTaxSub = document.getElementById('out-tax-sub');
  const outInsValue = document.getElementById('out-ins-value');
  const outInsSub = document.getElementById('out-ins-sub');

  const segNet = document.getElementById('seg-net');
  const segIns = document.getElementById('seg-ins');
  const segTax = document.getElementById('seg-tax');
  const legendNet = document.getElementById('legend-net');
  const legendIns = document.getElementById('legend-ins');
  const legendTax = document.getElementById('legend-tax');

  const compareCallout = document.getElementById('salary-compare-callout');
  const breakdownBody = document.getElementById('salary-breakdown-body');
  const taxBracketBody = document.getElementById('salary-tax-bracket-body');
  const employerBody = document.getElementById('salary-employer-body');

  let lastResult = null;

  const getRadioValue = (name, fallback) => {
    const checked = form.querySelector(`input[name="${name}"]:checked`);
    return checked ? checked.value : fallback;
  };

  const syncCustomInsuranceVisibility = () => {
    const mode = getRadioValue('ins_mode', 'official');
    customInsGroup.hidden = mode !== 'custom';
  };

  const render = () => {
    const direction = getRadioValue('direction', 'gross-to-net');
    const income = parseMoneyInput(incomeInput.value);
    const dependents = Math.max(0, Math.min(20, Math.floor(Number(dependentsInput.value) || 0)));
    const region = Number(getRadioValue('region', '1')) || 1;
    const regimeId = regimeSelect.value || '2027';
    const insuranceMode = getRadioValue('ins_mode', 'official');
    const customInsuranceBase = parseMoneyInput(customInsInput.value);

    const result =
      direction === 'gross-to-net'
        ? calculateGrossToNet({
            gross: income,
            dependents,
            region,
            regimeId,
            insuranceMode,
            customInsuranceBase,
          })
        : calculateNetToGross({
            net: income,
            dependents,
            region,
            regimeId,
            insuranceMode,
            customInsuranceBase,
          });

    lastResult = result;

    if (direction === 'gross-to-net') {
      outPrimaryLabel.textContent = 'Lương Net thực nhận / tháng';
      outPrimaryValue.textContent = formatVND(result.net);
      outPrimarySub.textContent = `Tương đương ${formatVND(result.net * 12)} / năm (12 tháng)`;
      outSecondaryLabel.textContent = 'Lương Gross đầu vào';
      outSecondaryValue.textContent = formatVND(result.gross);
      outSecondarySub.textContent = `Chi phí công ty trả: ${formatVND(result.employer.totalCost)}`;
    } else {
      outPrimaryLabel.textContent = 'Lương Gross cần thỏa thuận / tháng';
      outPrimaryValue.textContent = formatVND(result.gross);
      outPrimarySub.textContent = `Tương đương ${formatVND(result.gross * 12)} / năm (12 tháng)`;
      outSecondaryLabel.textContent = 'Lương Net mục tiêu';
      outSecondaryValue.textContent = formatVND(result.net);
      outSecondarySub.textContent = `Chi phí công ty trả: ${formatVND(result.employer.totalCost)}`;
    }

    outInsValue.textContent = formatVND(result.insurance.total);
    outInsSub.textContent = `BHXH ${formatVND(result.insurance.bhxh, false)} • BHYT ${formatVND(result.insurance.bhyt, false)} • BHTN ${formatVND(result.insurance.bhtn, false)}`;

    outTaxValue.textContent = formatVND(result.pit);
    outTaxSub.textContent =
      result.taxableIncome > 0
        ? `Trên thu nhập tính thuế ${formatVND(result.taxableIncome)}`
        : 'Chưa đến ngưỡng phải nộp thuế TNCN';

    // Ratio bar
    const base = result.gross > 0 ? result.gross : 1;
    const netPct = (result.net / base) * 100;
    const insPct = (result.insurance.total / base) * 100;
    const taxPct = (result.pit / base) * 100;

    segNet.style.width = `${netPct.toFixed(2)}%`;
    segIns.style.width = `${insPct.toFixed(2)}%`;
    segTax.style.width = `${taxPct.toFixed(2)}%`;
    legendNet.textContent = `Thực nhận: ${netPct.toFixed(1)}%`;
    legendIns.textContent = `Bảo hiểm (10,5%): ${insPct.toFixed(1)}%`;
    legendTax.textContent = `Thuế TNCN: ${taxPct.toFixed(1)}%`;

    // Comparison against legacy 7-bracket pre-2026 rules
    if (regimeId !== 'legacy2025' && result.gross > 0) {
      const legacy = calculateGrossToNet({
        gross: result.gross,
        dependents,
        region,
        regimeId: 'legacy2025',
        insuranceMode,
        customInsuranceBase,
      });
      const taxSaved = legacy.pit - result.pit;
      if (taxSaved > 0) {
        compareCallout.hidden = false;
        compareCallout.textContent = `So với biểu thuế 7 bậc cũ (trước năm 2026), Luật Thuế TNCN mới (giảm trừ 15,5 triệu & biểu 5 bậc) giúp bạn giảm được ${formatVND(taxSaved)} tiền thuế mỗi tháng (~${formatVND(taxSaved * 12)}/năm).`;
      } else {
        compareCallout.hidden = true;
      }
    } else {
      compareCallout.hidden = true;
    }

    // Breakdown table
    breakdownBody.innerHTML = `
      <tr>
        <td>Lương Gross</td>
        <td class="text-end num">${formatVND(result.gross)}</td>
      </tr>
      <tr>
        <td>Bảo hiểm xã hội (8% — trần ${formatVND(result.bhxhCap, false)}đ)</td>
        <td class="text-end num">-${formatVND(result.insurance.bhxh)}</td>
      </tr>
      <tr>
        <td>Bảo hiểm y tế (1,5% — trần ${formatVND(result.bhxhCap, false)}đ)</td>
        <td class="text-end num">-${formatVND(result.insurance.bhyt)}</td>
      </tr>
      <tr>
        <td>Bảo hiểm thất nghiệp (1% — trần Vùng ${result.region}: ${formatVND(result.bhtnCap, false)}đ)</td>
        <td class="text-end num">-${formatVND(result.insurance.bhtn)}</td>
      </tr>
      <tr class="row-total">
        <td>Thu nhập trước thuế</td>
        <td class="text-end num">${formatVND(result.preTaxIncome)}</td>
      </tr>
      <tr>
        <td>Giảm trừ gia cảnh bản thân</td>
        <td class="text-end num">-${formatVND(result.personalDeduction)}</td>
      </tr>
      <tr>
        <td>Giảm trừ người phụ thuộc (${result.dependents} người × ${formatVND(result.regime.dependentDeduction, false)}đ)</td>
        <td class="text-end num">-${formatVND(result.dependentDeductionTotal)}</td>
      </tr>
      <tr>
        <td>Thu nhập tính thuế TNCN</td>
        <td class="text-end num">${formatVND(result.taxableIncome)}</td>
      </tr>
      <tr>
        <td>Thuế thu nhập cá nhân (TNCN)</td>
        <td class="text-end num">-${formatVND(result.pit)}</td>
      </tr>
      <tr class="row-highlight">
        <td>Lương Net thực nhận</td>
        <td class="text-end num">${formatVND(result.net)}</td>
      </tr>
    `;

    // Tax bracket breakdown table
    taxBracketBody.innerHTML =
      result.taxBreakdown
        .map(
          (b, idx) => `
        <tr>
          <td>Bậc ${idx + 1}: ${b.label}</td>
          <td class="text-end num">${Math.round(b.rate * 100)}%</td>
          <td class="text-end num">${formatVND(b.taxablePart)}</td>
          <td class="text-end num">${formatVND(b.taxAmount)}</td>
        </tr>`
        )
        .join('') +
      `<tr class="row-total">
        <td colspan="3">Tổng thuế TNCN phải nộp</td>
        <td class="text-end num">${formatVND(result.pit)}</td>
      </tr>`;

    // Employer cost table
    employerBody.innerHTML = `
      <tr>
        <td>Lương Gross trả người lao động</td>
        <td class="text-end num">${formatVND(result.gross)}</td>
      </tr>
      <tr>
        <td>BHXH doanh nghiệp đóng (17,5%)</td>
        <td class="text-end num">${formatVND(result.employer.bhxh)}</td>
      </tr>
      <tr>
        <td>BHYT doanh nghiệp đóng (3%)</td>
        <td class="text-end num">${formatVND(result.employer.bhyt)}</td>
      </tr>
      <tr>
        <td>BHTN doanh nghiệp đóng (1%)</td>
        <td class="text-end num">${formatVND(result.employer.bhtn)}</td>
      </tr>
      <tr class="row-total">
        <td>Tổng chi phí doanh nghiệp chi trả</td>
        <td class="text-end num">${formatVND(result.employer.totalCost)}</td>
      </tr>
    `;
  };

  attachMoneyFormatter(incomeInput, () => {
    incomeError.textContent = '';
    render();
  });

  attachMoneyFormatter(customInsInput, render);

  incomeInput.addEventListener('blur', () => {
    const val = parseMoneyInput(incomeInput.value);
    if (val <= 0) {
      incomeInput.setAttribute('aria-invalid', 'true');
      incomeError.textContent = 'Vui lòng nhập mức thu nhập lớn hơn 0 đồng.';
    } else {
      incomeInput.removeAttribute('aria-invalid');
      incomeError.textContent = '';
    }
  });

  form.addEventListener('change', () => {
    syncCustomInsuranceVisibility();
    render();
  });

  dependentsInput.addEventListener('input', render);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = parseMoneyInput(incomeInput.value);
    if (val <= 0) {
      incomeInput.setAttribute('aria-invalid', 'true');
      incomeError.textContent = 'Vui lòng nhập mức thu nhập lớn hơn 0 đồng.';
      incomeInput.focus();
      return;
    }
    incomeInput.removeAttribute('aria-invalid');
    incomeError.textContent = '';
    render();
  });

  form.querySelectorAll('[data-preset-salary]').forEach((btn) => {
    btn.addEventListener('click', () => {
      incomeInput.value = Number(btn.dataset.presetSalary).toLocaleString('vi-VN');
      incomeInput.removeAttribute('aria-invalid');
      incomeError.textContent = '';
      render();
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      if (!lastResult) return;
      const summary = [
        `Kết quả tính lương (${SALARY_REGIMES[lastResult.regime.id].shortLabel}) — VinaFin (hesa390.cv)`,
        `- Lương Gross: ${formatVND(lastResult.gross)}`,
        `- Bảo hiểm NLĐ (10,5%): ${formatVND(lastResult.insurance.total)}`,
        `- Thuế TNCN: ${formatVND(lastResult.pit)}`,
        `- Lương Net thực nhận: ${formatVND(lastResult.net)}`,
        `- Tổng chi phí doanh nghiệp: ${formatVND(lastResult.employer.totalCost)}`,
      ].join('\n');
      copyTextWithFeedback(copyBtn, summary);
    });
  }

  syncCustomInsuranceVisibility();
  render();
}
