/* ===== RESET DATA =====
   Tombol "Reset data": menghapus SEMUA konten dan endorsement setelah pengguna yakin.
*/

// Menghapus semua data.
function resetData() {
  const yakin = confirm(
    "Semua konten dan endorsement akan dihapus dan tidak bisa dikembalikan. Yakin ingin mereset data?",
  ); // kotak tanya Ya/Batal
  if (!yakin) return; // jika Batal, berhenti
  S = { konten: [], endo: [] }; // kosongkan data
  simpanDanPerbarui(); // simpan data kosong lalu perbarui layar
}

// Dipanggil sekali oleh app.js.
function mulaiResetData() {
  const tombol = document.getElementById("btnReset"); // ambil tombol reset
  tombol.addEventListener("click", resetData); // saat diklik -> jalankan resetData
}
