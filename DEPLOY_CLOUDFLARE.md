# Hướng dẫn triển khai VinaFin lên Cloudflare Pages (Miễn phí 100%) với tên miền `hesa390.cv`

Dự án **VinaFin** được xây dựng không cần framework nặng và không cần database trả phí, chạy hoàn toàn trên gói **Cloudflare Pages Free** (không giới hạn băng thông, 100.000 lượt gọi `/api/rates` miễn phí mỗi ngày, SSL HTTPS tự động).

---

## Cách 1 (Khuyên dùng): Deploy tự động qua GitHub → Cloudflare Pages

### Bước 1: Đẩy mã nguồn lên GitHub
1. Tạo một repository mới trên GitHub (ví dụ `vinafin-hesa390`, để Private hoặc Public đều được).
2. Chạy lệnh đẩy thư mục dự án `vinafin/` lên GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial VinaFin build for hesa390.cv"
   git branch -M main
   git remote add origin https://github.com/<tai-khoan-cua-ban>/vinafin-hesa390.git
   git push -u origin main
   ```

### Bước 2: Kết nối Cloudflare Pages
1. Đăng nhập [Cloudflare Dashboard](https://dash.cloudflare.com/) → vào **Workers & Pages** → **Create** → chọn tab **Pages** → **Connect to Git**.
2. Chọn repository `vinafin-hesa390`.
3. Điền cấu hình Build như sau:
   - **Framework preset:** `None`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Bấm **Save and Deploy**. Cloudflare sẽ tự chạy `npm run build`, xuất bản thư mục `dist/` và tự động kích hoạt Cloudflare Function tại `/api/rates` (`functions/api/rates.js`).

### Bước 3: Gắn tên miền `hesa390.cv`
1. Trong dự án Cloudflare Pages vừa tạo → mở tab **Custom domains** → bấm **Set up a custom domain**.
2. Nhập `hesa390.cv` → bấm **Continue**.
   - Nếu domain `hesa390.cv` đã dùng nameserver của Cloudflare: Cloudflare sẽ **tự động thêm bản ghi CNAME và cấp chứng chỉ HTTPS** trong 1–2 phút.
   - Nếu domain đang quản lý ở nhà cung cấp khác: chuyển nameserver về Cloudflare (miễn phí) hoặc thêm bản ghi `CNAME` theo hướng dẫn hiển thị trên màn hình.
3. (Khuyên dùng) Thêm thêm `www.hesa390.cv` hoặc thiết lập **Redirect Rule** chuyển `www.hesa390.cv` → `https://hesa390.cv` để tránh trùng lặp SEO.

---

## Cách 2: Deploy trực tiếp bằng Cloudflare Wrangler CLI (không cần GitHub)
Nếu bạn muốn đẩy thẳng từ máy tính:
```bash
npm run build
npx wrangler pages deploy dist --project-name=vinafin-hesa390
```
*(Lưu ý: Dùng `wrangler pages deploy` trong thư mục gốc có cả `functions/` để Cloudflare tự upload luôn API `/api/rates`.)*

---

## Cách bật kiếm tiền tự động sau khi website chạy live

### 1. Đăng ký Google Search Console (kéo traffic tự nhiên từ Google)
1. Truy cập [Google Search Console](https://search.google.com/search-console) → thêm thuộc tính `https://hesa390.cv`.
2. Gửi đường dẫn Sitemap: `https://hesa390.cv/sitemap.xml`.

### 2. Gắn link Affiliate Tài chính (kiếm tiền ngay từ ngày đầu)
1. Đăng ký tài khoản Publisher miễn phí tại **Accesstrade**, **MasOffer**, hoặc **Ecomobi** và chọn các chiến dịch tài chính (Mở thẻ tín dụng, Tài khoản ngân hàng số, Vay tiêu dùng/mua nhà).
2. Mở file `site.config.mjs`, thay các trường `url` trong mục `affiliates` bằng link affiliate của bạn.
3. Push lên GitHub (hoặc deploy lại) — Cloudflare Pages tự động cập nhật toàn bộ website trong ~20 giây.

### 3. Gắn Google AdSense (quảng cáo tự động)
Website đã có sẵn 4 trang bắt buộc để duyệt AdSense: `/gioi-thieu/`, `/chinh-sach-bao-mat/`, `/dieu-khoan/`, `/lien-he/`.
1. Khi có lượng truy cập đều, đăng ký `https://hesa390.cv` tại [Google AdSense](https://www.google.com/adsense/).
2. Mở file `site.config.mjs`, điền:
   ```js
   adsense: {
     enabled: true,
     publisherId: 'ca-pub-XXXXXXXXXXXXXXXX',
     slots: {
       topBanner: '1111111111',
       inArticle: '2222222222',
       sidebar: '3333333333',
     },
   },
   ```
3. Chạy `npm run build` và deploy — hệ thống sẽ tự động chèn mã AdSense vào mọi trang và tự sinh file `https://hesa390.cv/ads.txt` chuẩn Google!
