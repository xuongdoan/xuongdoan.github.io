// Cấu hình Xưởng Đồ Án. Chỉ cần sửa file này, không cần đụng vào index.html.
window.XDA = {
  // Dán đường dẫn Web App của Google Apps Script vào đây (xem HUONG-DAN.md, mục 3).
  APPS_SCRIPT_URL: "",

  // Tài khoản nhận tiền, dùng để tạo mã QR chuyển khoản (chuẩn VietQR).
  // NGAN_HANG là mã BIN của ngân hàng (MB Bank = 970422).
  // Nếu mã QR tự tạo không tải được, web hiện ảnh qr-chuyen-khoan.png.
  NGAN_HANG: "970422",
  TEN_NGAN_HANG: "MB Bank",
  SO_TAI_KHOAN: "0397781131",
  CHU_TAI_KHOAN: "BUI HUU QUANG",

  // Bật trợ lý AI (cần đặt GEMINI_API_KEY trong Apps Script trước).
  BAT_AI: false,

  ZALO: "0397781131",
  EMAIL: "qtgchannel@gmail.com",

  // Tỷ lệ hiển thị trên web.
  TY_LE_TAC_GIA: 60,
  TY_LE_CTV: 20
};
