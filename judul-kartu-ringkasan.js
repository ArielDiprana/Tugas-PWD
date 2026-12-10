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
