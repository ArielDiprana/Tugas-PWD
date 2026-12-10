/* ===== FOOTER =====
   1. Mengisi tahun hak cipta otomatis.
   2. Tombol "Konten baru" & "Endorsement baru" di footer membuka form.
*/

// Dipanggil sekali oleh app.js.
function mulaiFooter() {
  isiTeks("tahun", new Date().getFullYear()); // isi tahun otomatis, jadi tidak perlu ganti manual

  const tombolKonten = document.querySelector(
    '.site-footer a[href="#konten-baru"]',
  ); // tombol konten di footer
  const tombolEndorsement = document.querySelector(
    '.site-footer a[href="#endorsement-baru"]',
  ); // tombol endorsement di footer

  tombolKonten.addEventListener("click", function (event) {
    // saat tombol konten diklik
    event.preventDefault(); // batalkan perilaku link
    bukaFormKonten(); // buka form konten baru
  });

  tombolEndorsement.addEventListener("click", function (event) {
    // saat tombol endorsement diklik
    event.preventDefault(); // batalkan perilaku link
    bukaFormEndorsement(); // buka form endorsement baru
  });
}
