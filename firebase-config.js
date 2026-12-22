// ==========================================================================
//  PT. EWINDO · Viewer 3D Bobbin — pengaturan login (Firebase Authentication)
//  Selama nilai di bawah masih "ISI_...", LOGIN BELUM AKTIF dan viewer
//  terbuka tanpa login. Isi sesuai PANDUAN (bagian 3 dan 8), lalu simpan
//  (Commit changes) di GitHub; situs akan ter-deploy otomatis.
// ==========================================================================
window.EWINDO_CONFIG = {
  firebase: {
    apiKey: "ISI_API_KEY",
    authDomain: "ISI_PROJECT_ID.firebaseapp.com",
    projectId: "ISI_PROJECT_ID",
    storageBucket: "ISI_PROJECT_ID.firebasestorage.app",
    messagingSenderId: "ISI_ANGKA",
    appId: "ISI_APP_ID"
  },

  // Siapa yang boleh masuk?
  // - Kosongkan keduanya  = SIAPA SAJA yang berhasil login Google/GitHub boleh masuk.
  // - Isi allowedEmails   = hanya email di daftar ini.
  // - Isi allowedDomains  = semua email dari domain di daftar ini.
  // (Boleh diisi keduanya; cocok salah satu = diizinkan.)
  allowedEmails: [
    // "budi@gmail.com",
    // "sari@ewindo.co.id"
  ],
  allowedDomains: [
    // "ewindo.co.id"
  ]
};
