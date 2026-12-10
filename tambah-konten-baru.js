/* ===== TAMBAH / UBAH KONTEN (modal form) =====
   bukaFormKonten()    -> form kosong untuk konten baru
   bukaFormKonten(id)  -> form berisi data konten yang mau diubah
*/

// Membuka modal. id (boleh kosong) = id konten yang diubah.
function bukaFormKonten(id) {
  const modal = document.getElementById("modalKonten"); // elemen <dialog>
  const form = document.getElementById("formKonten"); // form di dalam modal
  form.reset(); // kosongkan semua isian
  document.getElementById("konten-id").value = ""; // anggap tambah baru dulu
  isiTeks("konten-modal-judul", "Tambah konten"); // judul modal untuk tambah
  isiTeks("konten-simpan", "Simpan"); // tulisan tombol simpan

  if (id) {
    // jika id diberikan -> mode ubah
    const konten = cariItem(S.konten, id); // cari kontennya
    if (konten) {
      // jika ketemu
      document.getElementById("konten-id").value = konten.id; // ingat id yang sedang diubah
      document.getElementById("konten-judul").value = konten.judul; // isi judul
      document.getElementById("konten-platform").value = konten.platform; // isi platform
      document.getElementById("konten-tahap").value = konten.tahap; // isi tahap
      document.getElementById("konten-deadline").value = konten.deadline; // isi deadline
      isiTeks("konten-modal-judul", "Ubah konten"); // judul modal untuk ubah
      isiTeks("konten-simpan", "Simpan perubahan"); // tulisan tombol simpan
    }
  }
  modal.showModal(); // tampilkan modal (dengan latar gelap)
}

// Dipanggil saat form disimpan.
function simpanKonten(event) {
  event.preventDefault(); // cegah halaman reload
  const idTeks = document.getElementById("konten-id").value; // "" = baru, angka = ubah
  const judul = document.getElementById("konten-judul").value.trim(); // judul tanpa spasi berlebih
  const platform = document.getElementById("konten-platform").value; // platform terpilih
  const tahap = document.getElementById("konten-tahap").value; // tahap terpilih
  const deadline = document.getElementById("konten-deadline").value; // tanggal terpilih
  if (judul === "" || deadline === "") return; // judul/deadline kosong -> batal simpan

  if (idTeks === "") {
    // tambah baru
    S.konten.push({
      id: idBaru(S.konten),
      judul: judul,
      platform: platform,
      tahap: tahap,
      deadline: deadline,
    }); // masukkan ke data
  } else {
    // ubah data lama
    const konten = cariItem(S.konten, Number(idTeks)); // cari kontennya
    if (konten) {
      // jika ketemu
      konten.judul = judul; // ganti judul
      konten.platform = platform; // ganti platform
      konten.tahap = tahap; // ganti tahap
      konten.deadline = deadline; // ganti deadline
    }
  }
  document.getElementById("modalKonten").close(); // tutup modal
  simpanDanPerbarui(); // simpan & perbarui layar
}

// Dipanggil sekali oleh app.js.
function mulaiTambahKonten() {
  const modal = document.getElementById("modalKonten"); // elemen <dialog>
  document.getElementById("addK").addEventListener("click", function () {
    bukaFormKonten();
  }); // tombol "+ Konten baru"
  document.getElementById("btnBatal").addEventListener("click", function () {
    modal.close();
  }); // tombol Batal
  document
    .getElementById("btnTutupKonten")
    .addEventListener("click", function () {
      modal.close();
    }); // tombol silang
  document
    .getElementById("formKonten")
    .addEventListener("submit", simpanKonten); // saat form disimpan
  modal.addEventListener("click", function (event) {
    // klik pada modal
    if (event.target === modal) modal.close(); // jika yang diklik area gelap di luar kotak -> tutup
  });
}
