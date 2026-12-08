// Danh sách App/Phần mềm miễn phí & Mã nguồn mở của dao-phu-cuong
// Khi ra mắt app mới: chỉ cần thêm 1 object mới lên đầu mảng APPS rồi git push!
window.APP_HUB_CONFIG = {
  brandName: "Cường Dev • App Free",
  tagline: "Kho phần mềm & công cụ PC tự code — 100% miễn phí, mã nguồn mở trên GitHub, không quảng cáo.",
  githubUser: "dao-phu-cuong",
  githubProfileUrl: "https://github.com/dao-phu-cuong",
  hubUrl: "https://dao-phu-cuong.github.io",
  tiktokHandle: "@daophucuong.dev"
};

window.APPS = [
  {
    id: "soundcore-pc-ui",
    name: "Soundcore PC",
    version: "v2.0.0",
    badge: "Mới nhất",
    category: "audio",
    categoryLabel: "Âm thanh",
    platform: "Windows 10 / 11 (64-bit)",
    size: "21.3 MB",
    portable: true,
    license: "GPL-3.0",
    icon: "assets/soundcore-pc.png",
    summary:
      "Ứng dụng điều khiển tai nghe Anker Soundcore trên máy tính Windows — giao diện OLED 1:1 như app điện thoại, hỗ trợ 40+ dòng tai nghe.",
    highlights: [
      "Chỉnh chống ồn ANC / Xuyên âm / Normal & EQ 8 băng tần trực tiếp trên PC",
      "Chạy 1 file SoundcorePC.exe duy nhất — không cần cài đặt (Portable)",
      "Phím tắt toàn cục Ctrl+Alt+A / Ctrl+Alt+S, ghim nổi trên cùng & thu gọn khay hệ thống",
      "100% mã nguồn mở trên GitHub — tự kiểm tra code hoặc quét VirusTotal thoải mái"
    ],
    downloadUrl:
      "https://github.com/dao-phu-cuong/soundcore-pc-ui/releases/download/v2.0.0/SoundcorePC.exe",
    releaseUrl:
      "https://github.com/dao-phu-cuong/soundcore-pc-ui/releases/tag/v2.0.0",
    repoUrl: "https://github.com/dao-phu-cuong/soundcore-pc-ui",
    virustotalTip:
      "Vì là phần mềm cá nhân miễn phí chưa mua chứng chỉ số (Code Signing), lần đầu mở có thể hiện Windows SmartScreen → bấm More info (Thông tin thêm) → Run anyway. Toàn bộ mã nguồn công khai trên GitHub để bạn tự kiểm chứng hoặc tự build."
  }
];
