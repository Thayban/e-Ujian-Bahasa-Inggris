/**
 * Integrasi Pengiriman Email Otomatis via EmailJS (MK Bahasa Inggris)
 */

window.CBTEmail = {
  isConfigured(cfg) {
    if (!cfg || !cfg.emailjs) return false;
    const { enabled, serviceId, templateId, publicKey } = cfg.emailjs;
    if (!enabled) return false;
    if (!serviceId || serviceId.includes("YOUR_")) return false;
    if (!templateId || templateId.includes("YOUR_")) return false;
    if (!publicKey || publicKey.includes("YOUR_")) return false;
    if (!cfg.resultRecipientEmail || cfg.resultRecipientEmail.includes("GANTI_DENGAN_EMAIL_KAMU")) {
      return false;
    }
    return true;
  },

  async sendResult(resultData, cfg) {
    const recipient = cfg.resultRecipientEmail || "GANTI_DENGAN_EMAIL_KAMU@gmail.com";

    if (!this.isConfigured(cfg)) {
      console.info("[CBT English Email - Belum Dikonfigurasi]", { to_email: recipient, ...resultData });
      return {
        ok: false,
        mode: "demo",
        message: `EmailJS belum diaktifkan. Silakan isi Service ID, Template ID, Public Key, dan email tujuan di config.js.`
      };
    }

    if (typeof window.emailjs === "undefined") {
      return {
        ok: false,
        mode: "error",
        message: "SDK EmailJS gagal dimuat. Periksa koneksi internet Anda lalu klik 'Kirim Ulang Email'."
      };
    }

    const templateParams = {
      to_email: recipient,
      exam_title: cfg.examTitle,
      nama_peserta: resultData.namaPeserta,
      email_peserta: resultData.emailPeserta,
      kelas: resultData.kelas || "-",
      listening_benar: `${resultData.listeningCorrect} / ${resultData.listeningTotal}`,
      reading_benar: `${resultData.readingCorrect} / ${resultData.readingTotal}`,
      benar: resultData.benar,
      salah: resultData.salah,
      tidak_dijawab: resultData.tidakDijawab,
      total_soal: resultData.totalSoal,
      skor_akhir: resultData.skorAkhir,
      status_kelulusan: resultData.statusKelulusan,
      waktu_selesai: resultData.waktuSelesaiFormatted,
      durasi_pengerjaan: resultData.durasiPengerjaan,
      pelanggaran: `${resultData.violations || 0} kali`,
      alasan_submit: resultData.submitReasonLabel || (resultData.autoSubmitted ? "Waktu Habis (Otomatis)" : "Disubmit Peserta")
    };

    try {
      window.emailjs.init({ publicKey: cfg.emailjs.publicKey });
      await window.emailjs.send(cfg.emailjs.serviceId, cfg.emailjs.templateId, templateParams);
      return {
        ok: true,
        mode: "sent",
        message: `Ringkasan hasil berhasil dikirim otomatis ke ${recipient}.`
      };
    } catch (err) {
      console.error("[CBT English Email Error]", err);
      const detail = err && (err.text || err.message) ? (err.text || err.message) : "Terjadi kesalahan jaringan/konfigurasi.";
      return {
        ok: false,
        mode: "error",
        message: `Gagal mengirim email otomatis ke ${recipient}: ${detail}`
      };
    }
  }
};
