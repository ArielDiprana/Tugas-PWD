/* ===== PENYIMPANAN DATA DAN TANGGAL =====
   File ini dimuat PERTAMA karena dipakai semua fitur lain.
   Isinya: tempat data (S), simpan/muat data, dan fungsi bantu tanggal/uang/teks.
   Data mulai dari KOSONG, dan disimpan di browser (localStorage) supaya tidak hilang saat di-refresh.
*/

const KEY = "contentPlanner.v1"; // nama "laci" tempat data disimpan di localStorage browser
const BATAS_MENDESAK = 3; // deadline <= 3 hari lagi dianggap MENDESAK (dipakai kartu, lencana, dan filter)
const NAMA_BULAN = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
]; // singkatan nama bulan

// Daftar tahap produksi. Urutannya = urutan kolom di papan. Mau tambah tahap? Tambah di sini.
const TAHAP = [
  { kode: "ide", nama: "Ide" }, // tahap 1
  { kode: "take-video", nama: "Take Video" }, // tahap 2
  { kode: "editing", nama: "Editing" }, // tahap 3
  { kode: "tayang", nama: "Tayang" }, // tahap 4
];

// S = seluruh data aplikasi.
// konten: { id, judul, platform ('tiktok'/'reels'), tahap (kode di TAHAP), deadline ('YYYY-MM-DD') }
// endo:   { id, brand, nilai (angka rupiah), deadline ('YYYY-MM-DD'), bayar ('belum'/'dp'/'lunas') }
let S = { konten: [], endo: [] }; // awalnya kosong

/* ---------- Tanggal ---------- */

// Mengubah objek Date menjadi teks "YYYY-MM-DD" memakai jam LOKAL (bukan UTC).
function iso(tanggal) {
  const tahun = tanggal.getFullYear(); // ambil tahun
  const bulan = String(tanggal.getMonth() + 1).padStart(2, "0"); // ambil bulan (0-11 jadi 1-12), isi 0 di depan
  const hari = String(tanggal.getDate()).padStart(2, "0"); // ambil tanggal, isi 0 di depan
  return tahun + "-" + bulan + "-" + hari; // gabungkan jadi "YYYY-MM-DD"
}

// Mengubah teks "YYYY-MM-DD" menjadi objek Date jam 00.00 lokal.
function parseIso(teks) {
  const bagian = String(teks).split("-"); // pecah "2026-12-09" menjadi ["2026","12","09"]
  return new Date(Number(bagian[0]), Number(bagian[1]) - 1, Number(bagian[2])); // buat Date (bulan dihitung dari 0)
}

// Mengambil nomor bulan (0-11) dari teks "YYYY-MM-DD".
function bulanOf(teks) {
  return Number(String(teks).slice(5, 7)) - 1; // ambil 2 angka bulan, kurangi 1
}

// Selisih hari antara HARI INI dan tanggal (negatif = sudah lewat).
function selisihHari(teks) {
  const hariIni = new Date(); // waktu sekarang
  hariIni.setHours(0, 0, 0, 0); // ubah ke jam 00.00 supaya yang dihitung hanya tanggalnya
  return Math.round((parseIso(teks) - hariIni) / 86400000); // selisih milidetik dibagi milidetik per hari
}

// Menentukan tulisan + warna lencana sisa hari. Mengembalikan { teks, kelas }.
function infoSisa(selisih) {
  if (selisih < 0)
    return { teks: "Terlambat " + -selisih + " hari", kelas: "mendesak" }; // sudah lewat: merah
  if (selisih === 0) return { teks: "Hari ini", kelas: "mendesak" }; // hari ini: merah
  if (selisih === 1) return { teks: "Besok", kelas: "mendesak" }; // besok: merah
  if (selisih <= BATAS_MENDESAK)
    return { teks: selisih + " hari lagi", kelas: "mendesak" }; // dekat sekali: merah
  if (selisih <= 7) return { teks: selisih + " hari lagi", kelas: "dekat" }; // 4-7 hari: kuning
  return { teks: selisih + " hari lagi", kelas: "aman" }; // masih lama: abu-ungu
}

// Mengubah "2026-12-10" menjadi "10 Des 2026".
function formatTanggal(teks) {
  const bagian = String(teks).split("-"); // pecah tahun, bulan, hari
  return (
    Number(bagian[2]) +
    " " +
    NAMA_BULAN[Number(bagian[1]) - 1] +
    " " +
    bagian[0]
  ); // susun ulang
}

/* ---------- Uang & teks ---------- */

// Mengubah 2000000 menjadi "Rp 2.000.000".
function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID"); // toLocaleString menambah titik pemisah ribuan
}

