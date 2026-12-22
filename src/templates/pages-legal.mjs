import { siteConfig } from '../../site.config.mjs';
import { escapeHtml, renderBreadcrumb } from './layout.mjs';

export function getLegalPages() {
  const brand = escapeHtml(siteConfig.siteName);
  const domain = escapeHtml(siteConfig.domain);
  const email = escapeHtml(siteConfig.contactEmail);

  return [
    {
      path: '/gioi-thieu/',
      file: 'gioi-thieu/index.html',
      title: 'Giới thiệu',
      description: `Tìm hiểu về ${siteConfig.siteName} (${siteConfig.domain}) — nền tảng công cụ tính toán tài chính cá nhân miễn phí và minh bạch cho người Việt.`,
      bodyHtml: `
        <section class="hero hero-compact">
          <div class="container">
            ${renderBreadcrumb([
              { label: 'Trang chủ', href: '/' },
              { label: 'Giới thiệu', href: '/gioi-thieu/' },
            ])}
            <h1>Về ${brand}</h1>
            <p class="hero-lead">Nền tảng công cụ tài chính cá nhân nhanh, chuẩn xác và hoàn toàn miễn phí vận hành tại <strong>${domain}</strong>.</p>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <article class="panel prose">
              <h2 style="margin-block-start: 0;">Sứ mệnh của chúng tôi</h2>
              <p>
                <strong>${brand}</strong> được xây dựng nhằm giúp người lao động, hộ gia đình và cá nhân tại Việt Nam dễ dàng tính toán các quyết định tài chính quan trọng hàng ngày — từ việc đàm phán lương Gross–Net, kiểm tra tiền thuế thu nhập cá nhân, ước tính lịch trả nợ vay ngân hàng cho đến lập kế hoạch tích lũy lãi kép và tra cứu tỷ giá ngoại tệ.
              </p>

              <h2>Nguyên tắc vận hành</h2>
              <ul>
                <li><strong>Minh bạch công thức:</strong> Mọi công cụ đều hiển thị rõ diễn giải từng khoản khấu trừ, mức trần bảo hiểm, bậc thuế lũy tiến và văn bản pháp luật tham chiếu.</li>
                <li><strong>Ưu tiên quyền riêng tư:</strong> Toàn bộ phép tính lương, tiền vay và số dư tiết kiệm được thực hiện trực tiếp ngay trên trình duyệt thiết bị của bạn. Chúng tôi không thu thập hay lưu trữ dữ liệu thu nhập cá nhân lên máy chủ.</li>
                <li><strong>Cập nhật liên tục:</strong> Các mốc thuế TNCN 5 bậc, giảm trừ gia cảnh 15,5 triệu/tháng, lương cơ sở và lương tối thiểu vùng được cập nhật kịp thời theo các nghị định mới nhất của Chính phủ Việt Nam.</li>
              </ul>

              <h2>Cách chúng tôi duy trì dịch vụ miễn phí</h2>
              <p>
                Để giữ cho toàn bộ công cụ trên ${brand} luôn miễn phí và chạy ổn định 24/7, website có thể hiển thị quảng cáo tự động (Google AdSense) và giới thiệu một số sản phẩm tài chính từ đối tác uy tín (liên kết tiếp thị). Việc bạn sử dụng liên kết đối tác không làm phát sinh thêm chi phí và không ảnh hưởng đến tính khách quan của công cụ tính toán.
              </p>
            </article>
          </div>
        </section>
      `,
    },
    {
      path: '/chinh-sach-bao-mat/',
      file: 'chinh-sach-bao-mat/index.html',
      title: 'Chính sách bảo mật',
      description: `Chính sách bảo mật quyền riêng tư, cookie và quảng cáo Google AdSense tại ${siteConfig.siteName} (${siteConfig.domain}).`,
      bodyHtml: `
        <section class="hero hero-compact">
          <div class="container">
            ${renderBreadcrumb([
              { label: 'Trang chủ', href: '/' },
              { label: 'Chính sách bảo mật', href: '/chinh-sach-bao-mat/' },
            ])}
            <h1>Chính sách bảo mật</h1>
            <p class="hero-lead">Cập nhật lần cuối: Tháng 12/2026 • Áp dụng cho website ${brand} (${domain}).</p>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <article class="panel prose">
              <h2 style="margin-block-start: 0;">1. Dữ liệu nhập vào các công cụ tính toán</h2>
              <p>
                Toàn bộ số liệu bạn nhập vào công cụ tính lương Gross–Net, tính lãi vay ngân hàng, tính tiết kiệm và quy đổi tỷ giá trên <strong>${brand}</strong> đều được xử lý cục bộ bằng JavaScript ngay trên trình duyệt của bạn. Chúng tôi <strong>không gửi, không thu thập và không lưu trữ</strong> thông tin thu nhập, khoản vay hay tài sản của bạn trên bất kỳ máy chủ nào.
              </p>

              <h2>2. Nhật ký truy cập &amp; Hạ tầng Cloudflare</h2>
              <p>
                Website được phân phối qua mạng lưới bảo mật Cloudflare Pages nhằm đảm bảo tốc độ tải nhanh và chống tấn công mạng. Cloudflare có thể ghi nhận các thông số kỹ thuật ẩn danh ở cấp mạng (như địa chỉ IP rút gọn, loại trình duyệt, thời gian phản hồi) phục vụ mục đích bảo mật và đo lường hiệu năng hệ thống.
              </p>

              <h2>3. Cookie và Quảng cáo bên thứ ba (Google AdSense)</h2>
              <p>
                Website có thể sử dụng dịch vụ quảng cáo của bên thứ ba như <strong>Google AdSense</strong> để duy trì hoạt động miễn phí:
              </p>
              <ul>
                <li>Google và các đối tác quảng cáo có thể sử dụng cookie để hiển thị quảng cáo phù hợp dựa trên lịch sử truy cập của người dùng trên website này hoặc các trang web khác trên Internet.</li>
                <li>Người dùng có thể quản lý hoặc tắt quảng cáo cá nhân hóa bất cứ lúc nào tại trang <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Cài đặt quảng cáo của Google</a>.</li>
              </ul>

              <h2>4. Liên kết bên ngoài &amp; Tiếp thị liên kết</h2>
              <p>
                Một số trang công cụ có thể chứa liên kết giới thiệu tới ngân hàng hoặc tổ chức tài chính đối tác. Khi bạn nhấp sang website bên thứ ba, việc thu thập dữ liệu sẽ tuân theo chính sách bảo mật riêng của đơn vị đó.
              </p>

              <h2>5. Liên hệ về quyền riêng tư</h2>
              <p>
                Nếu bạn có câu hỏi liên quan đến chính sách bảo mật, vui lòng gửi email về địa chỉ <a href="mailto:${email}">${email}</a>.
              </p>
            </article>
          </div>
        </section>
      `,
    },
    {
      path: '/dieu-khoan/',
      file: 'dieu-khoan/index.html',
      title: 'Điều khoản sử dụng & Miễn trừ trách nhiệm',
      description: `Điều khoản sử dụng và tuyên bố miễn trừ trách nhiệm tài chính của ${siteConfig.siteName} (${siteConfig.domain}).`,
      bodyHtml: `
        <section class="hero hero-compact">
          <div class="container">
            ${renderBreadcrumb([
              { label: 'Trang chủ', href: '/' },
              { label: 'Điều khoản sử dụng', href: '/dieu-khoan/' },
            ])}
            <h1>Điều khoản sử dụng &amp; Miễn trừ trách nhiệm</h1>
            <p class="hero-lead">Vui lòng đọc kỹ các quy định dưới đây trước khi sử dụng các công cụ trên ${brand}.</p>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <article class="panel prose">
              <h2 style="margin-block-start: 0;">1. Mục đích tham khảo</h2>
              <p>
                Tất cả kết quả từ các công cụ tính lương Gross–Net, thuế TNCN, lịch trả nợ vay, lãi kép tiết kiệm và quy đổi tỷ giá trên <strong>${brand} (${domain})</strong> chỉ mang tính chất <strong>tham khảo và hỗ trợ ước tính cá nhân</strong>. Nội dung trên website không cấu thành lời khuyên pháp lý, kế toán, thuế hay tư vấn đầu tư chính thức.
              </p>

              <h2>2. Sai số thực tế có thể phát sinh</h2>
              <ul>
                <li><strong>Tiền lương &amp; Thuế:</strong> Số liệu thực nhận trên phiếu lương có thể chênh lệch nhỏ tùy quy chế phụ cấp chịu thuế/miễn thuế, quỹ công đoàn, bảo hiểm tự nguyện hoặc phương pháp làm tròn của từng doanh nghiệp.</li>
                <li><strong>Lãi vay &amp; Tiết kiệm:</strong> Mỗi ngân hàng áp dụng cách tính số ngày thực tế trong năm (365 hoặc 360 ngày), ngày chốt lãi và phí trả nợ trước hạn riêng theo hợp đồng tín dụng.</li>
                <li><strong>Tỷ giá ngoại tệ:</strong> Tỷ giá hiển thị là tỷ giá tham khảo trung tâm (mid-market), chưa bao gồm biên độ mua–bán hoặc phí chuyển đổi ngoại tệ của ngân hàng/tổ chức thẻ.</li>
              </ul>

              <h2>3. Giới hạn trách nhiệm</h2>
              <p>
                Chúng tôi nỗ lực cập nhật chính xác nhất các văn bản pháp luật hiện hành (như Luật Thuế TNCN 2025, Nghị định 161/2026/NĐ-CP, Nghị định 399/2026/NĐ-CP), nhưng không chịu trách nhiệm pháp lý đối với các quyết định tài chính hoặc thiệt hại phát sinh trực tiếp hay gián tiếp từ việc sử dụng kết quả ước tính trên trang.
              </p>
            </article>
          </div>
        </section>
      `,
    },
    {
      path: '/lien-he/',
      file: 'lien-he/index.html',
      title: 'Liên hệ & Góp ý',
      description: `Liên hệ với đội ngũ vận hành ${siteConfig.siteName} (${siteConfig.domain}) để báo lỗi công thức, góp ý tính năng mới hoặc hợp tác quảng cáo.`,
      bodyHtml: `
        <section class="hero hero-compact">
          <div class="container">
            ${renderBreadcrumb([
              { label: 'Trang chủ', href: '/' },
              { label: 'Liên hệ', href: '/lien-he/' },
            ])}
            <h1>Liên hệ &amp; Góp ý</h1>
            <p class="hero-lead">Bạn phát hiện thay đổi mới về thuế/lương hoặc muốn đề xuất thêm công cụ tài chính mới? Hãy nhắn cho chúng tôi.</p>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="calc-layout">
              <div class="panel prose">
                <h2 style="margin-block-start: 0;">Thông tin liên hệ</h2>
                <p><strong>Thương hiệu:</strong> ${brand}</p>
                <p><strong>Website:</strong> <a href="https://${domain}">https://${domain}</a></p>
                <p><strong>Email hỗ trợ &amp; hợp tác:</strong> <a href="mailto:${email}">${email}</a></p>
                <div class="callout">
                  Mọi đóng góp về công thức tính toán hoặc báo lỗi hiển thị sẽ được chúng tôi kiểm tra và cập nhật sớm nhất.
                </div>
              </div>

              <div class="panel">
                <h2 style="margin: 0 0 1rem; font-size: 1.15rem;">Gửi phản hồi nhanh qua Email</h2>
                <p style="margin: 0 0 1rem; color: var(--ink-secondary);">
                  Nhấn nút bên dưới để mở ứng dụng email mặc định gửi trực tiếp đến bộ phận quản trị ${brand}:
                </p>
                <a class="btn btn-primary" href="mailto:${email}?subject=%5BVinaFin%5D%20G%C3%B3p%20%C3%BD%20%2F%20Li%C3%AAn%20h%E1%BB%87">
                  Soạn email gửi ${email}
                </a>
              </div>
            </div>
          </div>
        </section>
      `,
    },
    {
      path: '/404.html',
      file: '404.html',
      title: 'Không tìm thấy trang (404)',
      description: `Trang bạn tìm kiếm không tồn tại trên ${siteConfig.siteName}.`,
      noindex: true,
      bodyHtml: `
        <section class="hero">
          <div class="container">
            <span class="hero-kicker">Lỗi 404</span>
            <h1>Không tìm thấy trang bạn yêu cầu</h1>
            <p class="hero-lead">Đường dẫn có thể đã thay đổi hoặc không tồn tại. Bạn có thể quay về trang chủ hoặc chọn trực tiếp một công cụ bên dưới.</p>
            <div class="hero-actions">
              <a class="btn btn-primary" href="/">Quay về trang chủ</a>
              <a class="btn btn-secondary" href="/tinh-luong-gross-net/">Tính lương Gross–Net</a>
            </div>
          </div>
        </section>
      `,
    },
  ];
}
