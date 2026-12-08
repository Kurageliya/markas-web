// Daftar web di markas. Nambah web baru? Cukup tambah satu entri di sini.
//
//   repo        nama repo di github.com/Kurageliya (dipakai buat tombol repo dan tanggal)
//   nama        nama yang tertulis di papan nama
//   url         alamat webnya (dicek online/tidak dari browser)
//   catatan     keterangan singkat, ditulis kayak coretan spidol
//   foto        tangkapan layar 3:4 di folder foto/ (boleh dikosongkan)
//   cek         (opsional) gambar kecil yang pasti ada di web itu, relatif ke url.
//               Dimuat sebagai <img>: kebuka = ADA, gagal/kelamaan = KELUAR.
//               Tanpa cek: halamannya diminta langsung (perlu header CORS,
//               GitHub Pages dan Vercel sudah punya) dan harus jawab 2xx.
//   privat      true kalau repo-nya privat: tombol repo disembunyikan
//   diperbarui  tanggal cadangan (YYYY-MM-DD) kalau GitHub tidak bisa ditanya,
//               atau repo-nya privat sehingga tidak muncul di API publik

window.MARKAS = {
  github: "Kurageliya",

  web: [
    {
      repo: "akai-ito",
      nama: "Akai Ito",
      url: "https://akai-ito-booth.vercel.app/",
      catatan: "Photobooth berdua di browser, sejauh apa pun",
      foto: "foto/akai-ito.jpg",
      cek: "aset/elemen/arcade/kecil/koin.webp",
      diperbarui: "2026-12-08",
    },
    {
      repo: "Kurageliya.github.io",
      nama: "Profil",
      url: "https://kurageliya.github.io/",
      catatan: "Website profil, dari senja sampai lampu desa nyala",
      foto: "foto/profil.jpg",
      cek: "img/ikon.svg",
      diperbarui: "2026-12-05",
    },
    {
      repo: "satu-film-lagi",
      nama: "Satu Film Lagi",
      url: "https://satu-film-lagi.vercel.app/",
      catatan: "Daftar tontonan bergaya berkas produksi anime",
      foto: "foto/satu-film-lagi.jpg",
      cek: "img/manik.svg",
      diperbarui: "2026-12-03",
    },
    {
      repo: "rijal-silva",
      nama: "Rijal & Silva",
      url: "https://kurageliya.github.io/rijal-silva/",
      catatan: "Scrapbook berdua. Bukunya dikunci, cuma buat dua orang",
      foto: "foto/rijal-silva.jpg",
      diperbarui: "2026-11-30",
    },
    {
      repo: "mugiwara",
      nama: "Mugiwara",
      url: "https://kurageliya.github.io/mugiwara/",
      catatan: "Fan page kru Topi Jerami (One Piece)",
      foto: "foto/mugiwara.jpg",
      cek: "assets/favicon.svg",
      diperbarui: "2026-11-28",
    },
    {
      repo: "aura-decoder",
      nama: "Aura Decoder",
      url: "https://kurageliya.github.io/aura-decoder/",
      catatan: "Kuis iseng: baca aura kamu dalam 2 menit",
      foto: "foto/aura-decoder.jpg",
      diperbarui: "2026-08-28",
    },
    {
      repo: "webStoreage",
      nama: "Toko Besi Manager",
      url: "https://web-storeage.vercel.app/",
      catatan: "Kasir & gudang toko besi, proyek iseng biar nggak gabut",
      foto: "foto/web-storeage.jpg",
      cek: "favicon.svg",
      privat: true,
      diperbarui: "2026-08-06",
    },
  ],

  // Yang nggak punya website (atau sudah tidak online): tampil di laci bawah.
  belakangLayar: [
    {
      repo: "WindowsIsland",
      nama: "WindowsIsland",
      catatan: "Aplikasi widget buat Windows",
      jenis: "aplikasi desktop",
      privat: true,
      diperbarui: "2026-12-05",
    },
    {
      repo: "tour-de-lombok",
      nama: "Tour de Lombok",
      catatan: "Website tur, Spring Boot + Thymeleaf. Belum di-hosting",
      jenis: "Spring Boot",
      diperbarui: "2026-11-26",
    },
    {
      repo: "go-sinau",
      nama: "Go Sinau",
      catatan: "API latihan pakai Go",
      jenis: "API Go",
      diperbarui: "2026-07-30",
    },
    {
      repo: "rijal-silva-lama",
      nama: "Rijal & Silva (lama)",
      catatan: "Versi lama scrapbook, sudah pensiun. Penggantinya ada di papan atas",
      jenis: "sudah tidak online",
      privat: true,
      diperbarui: "2026-11-30",
    },
  ],
};
