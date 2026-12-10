/* ===== GRAFIK PER BRAND =====
   Total endorsement per brand (semua status dijumlahkan), diurutkan dari terbesar.
   Setiap brand punya warna sendiri; warnanya tetap sesuai urutan brand pertama kali dimasukkan.
*/

const WARNA_BRAND = [
  "#4f6bed",
  "#22b8cf",
  "#f59f00",
  "#e64980",
  "#37b24d",
  "#7048e8",
  "#f76707",
  "#1098ad",
]; // daftar warna (dipakai bergiliran)

// Menggambar grafik per brand.
function renderBrand() {
  const wadah = document.getElementById("brand-chart"); // wadah daftar brand
  if (!wadah) return; // jika belum ada, berhenti

  if (S.endo.length === 0) {
    // belum ada data
    wadah.innerHTML =
      '<li class="brand-kosong">Belum ada data endorsement.</li>'; // pesan kosong
    return; // selesai
  }

  const daftar = []; // daftar brand unik: { nama, total, warna }
  for (let i = 0; i < S.endo.length; i++) {
    // periksa semua endorsement
    const nama = S.endo[i].brand.trim(); // nama brand tanpa spasi berlebih
    let ketemu = null; // penampung brand yang sudah ada di daftar
    for (let j = 0; j < daftar.length; j++) {
      // cari apakah brand ini sudah ada
      if (daftar[j].nama.toLowerCase() === nama.toLowerCase())
        ketemu = daftar[j]; // ketemu (huruf besar/kecil diabaikan)
    }
    if (ketemu) {
      // brand sudah ada
      ketemu.total = ketemu.total + S.endo[i].nilai; // tambahkan nominalnya
    } else {
      // brand baru
      daftar.push({
        nama: nama,
        total: S.endo[i].nilai,
        warna: WARNA_BRAND[daftar.length % WARNA_BRAND.length],
      }); // masukkan dengan warna berikutnya
    }
  }

  daftar.sort(function (a, b) {
    return b.total - a.total;
  }); // urutkan dari total terbesar
  const terbesar = daftar[0].total; // total terbesar = 100% panjang batang

  let html = ""; // penampung HTML semua baris
  for (let k = 0; k < daftar.length; k++) {
    // buat baris satu per satu
    const persen = (daftar[k].total / terbesar) * 100; // panjang batang dalam persen
    html += '<li class="brand-row">'; // buka baris
    html += '<div class="brand-row-head">'; // nama + nominal
    html +=
      '<span class="brand-label">' + amankanTeks(daftar[k].nama) + "</span>"; // nama brand
    html +=
      '<span class="brand-value">' + formatRupiah(daftar[k].total) + "</span>"; // total nominal
    html += "</div>"; // tutup nama + nominal
    html +=
      '<div class="brand-track"><div class="brand-fill" style="width:' +
      persen +
      "%;background:" +
      daftar[k].warna +
      '"></div></div>'; // batang berwarna
    html += "</li>"; // tutup baris
  }
  wadah.innerHTML = html; // tampilkan semuanya sekaligus
}
