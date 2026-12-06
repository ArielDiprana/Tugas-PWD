// ===== PENGATURAN =====
const KEY_ENDORSE = "planner.endorsement"; // kunci localStorage untuk data endorsement
const KEY_KONTEN = "planner.konten"; // kunci localStorage untuk data konten
const BATAS_MENDESAK = 3; // konten dianggap mendesak jika deadline <= 3 hari lagi

function hariDariSekarang(n) { // membuat tanggal "YYYY-MM-DD" n hari dari hari ini
  const d = new Date(); // tanggal hari ini
  d.setDate(d.getDate() + n); // geser n hari
  return d.toISOString().slice(0, 10); // ambil bagian tanggalnya saja
}

// Data contoh (ganti jadi [] untuk mulai dari kosong).
// status endorsement: "lunas" | "belum" | "dp"
const ENDORSE_AWAL = [
  { id: 1, brand: "Brand A", nominal: 1500000, status: "lunas" }, // sudah dibayar penuh
  { id: 2, brand: "Brand B", nominal: 800000, status: "belum" }, // belum dibayar
  { id: 3, brand: "Brand C", nominal: 1200000, status: "dp" }, // baru DP
];
// tahap konten: "ide" | "take" | "editing" | "tayang"
const KONTEN_AWAL = [
  { id: 1, judul: "Review skincare", tahap: "editing", deadline: hariDariSekarang(2) }, // mendesak
  { id: 2, judul: "Unboxing", tahap: "take", deadline: hariDariSekarang(10) }, // masih lama
  { id: 3, judul: "Day in my life", tahap: "tayang", deadline: hariDariSekarang(-1) }, // sudah tayang
];

// ===== PENYIMPANAN =====
function muat(key, awal) { // ambil data dari localStorage, atau pakai data awal
  const teks = localStorage.getItem(key); // baca teks JSON
  return teks ? JSON.parse(teks) : awal.map((x) => ({ ...x })); // ubah ke array / salin data awal
}
function simpan(key, data) { localStorage.setItem(key, JSON.stringify(data)); } // simpan array sebagai JSON

let endorsement = muat(KEY_ENDORSE, ENDORSE_AWAL); // data endorsement aktif
let konten = muat(KEY_KONTEN, KONTEN_AWAL); // data konten aktif

// ===== PERHITUNGAN =====
function totalNominal(daftarStatus) { // menjumlah nominal endorsement berdasarkan status
  return endorsement
    .filter((e) => daftarStatus.includes(e.status)) // ambil yang statusnya termasuk daftar
    .reduce((jumlah, e) => jumlah + Number(e.nominal), 0); // jumlahkan nominalnya
}
function sisaHari(tanggal) { // selisih hari antara hari ini dan deadline
  const hariIni = new Date(); hariIni.setHours(0, 0, 0, 0); // hari ini jam 00:00
  return Math.ceil((new Date(tanggal) - hariIni) / 86400000); // selisih ms dibagi ms per hari
}
function hitungMendesak() { // jumlah konten belum tayang yang deadline-nya dekat/lewat
  return konten.filter((k) => k.tahap !== "tayang" && sisaHari(k.deadline) <= BATAS_MENDESAK).length; // saring lalu hitung
}
function hitungTayang() { return konten.filter((k) => k.tahap === "tayang").length; } // jumlah konten tayang

// ===== TAMPILAN =====
function rupiah(angka) { return angka.toLocaleString("id-ID"); } // format 1500000 -> "1.500.000"
function isi(id, nilai) { // menulis nilai ke elemen
  const el = document.getElementById(id); // cari elemen berdasarkan id
  if (el) el.textContent = nilai; // isi teksnya jika elemen ada
}
function render() { // memperbarui keempat kartu
  isi("val-lunas", rupiah(totalNominal(["lunas"]))); // kartu 1: total yang sudah lunas
  isi("val-belum", rupiah(totalNominal(["belum", "dp"]))); // kartu 2: belum lunas + DP dianggap belum masuk
  isi("val-mendesak", hitungMendesak()); // kartu 3: konten mendesak
  isi("val-tayang", hitungTayang()); // kartu 4: konten tayang
}

// ===== AKSI (bisa dipanggil dari form/tombol atau Console) =====
function tambahEndorsement(brand, nominal, status) { // tambah data endorsement
  const id = endorsement.length ? Math.max(...endorsement.map((e) => e.id)) + 1 : 1; // id baru
  endorsement.push({ id, brand, nominal: Number(nominal), status }); // masukkan ke array
  simpan(KEY_ENDORSE, endorsement); render(); // simpan lalu perbarui layar
}
function ubahStatusBayar(id, status) { // ubah status pembayaran
  const e = endorsement.find((x) => x.id === id); // cari endorsement
  if (!e) return; // batalkan jika tidak ketemu
  e.status = status; // ganti statusnya
  simpan(KEY_ENDORSE, endorsement); render(); // simpan lalu perbarui layar
}
function tambahKonten(judul, deadline) { // tambah konten baru di tahap Ide
  const id = konten.length ? Math.max(...konten.map((k) => k.id)) + 1 : 1; // id baru
  konten.push({ id, judul, tahap: "ide", deadline }); // masukkan ke array
  simpan(KEY_KONTEN, konten); render(); // simpan lalu perbarui layar
}
function pindahTahap(id, tahap) { // pindahkan konten ke tahap lain
  const k = konten.find((x) => x.id === id); // cari konten
  if (!k) return; // batalkan jika tidak ketemu
  k.tahap = tahap; // ganti tahapnya
  simpan(KEY_KONTEN, konten); render(); // simpan lalu perbarui layar
}
function resetData() { // kembalikan semua data ke contoh awal
  localStorage.removeItem(KEY_ENDORSE); localStorage.removeItem(KEY_KONTEN); // hapus data tersimpan
  endorsement = muat(KEY_ENDORSE, ENDORSE_AWAL); konten = muat(KEY_KONTEN, KONTEN_AWAL); // muat ulang data awal
  render(); // perbarui layar
}

document.addEventListener("DOMContentLoaded", render); // tampilkan angka setelah HTML siap