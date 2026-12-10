/* ===== 4 KARTU RINGKASAN (Beranda) =====
   Sudah lunas | Belum masuk | Konten mendesak | Sudah tayang
   "Belum masuk" = endorsement berstatus Belum bayar + DP.
   "Mendesak" = konten yang belum tayang dan deadline-nya <= BATAS_MENDESAK hari (termasuk terlambat).
*/

// Mengisi angka pada keempat kartu.
function renderRingkasan() {
  const uang = hitungUang(); // total lunas & menunggu
  isiTeks("val-lunas", formatJuta(uang.lunas)); // kartu 1
  isiTeks("val-belum", formatJuta(uang.menunggu)); // kartu 2

  let mendesak = 0; // penghitung konten mendesak
  let tayang = 0; // penghitung konten tayang
  for (let i = 0; i < S.konten.length; i++) {
    // periksa semua konten
    const k = S.konten[i]; // konten ke-i
    if (k.tahap === "tayang") {
      // sudah tayang
      tayang = tayang + 1; // tambah penghitung tayang
    } else if (selisihHari(k.deadline) <= BATAS_MENDESAK) {
      // belum tayang & deadline dekat/lewat
      mendesak = mendesak + 1; // tambah penghitung mendesak
    }
  }
  isiTeks("val-mendesak", mendesak); // kartu 3
  isiTeks("val-tayang", tayang); // kartu 4
}
