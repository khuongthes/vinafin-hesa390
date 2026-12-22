/**
 * Cloudflare Pages Function: GET /api/rates
 * Tự động lấy tỷ giá ngoại tệ theo VND từ các nguồn mở miễn phí (không cần API key),
 * tự cache 1 giờ tại Cloudflare Edge để chạy siêu nhanh và không tốn chi phí vận hành.
 */

const SUPPORTED_CODES = [
  'USD',
  'EUR',
  'GBP',
  'JPY',
  'KRW',
  'AUD',
  'CAD',
  'SGD',
  'CNY',
  'THB',
  'TWD',
  'HKD',
  'MYR',
  'CHF',
  'NZD',
];

const FALLBACK_VND_PER_UNIT = {
  VND: 1,
  USD: 25450,
  EUR: 27650,
  GBP: 32300,
  JPY: 168.5,
  KRW: 18.4,
  AUD: 16650,
  CAD: 18450,
  SGD: 19100,
  CNY: 3530,
  THB: 745,
  TWD: 790,
  HKD: 3270,
  MYR: 5760,
  CHF: 28900,
  NZD: 15100,
};

function invertVndBaseRates(ratesFromVnd) {
  const vndPerUnit = { VND: 1 };
  for (const code of SUPPORTED_CODES) {
    const val = ratesFromVnd[code] ?? ratesFromVnd[code.toLowerCase()];
    if (typeof val === 'number' && val > 0) {
      const rate = 1 / val;
      vndPerUnit[code] = rate >= 100 ? Math.round(rate * 100) / 100 : Math.round(rate * 1000) / 1000;
    } else if (FALLBACK_VND_PER_UNIT[code]) {
      vndPerUnit[code] = FALLBACK_VND_PER_UNIT[code];
    }
  }
  return vndPerUnit;
}

async function fetchFromOpenErApi() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/VND', {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error(`open.er-api HTTP ${res.status}`);
    const data = await res.json();
    if (data?.result !== 'success' || !data?.rates) {
      throw new Error('open.er-api invalid payload');
    }
    return {
      base: 'VND',
      live: true,
      source: 'ExchangeRate-API (Open)',
      updatedAt: data.time_last_update_utc
        ? new Date(data.time_last_update_utc).toISOString()
        : new Date().toISOString(),
      vndPerUnit: invertVndBaseRates(data.rates),
    };
  } finally {
    clearTimeout(timer);
  }
}

async function fetchFromFawazCdn() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(
      'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/vnd.json',
      {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      }
    );
    if (!res.ok) throw new Error(`currency-api HTTP ${res.status}`);
    const data = await res.json();
    if (!data?.vnd) throw new Error('currency-api invalid payload');
    return {
      base: 'VND',
      live: true,
      source: 'Currency-API (jsDelivr)',
      updatedAt: data.date ? new Date(`${data.date}T00:00:00Z`).toISOString() : new Date().toISOString(),
      vndPerUnit: invertVndBaseRates(data.vnd),
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function getExchangeRatesPayload() {
  try {
    return await fetchFromOpenErApi();
  } catch {
    try {
      return await fetchFromFawazCdn();
    } catch {
      return {
        base: 'VND',
        live: false,
        source: 'Dữ liệu tham khảo dự phòng',
        updatedAt: new Date().toISOString(),
        vndPerUnit: FALLBACK_VND_PER_UNIT,
      };
    }
  }
}

export async function onRequestGet(context) {
  const cache = typeof caches !== 'undefined' ? caches.default : null;
  const cacheKey = new Request(new URL('/api/rates', context.request.url).toString(), {
    method: 'GET',
  });

  if (cache) {
    const cachedResponse = await cache.match(cacheKey);
    if (cachedResponse) {
      return cachedResponse;
    }
  }

  const payload = await getExchangeRatesPayload();
  const response = new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': payload.live
        ? 'public, max-age=1800, s-maxage=3600, stale-while-revalidate=86400'
        : 'public, max-age=300, s-maxage=300',
    },
  });

  if (cache && payload.live && typeof context.waitUntil === 'function') {
    context.waitUntil(cache.put(cacheKey, response.clone()));
  }

  return response;
}
