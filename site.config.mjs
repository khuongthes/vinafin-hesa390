/**
 * Cấu hình trung tâm cho website VinaFin (hesa390.cv).
 * Khi cần đổi tên thương hiệu, gắn mã Google AdSense hoặc link Affiliate,
 * bạn chỉ cần chỉnh sửa tại file này rồi chạy lại `npm run build` (hoặc push lên GitHub).
 */
export const siteConfig = {
  siteName: 'VinaFin',
  siteFullName: 'VinaFin — Công cụ Tài chính Cá nhân Việt Nam',
  tagline: 'Tính lương Gross–Net, BHXH 1 lần, trợ cấp thất nghiệp, lãi vay, tiết kiệm và tỷ giá chuẩn xác theo quy định mới nhất.',
  domain: 'hesa390.cv',
  siteUrl: 'https://hesa390.cv',
  contactEmail: 'contact@hesa390.cv',
  locale: 'vi_VN',
  lang: 'vi',
  assetVersion: '20261222m4',
  googleSiteVerification: 'ytgN9mx4xMyb5S2DbmAynOPuOu25Z0bvxEWUkjt57iA',

  // =========================================================================
  // KIẾM TIỀN TỰ ĐỘNG #1: GOOGLE ADSENSE
  // Sau khi được duyệt Google AdSense, điền Publisher ID của bạn vào đây.
  // Hệ thống sẽ tự động nhúng thẻ AdSense vào <head> và tự cập nhật file /ads.txt
  // =========================================================================
  adsense: {
    enabled: true,
    publisherId: 'ca-pub-6028757519566628',
    slots: {
      topBanner: '',
      inArticle: '',
      sidebar: '',
    },
  },

  // =========================================================================
  // KIẾM TIỀN TỰ ĐỘNG #2: AFFILIATE TÀI CHÍNH (Accesstrade, MasOffer, Ecomobi...)
  // Thay trường `url` bằng link affiliate của bạn cho từng nhóm công cụ.
  // =========================================================================
  affiliates: {
    salary: [
      {
        badge: 'Thẻ tín dụng hoàn tiền',
        title: 'Mở thẻ tín dụng hoàn tiền đến 5–10% chi tiêu hằng tháng',
        description: 'Miễn phí thường niên năm đầu, duyệt online 100% trong 5 phút bằng CCCD gắn chip.',
        ctaText: 'Xem ưu đãi mở thẻ',
        url: '/lien-he/?ref=affiliate-credit-card',
        partnerNote: 'Đối tác tài chính • Miễn phí tư vấn',
      },
      {
        badge: 'Tài khoản nhận lương',
        title: 'Tài khoản ngân hàng số miễn phí chuyển khoản trọn đời',
        description: 'Nhận thưởng tiền mặt khi mở mới và thiết lập nhận lương hằng tháng.',
        ctaText: 'Khám phá ưu đãi',
        url: '/lien-he/?ref=affiliate-payroll-bank',
        partnerNote: 'Mở online eKYC trong 3 phút',
      },
    ],
    bhxh: [
      {
        badge: 'Tiết kiệm sinh lời',
        title: 'Gửi tiết kiệm online bảo toàn khoản tiền nhận BHXH một lần',
        description: 'Kỳ hạn linh hoạt 1–36 tháng, cộng thêm lãi suất ưu đãi khi mở sổ trực tuyến.',
        ctaText: 'So sánh lãi suất gửi',
        url: '/tinh-lai-tiet-kiem/',
        partnerNote: 'Tính nhanh tiền lãi trước khi gửi',
      },
      {
        badge: 'Tăng thu nhập • ShopeeFood',
        title: 'Đăng ký tài xế ShopeeFood — Tự chủ thời gian, thu nhập đến 17 triệu/tháng',
        description: 'Giao đồ ăn, thực phẩm và đơn hỏa tốc Shopee linh hoạt theo ca/tuần, phù hợp kiếm thêm thu nhập sau khi nghỉ việc.',
        ctaText: 'Đăng ký tài xế ShopeeFood',
        url: 'https://go.isclix.com/deep_link/v6/7140581098470716719/6933204679968195072?sub4=oneatweb&url_enc=aHR0cHM6Ly9oaWtjLmNhaWFwcC5vbmxpbmUv',
        partnerNote: 'Đối tác ShopeeFood • Đăng ký trực tuyến miễn phí',
      },
    ],
    unemployment: [
      {
        badge: 'Thu nhập linh hoạt • ShopeeFood',
        title: 'Trở thành tài xế ShopeeFood — Thu nhập hấp dẫn đến 17 triệu/tháng',
        description: 'Chủ động thời gian làm việc, đơn hàng dồi dào (đồ ăn, bưu kiện, đơn hỏa tốc), phù hợp tạo thu nhập ngay trong lúc chuyển việc.',
        ctaText: 'Đăng ký ngay miễn phí',
        url: 'https://go.isclix.com/deep_link/v6/7140581098470716719/6933204679968195072?sub4=oneatweb&url_enc=aHR0cHM6Ly9oaWtjLmNhaWFwcC5vbmxpbmUv',
        partnerNote: 'Đối tác ShopeeFood • Đăng ký online nhanh chóng',
      },
      {
        badge: 'Quản lý chi tiêu',
        title: 'Tối ưu ngân sách chuyển việc & tính lương cho công việc mới',
        description: 'Dùng công cụ quy đổi Gross ↔ Net 2026–2027 để đàm phán mức đãi ngộ tốt hơn.',
        ctaText: 'Tính lương Gross–Net',
        url: '/tinh-luong-gross-net/',
        partnerNote: 'Công cụ miễn phí VinaFin',
      },
    ],
    loan: [
      {
        badge: 'Vay online • VPBank',
        title: 'Đăng ký vay trực tuyến VPBank — Duyệt hồ sơ nhanh 100% online',
        description: 'Vay tiêu dùng không cần tài sản đảm bảo, thủ tục trực tuyến gọn nhẹ, hạn mức linh hoạt theo thu nhập thực tế.',
        ctaText: 'Đăng ký vay VPBank',
        url: 'https://go.isclix.com/deep_link/v6/7140581098470716719/6822308958202075636?sub4=oneatweb&url_enc=aHR0cHM6Ly92YXlvbmxpbmUudnBiYW5rLmNvbS52bi8%3D',
        partnerNote: 'Đối tác VPBank • Đăng ký online miễn phí',
      },
      {
        badge: 'Thẻ tín dụng trả góp 0%',
        title: 'Chuyển đổi trả góp 0% lãi suất kỳ hạn 3–12 tháng',
        description: 'Giảm áp lực chi trả cho các khoản mua sắm giá trị lớn mà không mất lãi.',
        ctaText: 'Đăng ký trực tuyến',
        url: '/lien-he/?ref=affiliate-installment-card',
        partnerNote: 'Duyệt nhanh không cần gặp mặt',
      },
    ],
    savings: [
      {
        badge: 'Tiết kiệm online lãi cao',
        title: 'Gửi tiết kiệm trực tuyến cộng thêm đến +0,5%/năm so với tại quầy',
        description: 'Kỳ hạn linh hoạt từ 1–36 tháng, bảo hiểm tiền gửi theo quy định pháp luật.',
        ctaText: 'Xem ngân hàng lãi cao',
        url: '/lien-he/?ref=affiliate-online-savings',
        partnerNote: 'Gửi rút 24/7 trên ứng dụng',
      },
      {
        badge: 'Tích lũy & Chứng chỉ quỹ',
        title: 'Đầu tư chứng chỉ quỹ mở định kỳ từ 100.000đ/tháng',
        description: 'Tận dụng sức mạnh lãi kép dài hạn với danh mục đa dạng do chuyên gia quản lý.',
        ctaText: 'Tìm hiểu tích lũy',
        url: '/lien-he/?ref=affiliate-fund',
        partnerNote: 'Đa dạng hóa danh mục cá nhân',
      },
    ],
    currency: [
      {
        badge: 'Thẻ thanh toán quốc tế',
        title: 'Thẻ đa tiền tệ phí chuyển đổi ngoại tệ thấp chỉ từ 0% – 1,1%',
        description: 'Tiết kiệm đáng kể khi mua sắm quốc tế, du lịch hoặc thanh toán dịch vụ nước ngoài.',
        ctaText: 'Xem chi tiết thẻ',
        url: '/lien-he/?ref=affiliate-fx-card',
        partnerNote: 'Hỗ trợ Visa / Mastercard',
      },
      {
        badge: 'Chuyển tiền quốc tế',
        title: 'Chuyển tiền & nhận thanh toán Freelance quốc tế tỷ giá sát thị trường',
        description: 'Phí minh bạch, rút tiền về tài khoản ngân hàng Việt Nam nhanh chóng.',
        ctaText: 'So sánh phí chuyển tiền',
        url: '/lien-he/?ref=affiliate-remittance',
        partnerNote: 'Hỗ trợ USD, EUR, GBP, AUD',
      },
    ],
  },

  // Điều hướng chính của website (tự thích ứng co gọn thành popover khi màn hình nhỏ)
  navigation: [
    { href: '/', label: 'Trang chủ' },
    { href: '/tinh-luong-gross-net/', label: 'Gross–Net' },
    { href: '/tinh-bhxh-mot-lan/', label: 'BHXH 1 lần' },
    { href: '/tinh-tro-cap-that-nghiep/', label: 'Thất nghiệp' },
    { href: '/tinh-lai-vay/', label: 'Lãi vay' },
    { href: '/tinh-lai-tiet-kiem/', label: 'Tiết kiệm' },
    { href: '/ty-gia-ngoai-te/', label: 'Tỷ giá' },
  ],

  legalLinks: [
    { href: '/gioi-thieu/', label: 'Giới thiệu' },
    { href: '/chinh-sach-bao-mat/', label: 'Chính sách bảo mật' },
    { href: '/dieu-khoan/', label: 'Điều khoản sử dụng' },
    { href: '/lien-he/', label: 'Liên hệ' },
  ],
};
