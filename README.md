# Aplikasi Web Ujian Online — MK Bahasa Inggris (CBT)

Struktur proyek dibuat **sejajar (flat)** agar siap langsung di-upload ke **GitHub Pages**.

## Struktur File
```text
cbt-ujian-bahasa-inggris/
├── index.html            # Antarmuka utama (Login, Ujian Audio + Passage, Hasil)
├── custom.css            # Gaya tambahan & blokir seleksi teks anti-copy
├── config.js             # Pengaturan ujian, batas putar audio, EmailJS, Google Sheets
├── email.js              # Integrasi pengiriman email otomatis via EmailJS
├── app.js                # Engine ujian (Listening 2x putar, Reading, Anti-Curang)
├── soal.json             # Template 23 soal (3 Listening + 20 Reading, opsi A–D)
├── soal-fallback.js      # Sinkronisasi soal.json untuk mode buka langsung file://
├── peserta.json          # Daftar mahasiswa (kosong, siap diisi)
├── peserta-fallback.js   # Sinkronisasi peserta.json untuk mode file://
├── Code.gs               # Kode Google Apps Script (tidak perlu di-upload ke GitHub)
└── audio/
    ├── listening-1.mp3   # Letakkan audio soal Listening 1 di sini
    ├── listening-2.mp3   # Letakkan audio soal Listening 2 di sini
    └── listening-3.mp3   # Letakkan audio soal Listening 3 di sini
```

## Fitur Utama
- **Listening (3 Soal, 4 Opsi A–D):**
  - 3 file audio terpisah (`audio/listening-1.mp3`, `listening-2.mp3`, `listening-3.mp3`).
  - Batas pemutaran **maksimal 2× per soal** (tersimpan di `localStorage`, tidak bisa di-reset dengan refresh, dan tidak bisa dipercepat/di-seek).
- **Reading (20 Soal, 4 Opsi A–D):**
  - Kotak teks bacaan (*Reading Passage*) yang nyaman dibaca dan bisa digunakan bersama oleh beberapa nomor soal.
- **Navigasi Terkelompok:** Sidebar/drawer memisahkan grup **🎧 Listening (1–3)** dan **📖 Reading (4–23)**.
- **Anti-Curang:** Fullscreen otomatis, deteksi pindah tab/aplikasi (3× auto-submit), blokir klik kanan & copy-paste.
- **Penguncian & Rekap Otomatis:** 1 NIM = 1 kali ujian, rincian skor Listening & Reading, EmailJS, dan Google Sheets baru.

## Variabel Template EmailJS
Tambahkan variabel berikut di template EmailJS baru Anda:
- `{{to_email}}`, `{{exam_title}}`, `{{nama_peserta}}`, `{{email_peserta}}`, `{{kelas}}`
- `{{listening_benar}}`, `{{reading_benar}}`
- `{{benar}}`, `{{salah}}`, `{{tidak_dijawab}}`, `{{total_soal}}`
- `{{skor_akhir}}`, `{{status_kelulusan}}`
- `{{durasi_pengerjaan}}`, `{{waktu_selesai}}`, `{{pelanggaran}}`, `{{alasan_submit}}`
