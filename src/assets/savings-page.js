/**
 * Interactive controller for /tinh-lai-tiet-kiem/
 */
import { calculateSavings } from './calculators.js';
import {
  attachMoneyFormatter,
  formatCompactVND,
  formatVND,
  parseMoneyInput,
} from './core.js';

const form = document.getElementById('savings-form');
if (form) {
  const initialInput = document.getElementById('sav-initial');
  const monthlyInput = document.getElementById('sav-monthly');
  const rateInput = document.getElementById('sav-rate');
  const durationInput = document.getElementById('sav-duration');
  const unitSelect = document.getElementById('sav-unit');
  const compoundSelect = document.getElementById('sav-compound');

  const outFinal = document.getElementById('sav-out-final');
  const outFinalSub = document.getElementById('sav-out-final-sub');
  const outInterest = document.getElementById('sav-out-interest');
  const outInterestSub = document.getElementById('sav-out-interest-sub');
  const outPrincipal = document.getElementById('sav-out-principal');
  const outPrincipalSub = document.getElementById('sav-out-principal-sub');

  const chartWrap = document.getElementById('sav-chart-wrap');
  const growthBody = document.getElementById('sav-growth-body');

  const renderSvgChart = (points) => {
    if (!points.length) {
      chartWrap.innerHTML = '';
      return;
    }

    // Show up to 12 evenly sampled bars so labels remain crisp on all screens
    let sampled = points;
    if (points.length > 12) {
      const step = Math.ceil(points.length / 12);
      sampled = points.filter((_, idx) => idx % step === 0 || idx === points.length - 1);
    }

    const width = 660;
    const height = 240;
    const padLeft = 76;
    const padRight = 16;
    const padTop = 18;
    const padBottom = 34;
    const plotW = width - padLeft - padRight;
    const plotH = height - padTop - padBottom;
    const maxVal = Math.max(1, ...sampled.map((p) => p.balance));

    const barGap = 10;
    const barW = Math.max(14, (plotW - barGap * (sampled.length - 1)) / sampled.length);

    const gridLines = [0, 0.25, 0.5, 0.75, 1].map((ratio) => {
      const y = padTop + plotH * (1 - ratio);
      const val = maxVal * ratio;
      return `
        <line x1="${padLeft}" y1="${y.toFixed(1)}" x2="${width - padRight}" y2="${y.toFixed(1)}" stroke="currentColor" stroke-opacity="0.12" stroke-dasharray="3 3" />
        <text x="${padLeft - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="currentColor" fill-opacity="0.65">${formatCompactVND(val)}</text>
      `;
    });

    const bars = sampled.map((pt, idx) => {
      const x = padLeft + idx * (barW + barGap);
      const totalH = (pt.balance / maxVal) * plotH;
      const principalH = (pt.principal / maxVal) * plotH;
      const interestH = Math.max(0, totalH - principalH);
      const yPrincipal = padTop + plotH - principalH;
      const yInterest = yPrincipal - interestH;

      return `
        <g>
          <rect x="${x.toFixed(1)}" y="${yPrincipal.toFixed(1)}" width="${barW.toFixed(1)}" height="${principalH.toFixed(1)}" rx="3" fill="var(--accent-blue)" />
          <rect x="${x.toFixed(1)}" y="${yInterest.toFixed(1)}" width="${barW.toFixed(1)}" height="${interestH.toFixed(1)}" rx="3" fill="var(--brand)" />
          <text x="${(x + barW / 2).toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="11" fill="currentColor" fill-opacity="0.72">${pt.label}</text>
        </g>
      `;
    });

    chartWrap.innerHTML = `
      <svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Biểu đồ tăng trưởng gốc và lãi kép theo thời gian">
        ${gridLines.join('')}
        ${bars.join('')}
      </svg>
    `;
  };

  const render = () => {
    const initialDeposit = parseMoneyInput(initialInput.value);
    const monthlyContribution = parseMoneyInput(monthlyInput.value);
    const annualRate = Math.max(0, Number(rateInput.value) || 0);
    const durRaw = Math.max(1, Number(durationInput.value) || 1);
    const months =
      unitSelect.value === 'years'
        ? Math.min(600, Math.round(durRaw * 12))
        : Math.min(600, Math.round(durRaw));
    const compoundFrequency = compoundSelect.value || 'monthly';

    const result = calculateSavings({
      initialDeposit,
      monthlyContribution,
      annualRate,
      months,
      compoundFrequency,
    });

    outFinal.textContent = formatVND(result.finalBalance);
    outFinalSub.textContent = `Sau ${result.months} tháng (${(result.months / 12).toFixed(1)} năm) ở mức ${result.annualRate}%/năm`;

    outInterest.textContent = formatVND(result.totalInterest);
    outInterestSub.textContent = `Tỷ suất sinh lời ròng: +${result.effectiveYieldPct}% trên tổng vốn góp`;

    outPrincipal.textContent = formatVND(result.totalPrincipal);
    outPrincipalSub.textContent =
      result.monthlyContribution > 0
        ? `Gốc đầu ${formatCompactVND(result.initialDeposit)} + góp thêm ${formatCompactVND(result.monthlyContribution * result.months)}`
        : 'Gửi một lần, không góp thêm hàng tháng';

    renderSvgChart(result.yearlyPoints);

    growthBody.innerHTML = result.yearlyPoints
      .map(
        (pt) => `
      <tr>
        <td>${pt.label}</td>
        <td class="text-end num">${formatVND(pt.principal)}</td>
        <td class="text-end num">${formatVND(pt.interest)}</td>
        <td class="text-end num"><strong>${formatVND(pt.balance)}</strong></td>
      </tr>`
      )
      .join('');
  };

  attachMoneyFormatter(initialInput, render);
  attachMoneyFormatter(monthlyInput, render);

  [rateInput, durationInput].forEach((el) => el.addEventListener('input', render));
  form.addEventListener('change', render);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    render();
  });

  form.querySelectorAll('[data-preset-savings]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [initVal, monthVal, rateVal, durVal, unitVal] = btn.dataset.presetSavings.split('|');
      initialInput.value = Number(initVal).toLocaleString('vi-VN');
      monthlyInput.value = Number(monthVal) > 0 ? Number(monthVal).toLocaleString('vi-VN') : '';
      rateInput.value = rateVal;
      durationInput.value = durVal;
      unitSelect.value = unitVal;
      render();
    });
  });

  render();
}
