/**
 * Interactive controller for /ty-gia-ngoai-te/ and all 12 dedicated pair pages (/ty-gia/<slug>/)
 */
import {
  CURRENCY_META,
  FALLBACK_VND_PER_UNIT,
  convertCurrency,
} from './calculators.js';
import {
  fetchExchangeRates,
  formatNumber,
  formatUpdatedTime,
  formatVND,
} from './core.js';

const form = document.getElementById('fx-form');
if (form) {
  const amountInput = document.getElementById('fx-amount');
  const fromSelect = document.getElementById('fx-from');
  const toSelect = document.getElementById('fx-to');
  const swapBtn = document.getElementById('fx-swap-btn');
  const refreshBtn = document.getElementById('fx-refresh-btn');

  const statusBadge = document.getElementById('fx-status-badge');
  const outResult = document.getElementById('fx-out-result');
  const outRateLine = document.getElementById('fx-out-rate-line');
  const outInverseLine = document.getElementById('fx-out-inverse-line');
  const quickBody = document.getElementById('fx-quick-body');
  const allRatesBody = document.getElementById('fx-all-rates-body');

  const defaultFrom = form.dataset.defaultFrom || 'USD';
  const defaultTo = form.dataset.defaultTo || 'VND';
  const customDenoms = form.dataset.denominations
    ? form.dataset.denominations.split(',').map((n) => Number(n)).filter((n) => n > 0)
    : [1, 10, 50, 100, 500, 1000, 5000];

  let ratesData = {
    live: false,
    source: 'Đang tải tỷ giá mới nhất...',
    updatedAt: new Date().toISOString(),
    vndPerUnit: { ...FALLBACK_VND_PER_UNIT },
  };

  const populateSelects = () => {
    const optionsHtml = CURRENCY_META.map(
      (c) => `<option value="${c.code}">${c.code} — ${c.name}</option>`
    ).join('');
    fromSelect.innerHTML = optionsHtml;
    toSelect.innerHTML = optionsHtml;
    fromSelect.value = defaultFrom;
    toSelect.value = defaultTo;
  };

  const formatConverted = (val, code) => {
    if (code === 'VND') return formatVND(val);
    const decimals = val >= 100 ? 2 : val >= 1 ? 4 : 6;
    return `${formatNumber(val, decimals)} ${code}`;
  };

  const renderAllRatesTable = () => {
    if (!allRatesBody) return;
    const foreign = CURRENCY_META.filter((c) => c.code !== 'VND');
    allRatesBody.innerHTML = foreign
      .map((c) => {
        const rate = ratesData.vndPerUnit[c.code] || FALLBACK_VND_PER_UNIT[c.code];
        return `
        <tr>
          <td><strong>${c.code}</strong></td>
          <td>${c.name}</td>
          <td class="text-end num"><strong>${formatNumber(rate, rate < 100 ? 2 : 0)}\u00A0₫</strong></td>
          <td class="text-end num">${formatNumber(rate * 100, 0)}\u00A0₫</td>
          <td class="text-end">
            <button type="button" class="preset-btn" data-select-pair="${c.code}">Quy đổi</button>
          </td>
        </tr>`;
      })
      .join('');

    allRatesBody.querySelectorAll('[data-select-pair]').forEach((btn) => {
      btn.addEventListener('click', () => {
        fromSelect.value = btn.dataset.selectPair;
        toSelect.value = 'VND';
        renderConversion();
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  };

  const renderConversion = () => {
    const rawAmount = Number(String(amountInput.value || '').replace(/,/g, '.'));
    const amount = Number.isFinite(rawAmount) && rawAmount >= 0 ? rawAmount : 0;
    const fromCode = fromSelect.value || defaultFrom;
    const toCode = toSelect.value || defaultTo;

    const converted = convertCurrency(amount, fromCode, toCode, ratesData.vndPerUnit);
    const oneUnit = convertCurrency(1, fromCode, toCode, ratesData.vndPerUnit);
    const inverseUnit = convertCurrency(1, toCode, fromCode, ratesData.vndPerUnit);

    outResult.textContent = formatConverted(converted, toCode);
    outRateLine.textContent = `1 ${fromCode} = ${formatConverted(oneUnit, toCode)}`;
    outInverseLine.textContent = `1 ${toCode} = ${formatConverted(inverseUnit, fromCode)}`;

    const denominations =
      fromCode === defaultFrom && toCode === defaultTo
        ? customDenoms
        : [1, 10, 50, 100, 500, 1000, 5000];

    quickBody.innerHTML = denominations
      .map((qty) => {
        const val = convertCurrency(qty, fromCode, toCode, ratesData.vndPerUnit);
        const note = fromCode === 'JPY' && qty === 10000 ? ' (1 Man)' : fromCode === 'JPY' && qty === 100000 ? ' (10 Man)' : '';
        return `
        <tr>
          <td class="num">${formatNumber(qty, 0)} ${fromCode}${note}</td>
          <td class="text-end num"><strong>${formatConverted(val, toCode)}</strong></td>
        </tr>`;
      })
      .join('');
  };

  const loadRates = async () => {
    statusBadge.className = 'status-badge';
    statusBadge.textContent = 'Đang đồng bộ tỷ giá trực tuyến...';

    ratesData = await fetchExchangeRates();

    if (ratesData.live) {
      statusBadge.className = 'status-badge';
      statusBadge.textContent = `Tự động cập nhật • ${formatUpdatedTime(ratesData.updatedAt)} (${ratesData.source})`;
    } else {
      statusBadge.className = 'status-badge status-badge-warn';
      statusBadge.textContent = `Chế độ dự phòng (${ratesData.source})`;
    }

    renderConversion();
    renderAllRatesTable();
  };

  populateSelects();
  renderConversion();
  renderAllRatesTable();

  amountInput.addEventListener('input', renderConversion);
  fromSelect.addEventListener('change', renderConversion);
  toSelect.addEventListener('change', renderConversion);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    renderConversion();
  });

  if (swapBtn) {
    swapBtn.addEventListener('click', () => {
      const prevFrom = fromSelect.value;
      fromSelect.value = toSelect.value;
      toSelect.value = prevFrom;
      renderConversion();
    });
  }

  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      loadRates();
    });
  }

  form.querySelectorAll('[data-fx-pair]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [f, t, amt] = btn.dataset.fxPair.split('|');
      fromSelect.value = f;
      toSelect.value = t;
      amountInput.value = amt;
      renderConversion();
    });
  });

  loadRates();
}
