/* ===== HEADER =====
   Tombol "Konten baru" dan "Endorsement baru" di kartu header membuka form masing-masing.
*/

// Dipanggil sekali oleh app.js.
function mulaiHeader() {
  const tombolKonten = document.getElementById("btn-konten"); // tombol "Konten baru"
  const tombolEndorsement = document.getElementById("btn-endorsement"); // tombol "Endorsement baru"

  tombolKonten.addEventListener("click", function (event) {
    // saat tombol konten diklik
    event.preventDefault(); // batalkan perilaku link (agar halaman tidak lompat)
    bukaFormKonten(); // buka form konten baru
  });

  tombolEndorsement.addEventListener("click", function (event) {
    // saat tombol endorsement diklik
    event.preventDefault(); // batalkan perilaku link
    bukaFormEndorsement(); // buka form endorsement baru
  });
}
