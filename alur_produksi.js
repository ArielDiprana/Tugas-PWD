/* ===== ALUR PRODUKSI (Beranda) =====
   Menampilkan jumlah konten di setiap tahap: Ide, Take video, Editing, Tayang.
*/

// Mengisi angka di setiap kotak tahap.
function renderAlur() {
  for (let i = 0; i < TAHAP.length; i++) {
    // periksa setiap tahap
    let jumlah = 0; // penghitung konten di tahap ini
    for (let j = 0; j < S.konten.length; j++) {
      // periksa semua konten
      if (S.konten[j].tahap === TAHAP[i].kode) jumlah = jumlah + 1; // tahap sama -> tambah
    }
    const elemen = document.querySelector(
      '[data-jumlah="' + TAHAP[i].kode + '"]',
    ); // cari badge angka tahap ini
    if (elemen) {
      // jika ada
      elemen.textContent = jumlah; // tulis angkanya
      elemen.setAttribute("aria-label", jumlah + " item"); // untuk screen reader
    }
  }
}
