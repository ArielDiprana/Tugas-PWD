# Catatan Perubahan (penggabungan semua bagian)

Cara membuka: pakai **Live Server** (VS Code) atau server lokal lain. Jangan klik dua kali `index.html`,
karena potongan HTML dimuat dengan `fetch()`.

## File BARU

- `app.js` — memuat semua potongan HTML ke `index.html`, lalu menyalakan semua fitur.
- `perbulan.js` — grafik per bulan (sebelumnya dipanggil di perbulan.html tapi filenya tidak ada).
- `alur_produksi.js` — angka di kotak Alur produksi.

## File DIHAPUS

- `kode-judul.js` — isinya data contoh (mock). Diganti data asli dari penyimpanan.

## File JS yang ditulis ulang (sekarang membaca data asli, mulai dari KOSONG)

`penyimpanan_data-dan_Tanggal.js` (data + fungsi tanggal/uang), `4bagian.js`, `header.js`, `footer.js`,
`navbar.js`, `platform.js`, `papan_produksi.js`, `tambah-konten-baru.js`, `TambahEndorsment.js`,
`EndorsementList.js`, `scriptt-judul.js`, `brand.js`, `reset-data.js`.
Gaya kode: `let/const`, `function` biasa, `for` biasa, komentar di setiap baris.

## File HTML yang diubah (doctype, head, meta tetap ada)

- `index.html` — JS tidak lagi di dalam file; ada 3 halaman (Beranda, Kelola Konten, Rekap dan Data).
- `papan_produksi.html` — kartu contoh dihapus (dibuat oleh JS).
- `EndorsementList.html` — baris contoh dihapus; class `.card` diganti `.endo-kartu`.
- `TambahEndorsment.html` — daftar contoh dihapus; id input diganti (`form-brand`, `form-nominal`, `form-deadline`) agar tidak kembar.
- `tambah-konten-baru.html` — memperbaiki tag rusak `<F!-- ... -->`; id input diganti; platform "Instagram" jadi "Reels"; value tahap jadi huruf kecil; tampilan modal disamakan dengan modal endorsement; ditambah judul "Papan produksi".
- `judul-kartu-ringkasan.html` — kartu memakai gaya kartu Beranda (`.card`).
- `brand.html` — class diganti agar tidak bentrok dengan grafik per bulan (`brand-card`, `brand-title`, `brand-list`).
- `reset-data.html` — angka badge contoh dihapus; tombol dibuat berfungsi.
- `alur_produksi.html` — ditambah `data-jumlah` di tiap angka.
- `footer.html` — tahun jadi otomatis (`id="tahun"`); `/>` nyasar di head dibereskan.

## File CSS yang diubah

- `global.css` — palet warna tunggal, `--container-max: 1200px` (mencegah melebar saat zoom out), tombol & lencana bersama.
- Ditulis ulang karena class/`body`/`:root` saling bentrok: `papan_produksi.css`, `Endorsement.css`, `TambahEndorsment.css`,
  `tambah-konten-baru.css`, `judul-kartu-ringkasan.css`, `perbulan.css`, `brand.css`, `reset-data.css`.
- `4bagian.css` — aturan `* {}`, `body {}` dan `.container {}` dihapus (diurus global.css); `.stats` diberi lebar maksimum.
- `footer.css` — aturan font "Times New Roman" di baris paling atas dihapus.
- `header.css`, `navbar.css`, `alur_produksi.css`, `platform.css`, `footer.css`, `4bagian.css` — warna hex diganti `var(--c-...)`.

## Aturan yang dipakai

- Mendesak = belum tayang & deadline <= 3 hari (termasuk terlambat). Konstanta `BATAS_MENDESAK` di `penyimpanan_data-dan_Tanggal.js`.
- Belum masuk / Menunggu = status Belum bayar + DP. Lunas = status Lunas.
- Grafik per bulan dihitung dari bulan deadline endorsement.
