// script.js - hanya fungsi tombol. Tampilan 100% diatur index.html & style.css.
const wadah = document.getElementById("endo"); // Wadah semua baris

wadah.addEventListener("click", (e) => {
  // Satu listener untuk semua tombol
  const tombol = e.target.closest("[data-act]");
  if (!tombol) return;
  const baris = tombol.closest(".endo-row");
  const brand = baris.querySelector(".endo-brand").textContent;
  if (tombol.dataset.act === "hapus") baris.remove(); // Hapus baris
  if (tombol.dataset.act === "ubah") alert("Buka form edit untuk " + brand); // Ganti dengan dialog dE nanti
});
