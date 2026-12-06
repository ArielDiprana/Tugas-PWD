// ===== navbar.js (versi simpel) =====
// Fungsi: saat menu diklik, menu itu jadi aktif (warna navy),
// menu lainnya kembali biasa.

// 1. Ambil semua tautan menu
const menu = document.querySelectorAll(".navbar__link");

// 2. Untuk setiap menu, pasang "pendengar klik"
menu.forEach(function (item) {
  item.addEventListener("click", function () {
    // a. Hapus tanda aktif dari semua menu
    menu.forEach(function (m) {
      m.classList.remove("is-active");
      m.removeAttribute("aria-current");
    });

    // b. Pasang tanda aktif hanya di menu yang diklik
    item.classList.add("is-active");
    item.setAttribute("aria-current", "page");
  });
});
