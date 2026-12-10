/* ===== GRAFIK PER BULAN =====
   Satu kolom = satu bulan (dihitung dari bulan DEADLINE endorsement).
   Batang bertumpuk: hijau = lunas, oranye = menunggu (belum bayar + DP).
   Rentang bulan: 6 bulan terakhir sampai bulan ini, dan otomatis melebar jika ada data di luar rentang itu.
*/

const TINGGI_BATANG_MAKS = 180; // tinggi batang tertinggi (piksel)

// Menggambar grafik per bulan.
function renderPerBulan() {
  const wadah = document.getElementById("bars"); // wadah batang
  if (!wadah) return; // jika belum ada, berhenti
  if (S.endo.length === 0) {
    // belum ada satu pun data endorsement
    wadah.innerHTML = '<p class="chart-kosong">Belum ada data endorsement.</p>'; // tampilkan pesan singkat saja
    return; // berhenti di sini, grafik tidak digambar
  }

  const sekarang = new Date(); // waktu sekarang
  const bulanIni = sekarang.getFullYear() * 12 + sekarang.getMonth(); // bulan ini sebagai satu angka (tahun*12 + bulan)
  let awal = bulanIni - 5; // mulai 5 bulan sebelum bulan ini
  let akhir = bulanIni; // berakhir di bulan ini

  for (let i = 0; i < S.endo.length; i++) {
    // lebarkan rentang jika ada data di luar rentang
    const bagian = S.endo[i].deadline.split("-"); // pecah tanggal
    const nomor = Number(bagian[0]) * 12 + Number(bagian[1]) - 1; // bulan data ini sebagai satu angka
    if (nomor < awal) awal = nomor; // data lebih lama -> mulai lebih awal
    if (nomor > akhir) akhir = nomor; // data lebih baru -> berakhir lebih akhir
  }

  const lunas = []; // total lunas tiap bulan
  const menunggu = []; // total menunggu tiap bulan
  for (let n = awal; n <= akhir; n++) {
    // siapkan semua bulan dengan nilai 0
    lunas.push(0); // lunas awal 0
    menunggu.push(0); // menunggu awal 0
  }
  for (let j = 0; j < S.endo.length; j++) {
    // masukkan data endorsement ke bulannya
    const bag = S.endo[j].deadline.split("-"); // pecah tanggal
    const posisi = Number(bag[0]) * 12 + Number(bag[1]) - 1 - awal; // urutan bulan di dalam rentang
    if (S.endo[j].bayar === "lunas")
      lunas[posisi] = lunas[posisi] + S.endo[j].nilai; // tambah ke lunas
    else menunggu[posisi] = menunggu[posisi] + S.endo[j].nilai; // tambah ke menunggu
  }

  let terbesar = 1; // total bulanan terbesar (dipakai sebagai 100% tinggi)
  for (let k = 0; k < lunas.length; k++) {
    // cari yang terbesar
    if (lunas[k] + menunggu[k] > terbesar) terbesar = lunas[k] + menunggu[k]; // simpan jika lebih besar
  }

  const lintasTahun =
    Math.floor(awal / 12) !== sekarang.getFullYear() ||
    Math.floor(akhir / 12) !== sekarang.getFullYear(); // true jika rentang melewati tahun ini
  let html = ""; // penampung HTML semua kolom
  for (let m = 0; m < lunas.length; m++) {
    // buat kolom satu per satu
    const total = lunas[m] + menunggu[m]; // total bulan ini
    const nomorBulan = awal + m; // bulan ini sebagai satu angka
    let namaBulan = NAMA_BULAN[nomorBulan % 12]; // nama bulan
    if (lintasTahun)
      namaBulan += " " + String(Math.floor(nomorBulan / 12)).slice(2); // tambah 2 angka tahun, mis. "Des 26"
    const tinggi =
      total > 0
        ? Math.max(4, Math.round((total / terbesar) * TINGGI_BATANG_MAKS))
        : 0; // tinggi batang (piksel)
    const persenMenunggu = total > 0 ? (menunggu[m] / total) * 100 : 0; // bagian menunggu dalam batang
    const persenLunas = total > 0 ? (lunas[m] / total) * 100 : 0; // bagian lunas dalam batang
    const angka = (total / 1000000).toLocaleString("id-ID", {
      maximumFractionDigits: 2,
    }); // total dalam juta, mis. "3,5"

    html += '<div class="bar-col">'; // buka kolom bulan
    html += '<div class="bar-track">'; // area batang
    if (total > 0) {
      // ada data
      html += '<div class="bar" style="height:' + tinggi + 'px">'; // batang setinggi total
      html +=
        '<div class="bar__menunggu" style="height:' +
        persenMenunggu +
        '%"></div>'; // segmen menunggu (oranye)
      html +=
        '<div class="bar__lunas" style="height:' + persenLunas + '%"></div>'; // segmen lunas (hijau)
      html += '<span class="bar-value">' + angka + "</span>"; // angka di atas batang
      html += "</div>"; // tutup batang
    } else {
      // tidak ada data bulan ini
      html += '<span class="bar-value bar-value--nol">0</span>'; // tampilkan angka 0
    }
    html += "</div>"; // tutup area batang
    html += '<span class="bar-label">' + namaBulan + "</span>"; // nama bulan
    html += "</div>"; // tutup kolom
  }
  wadah.innerHTML = html; // tampilkan semua kolom sekaligus
}
