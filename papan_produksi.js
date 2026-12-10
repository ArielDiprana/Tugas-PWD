/* ===== PAPAN PRODUKSI (kanban) =====
   Menggambar 4 kolom + kartu konten dari data (S.konten),
   dan mengurus tombol Maju / Mundur / Ubah / Hapus pada kartu.
   Tombol dibuat dengan onclick="namaFungsi(id)" supaya mudah dipahami.
*/

// Membuat teks HTML untuk satu kartu konten.
// nomorKolom = posisi tahap (0 = Ide), supaya tahu tombol Mundur/Maju perlu ditampilkan atau tidak.
function buatKartu(konten, nomorKolom) {
  let lencana; // penampung tulisan + warna lencana sisa hari
  if (konten.tahap === "tayang") {
    // konten sudah tayang
    lencana = { teks: "Tayang", kelas: "selesai" }; // hijau
  } else {
    // belum tayang
    lencana = infoSisa(selisihHari(konten.deadline)); // hitung dari deadline
  }
  const namaPlatform = konten.platform === "tiktok" ? "TikTok" : "Reels"; // tulisan platform

  let html = '<article class="kartu">'; // buka kartu
  html += '<div class="judul">' + amankanTeks(konten.judul) + "</div>"; // judul konten
  html += '<div class="baris">'; // baris lencana
  html +=
    '<span class="lencana lencana--' +
    konten.platform +
    '">' +
    namaPlatform +
    "</span>"; // lencana platform
  html +=
    '<span class="lencana lencana--' +
    lencana.kelas +
    '">' +
    lencana.teks +
    "</span>"; // lencana sisa hari
  html += "</div>"; // tutup baris lencana
  html += '<div class="aksi">'; // buka deretan tombol
  if (nomorKolom > 0) {
    // bukan kolom pertama -> boleh mundur
    html +=
      '<button type="button" class="tombol tombol--kecil" onclick="mundurKonten(' +
      konten.id +
      ')">← Mundur</button>';
  }
  if (nomorKolom < TAHAP.length - 1) {
    // bukan kolom terakhir -> boleh maju
    html +=
      '<button type="button" class="tombol tombol--kecil" onclick="majuKonten(' +
      konten.id +
      ')">Maju →</button>';
  }
  html += '<span class="aksi-sisi">'; // tombol Ubah & Hapus di kanan
  html +=
    '<button type="button" class="tombol tombol--kecil" onclick="bukaFormKonten(' +
    konten.id +
    ')">Ubah</button>'; // buka form ubah
  html +=
    '<button type="button" class="tombol tombol--kecil tombol--bahaya" onclick="hapusKonten(' +
    konten.id +
    ')">Hapus</button>'; // hapus
  html += "</span>"; // tutup tombol kanan
  html += "</div>"; // tutup deretan tombol
  html += "</article>"; // tutup kartu
  return html; // kembalikan teks HTML
}

// Menggambar ulang seluruh papan.
function renderPapan() {
  const papan = document.getElementById("papan"); // wadah papan
  if (!papan) return; // jika belum ada, berhenti
  let html = ""; // penampung HTML seluruh papan

  for (let i = 0; i < TAHAP.length; i++) {
    // satu putaran = satu kolom
    const semuaDiTahap = []; // semua konten di tahap ini
    const yangTampil = []; // konten di tahap ini yang lolos filter
    for (let j = 0; j < S.konten.length; j++) {
      // periksa semua konten
      if (S.konten[j].tahap === TAHAP[i].kode) {
        // tahapnya sama dengan kolom ini
        semuaDiTahap.push(S.konten[j]); // masukkan ke daftar semua
        if (cocokFilter(S.konten[j])) yangTampil.push(S.konten[j]); // masukkan ke daftar tampil jika lolos filter
      }
    }
    const terurut = urutkanDeadline(yangTampil); // urutkan dari deadline terdekat

    html += '<section class="kolom" data-tahap="' + TAHAP[i].kode + '">'; // buka kolom
    html +=
      '<h3 class="kolom-judul">' +
      TAHAP[i].nama +
      " <span>" +
      terurut.length +
      "</span></h3>"; // judul kolom + jumlah
    html += '<div class="kolom-isi">'; // buka isi kolom
    if (terurut.length === 0) {
      // tidak ada kartu untuk ditampilkan
      if (semuaDiTahap.length === 0)
        html += '<p class="kosong">Belum ada konten.</p>'; // memang kosong
      else
        html +=
          '<p class="kosong">Tidak ada konten yang cocok dengan filter.</p>'; // ada tapi tersaring
    }
    for (let k = 0; k < terurut.length; k++) {
      // buat kartu satu per satu
      html += buatKartu(terurut[k], i); // tambahkan kartu
    }
    html += "</div></section>"; // tutup isi kolom dan kolom
  }
  papan.innerHTML = html; // tampilkan semuanya sekaligus
}

// Memindahkan konten satu tahap ke kanan.
function majuKonten(id) {
  const konten = cariItem(S.konten, id); // cari kontennya
  if (!konten) return; // tidak ketemu -> berhenti
  for (let i = 0; i < TAHAP.length - 1; i++) {
    // periksa tahap kecuali yang terakhir
    if (TAHAP[i].kode === konten.tahap) {
      // tahap sekarang ketemu
      konten.tahap = TAHAP[i + 1].kode; // pindah ke tahap berikutnya
      break; // selesai, keluar dari putaran
    }
  }
  simpanDanPerbarui(); // simpan & perbarui layar
}

// Memindahkan konten satu tahap ke kiri.
function mundurKonten(id) {
  const konten = cariItem(S.konten, id); // cari kontennya
  if (!konten) return; // tidak ketemu -> berhenti
  for (let i = 1; i < TAHAP.length; i++) {
    // periksa tahap kecuali yang pertama
    if (TAHAP[i].kode === konten.tahap) {
      // tahap sekarang ketemu
      konten.tahap = TAHAP[i - 1].kode; // pindah ke tahap sebelumnya
      break; // selesai
    }
  }
  simpanDanPerbarui(); // simpan & perbarui layar
}

// Menghapus konten setelah pengguna yakin.
function hapusKonten(id) {
  const konten = cariItem(S.konten, id); // cari kontennya
  if (!konten) return; // tidak ketemu -> berhenti
  if (!confirm('Hapus konten "' + konten.judul + '"?')) return; // tanya dulu; Batal -> berhenti
  hapusItem(S.konten, id); // buang dari data
  simpanDanPerbarui(); // simpan & perbarui layar
}
