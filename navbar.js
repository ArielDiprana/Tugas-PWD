/* ===== NAVBAR =====
   Fungsi: berpindah antar 3 halaman (Beranda, Kelola Konten, Rekap dan Data)
   berdasarkan bagian # di alamat web (mis. index.html#kelola-konten).
*/

// Mengatur halaman mana yang tampil sesuai alamat (hash) saat ini.
function tampilkanHalaman() {
  const nama = window.location.hash.replace("#", ""); // ambil tulisan setelah tanda #
  let halaman = "beranda"; // halaman bawaan
  let menuAktif = "beranda"; // menu yang ditandai aktif
  if (nama === "kelola-konten") {
    halaman = "kelola";
    menuAktif = "kelola-konten";
  } // menu Kelola Konten
  if (nama === "rekap-dan-data") {
    halaman = "rekap";
    menuAktif = "rekap-dan-data";
  } // menu Rekap dan Data

  const semuaHalaman = document.querySelectorAll(".view"); // ambil ketiga halaman
  for (let i = 0; i < semuaHalaman.length; i++) {
    // periksa satu per satu
    if (semuaHalaman[i].getAttribute("data-view") === halaman) {
      // halaman yang dipilih
      semuaHalaman[i].classList.add("is-active"); // tampilkan
    } else {
      semuaHalaman[i].classList.remove("is-active"); // sembunyikan
    }
  }

  const semuaMenu = document.querySelectorAll(".navbar__link"); // ambil semua tautan menu navbar
  for (let j = 0; j < semuaMenu.length; j++) {
    // periksa satu per satu
    if (semuaMenu[j].getAttribute("href") === "#" + menuAktif) {
      // menu yang sedang dibuka
      semuaMenu[j].classList.add("is-active"); // beri warna navy
      semuaMenu[j].setAttribute("aria-current", "page"); // tandai untuk screen reader
    } else {
      semuaMenu[j].classList.remove("is-active"); // kembalikan ke biasa
      semuaMenu[j].removeAttribute("aria-current"); // hapus tanda
    }
  }

  const tempatReset = document.getElementById("reset-data"); // wadah tombol Reset data
  if (tempatReset) tempatReset.hidden = halaman === "beranda"; // tombol reset disembunyikan di Beranda
  window.scrollTo(0, 0); // kembali ke atas halaman
}

// Dipanggil sekali oleh app.js.
function mulaiNavbar() {
  window.addEventListener("hashchange", tampilkanHalaman); // setiap alamat berubah -> ganti halaman
  tampilkanHalaman(); // tampilkan halaman yang sesuai saat web pertama dibuka
}