// Mengubah 8500000 menjadi "8,5 jt" (di bawah sejuta ditulis lengkap, mis. "500.000").
function formatJuta(angka) {
  if (angka >= 1000000) {
    // jika sejuta atau lebih
    return (
      (angka / 1000000).toLocaleString("id-ID", { maximumFractionDigits: 1 }) +
      " jt"
    ); // bagi sejuta, maksimal 1 angka desimal
  }
  return Number(angka).toLocaleString("id-ID"); // jika kurang dari sejuta
}

// Mengamankan teks buatan pengguna sebelum ditulis ke HTML (mencegah tulisan seperti <b> merusak tampilan).
function amankanTeks(teks) {
  return String(teks) // pastikan berupa teks
    .replace(/&/g, "&amp;") // & -> &amp;
    .replace(/</g, "&lt;") // < -> &lt;
    .replace(/>/g, "&gt;") // > -> &gt;
    .replace(/"/g, "&quot;"); // " -> &quot;
}

// Mengisi tulisan sebuah elemen berdasarkan id-nya (jika elemennya ada).
function isiTeks(id, teks) {
  const elemen = document.getElementById(id); // cari elemen
  if (elemen) elemen.textContent = teks; // isi tulisannya
}

// Total uang: lunas, dan menunggu (belum bayar + DP).
function hitungUang() {
  let lunas = 0; // penampung total lunas
  let menunggu = 0; // penampung total menunggu
  for (let i = 0; i < S.endo.length; i++) {
    // periksa semua endorsement satu per satu
    if (S.endo[i].bayar === "lunas")
      lunas = lunas + S.endo[i].nilai; // lunas -> tambah ke lunas
    else menunggu = menunggu + S.endo[i].nilai; // selain itu -> tambah ke menunggu
  }
  return { lunas: lunas, menunggu: menunggu }; // kembalikan keduanya
}

/* ---------- Mengelola daftar (konten / endo) ---------- */

// Membuat id baru = id terbesar + 1 (daftar kosong -> 1).
function idBaru(daftar) {
  let terbesar = 0; // mulai dari 0
  for (let i = 0; i < daftar.length; i++) {
    // periksa semua item
    if (daftar[i].id > terbesar) terbesar = daftar[i].id; // simpan id terbesar
  }
  return terbesar + 1; // id baru
}

// Mencari item di daftar berdasarkan id (tidak ketemu -> null).
function cariItem(daftar, id) {
  for (let i = 0; i < daftar.length; i++) {
    // periksa satu per satu
    if (daftar[i].id === id) return daftar[i]; // ketemu -> kembalikan
  }
  return null; // tidak ketemu
}

// Menghapus item berdasarkan id dari daftar.
function hapusItem(daftar, id) {
  for (let i = 0; i < daftar.length; i++) {
    // periksa satu per satu
    if (daftar[i].id === id) {
      // ketemu
      daftar.splice(i, 1); // buang 1 item di posisi i
      return; // selesai
    }
  }
}

// Mengurutkan salinan daftar dari deadline terdekat (daftar asli tidak berubah).
function urutkanDeadline(daftar) {
  const salinan = daftar.slice(); // salin supaya daftar asli aman
  salinan.sort(function (a, b) {
    // sort membandingkan dua item sekaligus
    if (a.deadline < b.deadline) return -1; // a lebih awal -> a di depan
    if (a.deadline > b.deadline) return 1; // a lebih akhir -> a di belakang
    return 0; // sama
  });
  return salinan; // kembalikan hasil
}

/* ---------- Penyimpanan ---------- */

// Memeriksa bentuk data yang dibaca agar data rusak tidak membuat web error.
function valid(data) {
  return data && Array.isArray(data.konten) && Array.isArray(data.endo); // harus punya dua daftar
}

// Membaca data dari localStorage. Jika belum ada / rusak, S tetap kosong.
function load() {
  try {
    // try = coba; jika error, lompat ke catch
    const teks = localStorage.getItem(KEY); // baca teks tersimpan
    if (teks) {
      // jika ada isinya
      const data = JSON.parse(teks); // ubah teks menjadi objek
      if (valid(data)) S = data; // pakai jika bentuknya benar
    }
  } catch (error) {
    console.warn("Data tersimpan tidak bisa dibaca, mulai dari kosong.", error); // tampilkan peringatan di Console
  }
}

// Menyimpan S ke localStorage.
function save() {
  try {
    // coba simpan
    localStorage.setItem(KEY, JSON.stringify(S)); // ubah objek menjadi teks lalu simpan
  } catch (error) {
    console.warn("Data gagal disimpan.", error); // tampilkan peringatan di Console
  }
}
