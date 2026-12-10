/* ===== TAMBAH / UBAH ENDORSEMENT (modal form) =====
   bukaFormEndorsement()    -> form kosong untuk endorsement baru
   bukaFormEndorsement(id)  -> form berisi data endorsement yang mau diubah
*/

// Membuka modal. id (boleh kosong) = id endorsement yang diubah.
function bukaFormEndorsement(id) {
  const modal = document.getElementById("modal-endorsement"); // elemen <dialog>
  document.getElementById("form-endorsement").reset(); // kosongkan semua isian
  document.getElementById("endo-id").value = ""; // anggap tambah baru dulu
  isiTeks("endo-modal-judul", "Endorsement baru"); // judul modal untuk tambah
  isiTeks("endo-simpan", "Simpan endorsement"); // tulisan tombol simpan

  if (id) {
    // jika id diberikan -> mode ubah
    const endo = cariItem(S.endo, id); // cari endorsement-nya
    if (endo) {
      // jika ketemu
      document.getElementById("endo-id").value = endo.id; // ingat id yang sedang diubah
      document.getElementById("form-brand").value = endo.brand; // isi nama brand
      document.getElementById("form-nominal").value = endo.nilai; // isi nominal
      document.getElementById("form-deadline").value = endo.deadline; // isi deadline
      document.getElementById("status-" + endo.bayar).checked = true; // pilih status pembayaran yang sesuai
      isiTeks("endo-modal-judul", "Ubah endorsement"); // judul modal untuk ubah
      isiTeks("endo-simpan", "Simpan perubahan"); // tulisan tombol simpan
    }
  }
  modal.showModal(); // tampilkan modal
}

// Dipanggil saat form disimpan.
function simpanEndorsement(event) {
  event.preventDefault(); // cegah halaman reload
  const idTeks = document.getElementById("endo-id").value; // "" = baru, angka = ubah
  const brand = document.getElementById("form-brand").value.trim(); // nama brand tanpa spasi berlebih
  const nilai = Number(document.getElementById("form-nominal").value); // nominal dijadikan angka
  const deadline = document.getElementById("form-deadline").value; // tanggal terpilih
  let bayar = "belum"; // status bawaan
  if (document.getElementById("status-dp").checked) bayar = "dp"; // jika DP dipilih
  if (document.getElementById("status-lunas").checked) bayar = "lunas"; // jika Lunas dipilih
  if (brand === "" || deadline === "" || !(nilai > 0)) return; // ada yang kosong/salah -> batal simpan

  if (idTeks === "") {
    // tambah baru
    S.endo.push({
      id: idBaru(S.endo),
      brand: brand,
      nilai: nilai,
      deadline: deadline,
      bayar: bayar,
    }); // masukkan ke data
  } else {
    // ubah data lama
    const endo = cariItem(S.endo, Number(idTeks)); // cari endorsement-nya
    if (endo) {
      // jika ketemu
      endo.brand = brand; // ganti brand
      endo.nilai = nilai; // ganti nominal
      endo.deadline = deadline; // ganti deadline
      endo.bayar = bayar; // ganti status
    }
  }
  document.getElementById("modal-endorsement").close(); // tutup modal
  simpanDanPerbarui(); // simpan & perbarui layar
}

// Dipanggil sekali oleh app.js.
function mulaiTambahEndorsement() {
  const modal = document.getElementById("modal-endorsement"); // elemen <dialog>
  document.getElementById("addE").addEventListener("click", function () {
    bukaFormEndorsement();
  }); // tombol "+ Endorsement baru"
  document.getElementById("endo-batal").addEventListener("click", function () {
    modal.close();
  }); // tombol Batal
  document.getElementById("endo-tutup").addEventListener("click", function () {
    modal.close();
  }); // tombol silang
  document
    .getElementById("form-endorsement")
    .addEventListener("submit", simpanEndorsement); // saat form disimpan
  modal.addEventListener("click", function (event) {
    // klik pada modal
    if (event.target === modal) modal.close(); // klik area gelap di luar kotak -> tutup
  });
}
