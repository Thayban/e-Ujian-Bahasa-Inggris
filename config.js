/**
 * ============================================================
 *  KONFIGURASI UTAMA UJIAN ONLINE — MK BAHASA INGGRIS
 * ============================================================
 *  Edit file ini untuk mengubah:
 *  - Judul ujian, durasi, KKM
 *  - Batas maksimal pemutaran audio Listening
 *  - Mode login (bebas / wajib terdaftar di peserta.json / pakai token)
 *  - Mode Anti-Curang
 *  - EmailJS & Google Sheets
 */

window.CBT_CONFIG = {
  // Informasi Ujian
  examTitle: "Ujian Online Bahasa Inggris Terapan",
  examSubtitle: "DAI601912 - Pendidikan Kimia (Kelas 1/2/A & 1/2/B) • Listening (20) & Reading (20)",
  institutionName: "Universitas Negeri Gorontalo • Pendidikan Kimia",
  passingScore: 75, // Nilai KKM

  // Durasi Ujian (dalam menit)
  durationMinutes: 60,

  // Batas maksimal memutar setiap file audio Listening
  maxAudioPlays: 2,

  // Acak urutan soal? (false = Listening 1-3 lalu Reading 4-23 berurutan)
  shuffleQuestions: false,

  // Wajibkan Token / Kode Ujian saat login?
  requireToken: false,
  validTokens: ["INGGRIS2026", "DEMO123"],

  // Wajibkan peserta terdaftar di peserta.json?
  requireRegisteredParticipant: true,

  // Izinkan peserta mengulang ujian? (false = 1 NIM hanya bisa 1 kali)
  allowRetake: false,

  // Mode Anti-Curang (Fullscreen + Deteksi Pindah Tab 3x Auto-Submit + Blokir Copy-Paste)
  antiCheat: {
    enabled: true,
    requireFullscreen: true,
    maxViolations: 3,
    blockCopyPaste: true
  },

  // Pengiriman Hasil Otomatis ke Email Anda (EmailJS)
  resultRecipientEmail: "GANTI_DENGAN_EMAIL_KAMU@gmail.com",
  emailjs: {
    enabled: false, // Ubah menjadi true setelah Service ID, Template ID, & Public Key diisi
    serviceId: "YOUR_SERVICE_ID",
    templateId: "YOUR_TEMPLATE_ID",
    publicKey: "YOUR_PUBLIC_KEY"
  },

  // Database Google Sheets Baru (via Google Apps Script Web App)
  googleSheets: {
    enabled: true, // Ubah menjadi true setelah Web App URL baru diisi
    webAppUrl: "https://script.google.com/macros/s/AKfycbwL8CWuhNUNd2X6PXUZHe2q5dPc1qR9kc6OTPW861EOkOL9opFNRItxoQT2oilTBHI-/exec"
  },

  // Kunci penyimpanan browser (dibedakan dari ujian K3 agar tidak bentrok)
  storageKeys: {
    session: "cbt_english_session_v1",
    progress: "cbt_english_progress_v1",
    result: "cbt_english_result_v1",
    completedNims: "cbt_english_completed_nims_v1"
  }
};
