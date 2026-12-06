// filter.js – JavaScript sederhana (opsional)
// Tugasnya satu: saat tombol filter diklik, tombol itu jadi "terpilih"
// dan tombol lain di grup yang sama jadi tidak terpilih.

// 1. Ambil semua tombol filter di halaman
var tombol = document.querySelectorAll(".filter-chip");

// 2. Untuk setiap tombol, pasang aksi saat diklik
tombol.forEach(function (satuTombol) {
  satuTombol.addEventListener("click", function () {

    // 3. Ambil semua tombol di grup yang sama (misal: Semua, TikTok, Reels)
    var satuGrup = satuTombol.parentElement.querySelectorAll(".filter-chip");

    // 4. Matikan semua tombol di grup itu
    satuGrup.forEach(function (t) {
      t.classList.remove("is-active");
      t.setAttribute("aria-pressed", "false");
    });

    // 5. Nyalakan hanya tombol yang diklik
    satuTombol.classList.add("is-active");
    satuTombol.setAttribute("aria-pressed", "true");
  });
});// filter.js – JavaScript sederhana (opsional)
// Tugasnya satu: saat tombol filter diklik, tombol itu jadi "terpilih"
// dan tombol lain di grup yang sama jadi tidak terpilih.

// 1. Ambil semua tombol filter di halaman
var tombol = document.querySelectorAll(".filter-chip");

// 2. Untuk setiap tombol, pasang aksi saat diklik
tombol.forEach(function (satuTombol) {
  satuTombol.addEventListener("click", function () {

    // 3. Ambil semua tombol di grup yang sama (misal: Semua, TikTok, Reels)
    var satuGrup = satuTombol.parentElement.querySelectorAll(".filter-chip");

    // 4. Matikan semua tombol di grup itu
    satuGrup.forEach(function (t) {
      t.classList.remove("is-active");
      t.setAttribute("aria-pressed", "false");
    });

    // 5. Nyalakan hanya tombol yang diklik
    satuTombol.classList.add("is-active");
    satuTombol.setAttribute("aria-pressed", "true");
  });
});