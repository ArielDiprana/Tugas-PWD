/* ===== DAFTAR ENDORSEMENT =====
   Menggambar baris endorsement dari data (S.endo), diurutkan dari deadline terdekat.
   Tiap baris punya: harga, lencana sisa hari, dropdown status pembayaran, tombol Ubah & Hapus.
*/

// Membuat teks HTML untuk satu baris endorsement.
function buatBarisEndo(endo) {
  let lencana; // penampung tulisan + warna lencana
  if (endo.bayar === "lunas") {
    // sudah lunas
    lencana = { teks: "Sudah lunas", kelas: "selesai" }; // hijau
  } else {
    // belum lunas -> tampilkan sisa hari
    lencana = infoSisa(selisihHari(endo.deadline)); // hitung dari deadline
  }

  let html = '<div class="endo-row">'; // buka baris
  html += '<div class="endo-info">'; // kolom kiri
  html += '<p class="endo-brand">' + amankanTeks(endo.brand) + "</p>"; // nama brand
  html +=
    '<p class="endo-deadline">Deadline ' +
    formatTanggal(endo.deadline) +
    "</p>"; // tanggal deadline
  html += "</div>"; // tutup kolom kiri
  html += '<div class="endo-meta">'; // kolom kanan
  html += '<span class="endo-price">' + formatRupiah(endo.nilai) + "</span>"; // harga
  html +=
    '<span class="lencana lencana--' +
    lencana.kelas +
    '">' +
    lencana.teks +
    "</span>"; // lencana sisa hari / lunas
  html +=
    '<select class="endo-status" aria-label="Status pembayaran" onchange="gantiBayar(' +
    endo.id +
    ', this.value)">'; // dropdown status
  html +=
    '<option value="belum"' +
    (endo.bayar === "belum" ? " selected" : "") +
    ">Belum bayar</option>"; // pilihan 1
  html +=
    '<option value="dp"' +
    (endo.bayar === "dp" ? " selected" : "") +
    ">DP</option>"; // pilihan 2
  html +=
    '<option value="lunas"' +
    (endo.bayar === "lunas" ? " selected" : "") +
    ">Lunas</option>"; // pilihan 3
  html += "</select>"; // tutup dropdown
  html += '<div class="endo-actions">'; // tombol aksi
  html +=
    '<button type="button" class="tombol tombol--kecil" onclick="bukaFormEndorsement(' +
    endo.id +
    ')">Ubah</button>'; // tombol Ubah
  html +=
    '<button type="button" class="tombol tombol--kecil tombol--bahaya" onclick="hapusEndo(' +
    endo.id +
    ')">Hapus</button>'; // tombol Hapus
  html += "</div>"; // tutup tombol aksi
  html += "</div>"; // tutup kolom kanan
  html += "</div>"; // tutup baris
  return html; // kembalikan teks HTML
}

// Menggambar ulang seluruh daftar.
function renderEndorsement() {
  const wadah = document.getElementById("endo"); // wadah baris
  if (!wadah) return; // jika belum ada, berhenti
  const terurut = urutkanDeadline(S.endo); // urutkan dari deadline terdekat
  if (terurut.length === 0) {
    // belum ada data
    wadah.innerHTML =
      '<p class="endo-kosong">Belum ada endorsement. Klik “+ Endorsement baru” untuk menambah.</p>'; // pesan kosong
    return; // selesai
  }
  let html = ""; // penampung HTML semua baris
  for (let i = 0; i < terurut.length; i++) {
    // buat baris satu per satu
    html += buatBarisEndo(terurut[i]); // tambahkan baris
  }
  wadah.innerHTML = html; // tampilkan semuanya sekaligus
}

// Mengganti status pembayaran dari dropdown di baris.
function gantiBayar(id, nilaiBaru) {
  const endo = cariItem(S.endo, id); // cari endorsement-nya
  if (!endo) return; // tidak ketemu -> berhenti
  endo.bayar = nilaiBaru; // ganti statusnya
  simpanDanPerbarui(); // simpan & perbarui layar
}

// Menghapus endorsement setelah pengguna yakin.
function hapusEndo(id) {
  const endo = cariItem(S.endo, id); // cari endorsement-nya
  if (!endo) return; // tidak ketemu -> berhenti
  if (!confirm('Hapus endorsement "' + endo.brand + '"?')) return; // tanya dulu; Batal -> berhenti
  hapusItem(S.endo, id); // buang dari data
  simpanDanPerbarui(); // simpan & perbarui layar
}
