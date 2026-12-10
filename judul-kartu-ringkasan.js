/* ===== KARTU REKAP (halaman Rekap dan Data) =====
   Pemasukan lunas      = endorsement berstatus Lunas
   Menunggu pembayaran  = endorsement berstatus Belum bayar + DP
*/

// Mengisi angka pada dua kartu rekap.
function renderRekapKartu() {
  const uang = hitungUang(); // total lunas & menunggu
  isiTeks("lunas", formatJuta(uang.lunas)); // kartu "Pemasukan lunas"
  isiTeks("pending", formatJuta(uang.menunggu)); // kartu "Menunggu pembayaran"
}
/* ===== MOCK DATA =====
   Nanti bisa diganti dengan data asli dari localStorage (bagian anggota 4).
   status: "lunas" = sudah dibayar, "menunggu" = belum dibayar */
const endorsements = [
  { brand: "Brand A", bulan: "Jul", nominal: 1000000, status: "lunas" },
  { brand: "Brand B", bulan: "Agu", nominal: 1500000, status: "lunas" },
  { brand: "Brand C", bulan: "Sep", nominal: 1200000, status: "lunas" },
  { brand: "Brand A", bulan: "Okt", nominal: 1300000, status: "lunas" },
  { brand: "Brand B", bulan: "Nov", nominal: 3500000, status: "lunas" },
  { brand: "Brand C", bulan: "Des", nominal: 3200000, status: "menunggu" }
];
