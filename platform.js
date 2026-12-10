/* ===== FILTER PAPAN (Platform, Deadline, Status) =====
   Menyimpan pilihan filter, lalu meminta papan menggambar ulang.
   Deadline: "Terlambat" = sudah lewat; "Mendesak" = terlambat atau <= BATAS_MENDESAK hari; "7 hari" = 0 sampai 7 hari lagi.
*/

let filterPlatform = "semua"; // pilihan filter platform saat ini
let filterDeadline = "semua"; // pilihan filter deadline saat ini
let filterStatus = "semua"; // pilihan filter status (tahap) saat ini

// Dipanggil saat sebuah tombol filter diklik.
function klikChip(event) {
  const tombol = event.currentTarget; // tombol yang diklik
  const grup = tombol.getAttribute("data-group"); // "platform" atau "deadline"
  const nilai = tombol.getAttribute("data-value"); // mis. "tiktok", "terlambat"
  if (grup === "platform") filterPlatform = nilai; // simpan pilihan platform
  if (grup === "deadline") filterDeadline = nilai; // simpan pilihan deadline

  const semua = document.querySelectorAll(
    '.filter-chip[data-group="' + grup + '"]',
  ); // semua tombol di grup yang sama
  for (let i = 0; i < semua.length; i++) {
    // periksa satu per satu
    if (semua[i] === tombol) {
      // tombol yang diklik
      semua[i].classList.add("is-active"); // beri warna terpilih
      semua[i].setAttribute("aria-pressed", "true"); // tandai terpilih
    } else {
      semua[i].classList.remove("is-active"); // lepas warna terpilih
      semua[i].setAttribute("aria-pressed", "false"); // tandai tidak terpilih
    }
  }
  renderPapan(); // gambar ulang papan dengan filter baru
}

// Dipanggil saat dropdown Status diganti.
function gantiStatus(event) {
  filterStatus = event.target.value; // simpan pilihan status
  renderPapan(); // gambar ulang papan
}

// Memeriksa apakah sebuah konten lolos semua filter. true = ditampilkan.
function cocokFilter(konten) {
  if (filterPlatform !== "semua" && konten.platform !== filterPlatform)
    return false; // platform tidak cocok
  if (filterStatus !== "semua" && konten.tahap !== filterStatus) return false; // tahap tidak cocok
  if (filterDeadline !== "semua") {
    // jika filter deadline dipakai
    if (konten.tahap === "tayang") return false; // yang sudah tayang tidak punya deadline lagi
    const selisih = selisihHari(konten.deadline); // hitung sisa hari
    if (filterDeadline === "terlambat") return selisih < 0; // hanya yang sudah lewat
    if (filterDeadline === "mendesak") return selisih <= BATAS_MENDESAK; // yang mendesak
    if (filterDeadline === "7-hari") return selisih >= 0 && selisih <= 7; // 0 sampai 7 hari lagi
  }
  return true; // lolos semua filter
}

// Dipanggil sekali oleh app.js.
function mulaiPlatform() {
  const tombolFilter = document.querySelectorAll(".filter-chip"); // semua tombol filter
  for (let i = 0; i < tombolFilter.length; i++) {
    // periksa satu per satu
    tombolFilter[i].addEventListener("click", klikChip); // saat diklik -> klikChip
  }
  document
    .getElementById("filter-status")
    .addEventListener("change", gantiStatus); // dropdown status
}
