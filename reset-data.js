const badge = document.getElementById("badge");
const btnReset = document.getElementById("btnReset");
const btnTambah = document.getElementById("btnTambah");

let jumlah = 3;

function perbaruiBadge() {
  badge.textContent = jumlah;

  // Sembunyikan badge jika data kosong
  badge.style.display = jumlah === 0 ? "none" : "flex";

  // Jalankan animasi
  badge.classList.remove("berubah");
  void badge.offsetWidth; // memicu ulang animasi
  badge.classList.add("berubah");
}

btnReset.addEventListener("click", function () {
  if (jumlah === 0) return;

  const yakin = confirm("Yakin ingin mereset data?");
  if (yakin) {
    jumlah = 0;
    perbaruiBadge();
  }
});

btnTambah.addEventListener("click", function () {
  jumlah++;
  perbaruiBadge();
});
