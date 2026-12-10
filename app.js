/* ===== APP =====
   File ini dimuat PALING AKHIR. Tugasnya:
   1. Memuat potongan HTML (navbar.html, header.html, dst.) ke dalam index.html
   2. Setelah semuanya termuat, menyalakan semua fitur
   Catatan: memakai fetch(), jadi buka lewat server lokal (mis. Live Server di VS Code),
   bukan dengan klik dua kali file index.html.
*/

let jumlahBagian = 0; // berapa potongan HTML yang diminta dimuat
let bagianSelesai = 0; // berapa potongan yang sudah selesai dimuat

// Memuat satu file HTML ke dalam elemen ber-id tertentu.
// setelahMuat (boleh kosong) = fungsi yang dijalankan sesudah file ini termuat.
function muatBagian(idTempat, namaFile, setelahMuat) {
  jumlahBagian = jumlahBagian + 1; // catat satu permintaan lagi
  fetch(namaFile) // minta file ke server
    .then(function (jawaban) {
      return jawaban.text();
    }) // ambil isinya sebagai teks
    .then(function (teks) {
      // setelah teks didapat
      const dokumen = new DOMParser().parseFromString(teks, "text/html"); // baca teks sebagai dokumen HTML
      document.getElementById(idTempat).innerHTML = dokumen.body.innerHTML; // tempel isi <body> ke wadahnya
      if (setelahMuat) setelahMuat(); // jalankan fungsi tambahan jika ada
      bagianSelesai = bagianSelesai + 1; // catat satu bagian selesai
      if (bagianSelesai === jumlahBagian) mulaiAplikasi(); // semua selesai -> nyalakan aplikasi
    })
    .catch(function () {
      // jika gagal memuat
      alert(
        "Gagal memuat " +
          namaFile +
          ". Buka web lewat Live Server (bukan klik dua kali).",
      ); // beri tahu pengguna
    });
}

// Menggambar ulang SEMUA bagian yang memakai data.
function perbaruiSemua() {
  renderRingkasan(); // 4 kartu di Beranda
  renderAlur(); // angka Alur produksi
  renderPapan(); // papan kanban
  renderEndorsement(); // daftar endorsement
  renderRekapKartu(); // 2 kartu di Rekap
  renderPerBulan(); // grafik per bulan
  renderBrand(); // grafik per brand
}

// Dipanggil setiap kali data berubah: simpan dulu, lalu gambar ulang layar.
function simpanDanPerbarui() {
  save(); // simpan ke localStorage
  perbaruiSemua(); // perbarui tampilan
}

// Memindahkan sebuah <dialog> (modal) ke luar halaman, langsung di bawah <body>.
// Alasan: modal yang berada di dalam halaman yang sedang disembunyikan tidak akan bisa muncul.
function pindahkanModal(id) {
  const modal = document.getElementById(id); // cari modalnya
  document.body.appendChild(modal); // pindahkan ke <body>
}

// Dijalankan sekali, setelah semua potongan HTML termuat.
function mulaiAplikasi() {
  load(); // baca data tersimpan (kalau belum ada, tetap kosong)
  pindahkanModal("modalKonten"); // modal konten supaya bisa dibuka dari halaman mana pun
  pindahkanModal("modal-endorsement"); // modal endorsement supaya bisa dibuka dari halaman mana pun
  mulaiNavbar(); // pasang menu & pindah halaman
  mulaiResetData(); // pasang tombol Reset data
  mulaiHeader(); // pasang tombol di header
  mulaiFooter(); // isi tahun & pasang tombol footer
  mulaiPlatform(); // pasang filter papan
  mulaiTambahKonten(); // pasang modal konten
  mulaiTambahEndorsement(); // pasang modal endorsement
  perbaruiSemua(); // tampilkan data pertama kali
}

// Daftar potongan HTML yang dimuat (id wadah di index.html, nama file).
muatBagian("navbar", "navbar.html"); // navbar
muatBagian("reset-data", "reset-data.html"); // tombol reset
muatBagian("header", "header.html"); // kartu header
muatBagian("empat-bagian", "4bagian.html"); // 4 kartu ringkasan
muatBagian("alur-produksi", "alur_produksi.html"); // alur produksi
muatBagian("tambah-konten", "tambah-konten-baru.html"); // judul papan + tombol + modal konten
muatBagian("platform", "platform.html"); // filter
muatBagian("papan-produksi", "papan_produksi.html"); // papan kanban
muatBagian("tambah-endorsement", "TambahEndorsment.html"); // judul endorsement + tombol + modal
muatBagian("endorsement-list", "EndorsementList.html"); // daftar endorsement
muatBagian("rekap-judul", "judul-kartu-ringkasan.html"); // judul + kartu rekap
muatBagian("perbulan", "perbulan.html"); // grafik per bulan
muatBagian("brand", "brand.html"); // grafik per brand
muatBagian("footer", "footer.html"); // footer
