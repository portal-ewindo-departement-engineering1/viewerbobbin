// ==========================================================================
//  PT. EWINDO · Viewer 3D Bobbin — pengaturan login (Firebase Authentication)
//  Selama nilai di bawah masih "ISI_...", LOGIN BELUM AKTIF dan viewer
//  terbuka tanpa login. Isi sesuai PANDUAN (bagian 3 dan 8), lalu simpan
//  (Commit changes) di GitHub; situs akan ter-deploy otomatis.
// ==========================================================================
window.EWINDO_CONFIG = {
  firebase: {
    apiKey: "AIzaSyC7v_22gCpG38-C7NKEyRz35EbOEOvA9RU",
    authDomain: "bobbin-ewindo.firebaseapp.com",
    projectId: "bobbin-ewindo",
    storageBucket: "bobbin-ewindo.firebasestorage.app",
    messagingSenderId: "8014277201",
    appId: "1:8014277201:web:44f8e9039f0584006ea670"
  },

  // Siapa yang boleh masuk?
  // - Kosongkan keduanya  = SIAPA SAJA yang berhasil login Google/GitHub boleh masuk.
  // - Isi allowedEmails   = hanya email di daftar ini.
  // - Isi allowedDomains  = semua email dari domain di daftar ini.
  // (Boleh diisi keduanya; cocok salah satu = diizinkan.)
  allowedEmails: [
    // "ewindoengineer@gmail.com",
    // "ferdidocapll@gmail.com",
    // "ardisugili11@gmail.com",
    // "ferdi@ewindo.co.id"
  ],
  allowedDomains: [
    // "ewindo.co.id"
  ]
};
