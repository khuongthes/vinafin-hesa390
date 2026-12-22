/**
 * Interactive controller for /tinh-tro-cap-that-nghiep/
 */
import { calculateUnemploymentBenefit } from './calculators.js';
import {
  attachMoneyFormatter,
  copyTextWithFeedback,
  formatVND,
  parseMoneyInput,
} from './core.js';

const form = document.getElementById('bhtn-form');
if (form) {
  const avgInput = document.getElementById('bhtn-avg-salary');
  const stableGroup = document.getElementById('bhtn-stable-group');
  const sixMonthsGroup = document.getElementById('bhtn-six-months-group');
  const sixMonthInputs = Array.from(form.querySelectorAll('[data-bhtn-month]'));
  const monthsInput = document.getElementById('bhtn-months');
  const regimeSelect = document.getElementById('bhtn-regime');
  const copyBtn = document.getElementById('bhtn-copy-btn');

  const outMonthly = document.getElementById('bhtn-out-monthly');
  const outMonthlySub = document.getElementById('bhtn-out-monthly-sub');
  const outMonths = document.getElementById('bhtn-out-months');
  const outMonthsSub = document.getElementById('bhtn-out-months-sub');
  const outTotal = document.getElementById('bhtn-out-total');
  const outTotalSub = document.getElementById('bhtn-out-total-sub');
  const statusCallout = document.getElementById('bhtn-status-callout');
  const detailBody = document.getElementById('bhtn-detail-body');

  let lastResult = null;

  const getRadio = (name, fallback) => {
    const el = form.querySelector(`input[name="${name}"]:checked`);
    return el ? el.value : fallback;
  };

  const syncMode = () => {
    const mode = getRadio('salary_mode', 'stable');
    stableGroup.hidden = mode !== 'stable';
    sixMonthsGroup.hidden = mode !== 'variable';
  };

  const getEffectiveAvgSalary = () => {
    const mode = getRadio('salary_mode', 'stable');
    if (mode === 'stable') {
      return parseMoneyInput(avgInput.value);
    }
    const vals = sixMonthInputs.map((inp) => parseMoneyInput(inp.value));
    const sum = vals.reduce((a, b) => a + b, 0);
    return sum / 6;
  };

  const render = () => {
    const avgSalary6Months = getEffectiveAvgSalary();
    const totalMonths = Math.max(0, Math.floor(Number(monthsInput.value) || 0));
    const region = Number(getRadio('region', '1')) || 1;
    const regimeId = regimeSelect.value || '2027';

    const res = calculateUnemploymentBenefit({
      avgSalary6Months,
      totalMonths,
      region,
      regimeId,
    });
    lastResult = res;

    outMonthly.textContent = formatVND(res.monthlyBenefit);
    outMonthlySub.textContent = res.isCapped
      ? `Đã chạm trần tối đa Vùng ${res.region} (${formatVND(res.maxMonthlyCap)})`
      : `60% bình quân lương 6 tháng (${formatVND(res.avgSalary6Months)})`;

    outMonths.textContent = `${res.benefitMonths} tháng`;
    outMonthsSub.textContent =
      res.reservedMonths > 0
        ? `Còn bảo lưu ${res.reservedMonths} tháng cho lần hưởng sau`
        : res.eligible
          ? 'Không còn tháng lẻ dư bảo lưu'
          : 'Cần tối thiểu 12 tháng đóng BHTN';

    outTotal.textContent = formatVND(res.totalBenefit);
    outTotalSub.textContent = res.eligible
      ? `Trợ cấp miễn thuế TNCN • Kèm thẻ BHYT miễn phí`
      : 'Chưa đủ điều kiện tối thiểu 12 tháng đóng';

    if (!res.eligible) {
      statusCallout.className = 'callout callout-warn';
      statusCallout.textContent =
        'Bạn cần đóng Bảo hiểm thất nghiệp từ đủ 12 tháng trở lên trong thời gian 24 tháng trước khi chấm dứt hợp đồng lao động để đủ điều kiện hưởng trợ cấp thất nghiệp.';
    } else if (res.isCapped) {
      statusCallout.className = 'callout';
      statusCallout.textContent = `Mức 60% lương bình quân (${formatVND(res.rawMonthlyBenefit)}) vượt trần tối đa theo Luật Việc làm 2025 (5 × lương tối thiểu Vùng ${res.region} = ${formatVND(res.maxMonthlyCap)}), nên bạn sẽ nhận mức trần ${formatVND(res.maxMonthlyCap)}/tháng.`;
    } else {
      statusCallout.className = 'callout';
      statusCallout.textContent = `Theo Luật Việc làm 74/2025/QH15, hãy nộp hồ sơ hưởng trợ cấp thất nghiệp tại Trung tâm Dịch vụ việc làm trong vòng 03 tháng kể từ ngày chấm dứt hợp đồng lao động.`;
    }

    detailBody.innerHTML = `
      <tr>
        <td>Mức bình quân tiền lương đóng BHTN 6 tháng liền kề</td>
        <td class="text-end num">${formatVND(res.avgSalary6Months)}</td>
      </tr>
      <tr>
        <td>60% bình quân tiền lương tháng (trước khi áp trần)</td>
        <td class="text-end num">${formatVND(res.rawMonthlyBenefit)}</td>
      </tr>
      <tr>
        <td>Lương tối thiểu Vùng ${res.region} (${res.regime.shortLabel})</td>
        <td class="text-end num">${formatVND(res.regionWage)}</td>
      </tr>
      <tr>
        <td>Mức hưởng tối đa theo quy định (5 × lương tối thiểu vùng)</td>
        <td class="text-end num">${formatVND(res.maxMonthlyCap)}</td>
      </tr>
      <tr class="row-total">
        <td>Mức trợ cấp thất nghiệp thực nhận mỗi tháng</td>
        <td class="text-end num">${formatVND(res.monthlyBenefit)}</td>
      </tr>
      <tr>
        <td>Số tháng được hưởng trợ cấp thất nghiệp</td>
        <td class="text-end num">${res.benefitMonths} tháng</td>
      </tr>
      <tr>
        <td>Số tháng đóng BHTN được bảo lưu cho lần sau</td>
        <td class="text-end num">${res.reservedMonths} tháng</td>
      </tr>
      <tr class="row-highlight">
        <td>Tổng số tiền trợ cấp thất nghiệp dự kiến nhận</td>
        <td class="text-end num">${formatVND(res.totalBenefit)}</td>
      </tr>
    `;
  };

  attachMoneyFormatter(avgInput, render);
  sixMonthInputs.forEach((inp) => attachMoneyFormatter(inp, render));

  monthsInput.addEventListener('input', render);
  form.addEventListener('change', () => {
    syncMode();
    render();
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    render();
  });

  form.querySelectorAll('[data-preset-bhtn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [sal, mos] = btn.dataset.presetBhtn.split('|');
      avgInput.value = Number(sal).toLocaleString('vi-VN');
      monthsInput.value = mos;
      render();
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      if (!lastResult) return;
      const text = [
        `Kết quả ước tính Trợ cấp thất nghiệp (${lastResult.regime.shortLabel}) — VinaFin (hesa390.cv)`,
        `- Mức hưởng mỗi tháng: ${formatVND(lastResult.monthlyBenefit)}`,
        `- Thời gian hưởng: ${lastResult.benefitMonths} tháng (bảo lưu ${lastResult.reservedMonths} tháng)`,
        `- Tổng tiền dự kiến nhận: ${formatVND(lastResult.totalBenefit)}`,
      ].join('\n');
      copyTextWithFeedback(copyBtn, text);
    });
  }

  syncMode();
  render();
}
