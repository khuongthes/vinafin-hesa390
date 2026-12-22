/**
 * Homepage quick live exchange rate table loader
 */
import { FALLBACK_VND_PER_UNIT } from './calculators.js';
import {
  fetchExchangeRates,
  formatNumber,
  formatUpdatedTime,
} from './core.js';

const tableBody = document.getElementById('home-fx-body');
const statusEl = document.getElementById('home-fx-status');

if (tableBody) {
  const featured = [
    { code: 'USD', name: 'Đô la Mỹ' },
    { code: 'EUR', name: 'Euro' },
    { code: 'JPY', name: 'Yên Nhật' },
    { code: 'KRW', name: 'Won Hàn Quốc' },
    { code: 'GBP', name: 'Bảng Anh' },
    { code: 'AUD', name: 'Đô la Úc' },
  ];

  const render = (vndPerUnit) => {
    tableBody.innerHTML = featured
      .map((item) => {
        const rate = vndPerUnit[item.code] || FALLBACK_VND_PER_UNIT[item.code];
        return `
        <tr>
          <td><strong>${item.code}</strong></td>
          <td>${item.name}</td>
          <td class="text-end num"><strong>${formatNumber(rate, rate < 100 ? 2 : 0)} ₫</strong></td>
        </tr>`;
      })
      .join('');
  };

  render(FALLBACK_VND_PER_UNIT);

  fetchExchangeRates().then((data) => {
    render(data.vndPerUnit);
    if (statusEl) {
      statusEl.textContent = data.live
        ? `Cập nhật tự động lúc ${formatUpdatedTime(data.updatedAt)}`
        : 'Hiển thị tỷ giá tham khảo';
    }
  });
}
