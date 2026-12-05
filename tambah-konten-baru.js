// Ambil elemen-elemen dari HTML berdasarkan id
const tombolTambah = document.getElementById("addK"); // Tombol "+ Konten baru"
const modal = document.getElementById("modalKonten"); // Elemen <dialog>
const tombolBatal = document.getElementById("btnBatal"); // Tombol "Batal"
const form = document.getElementById("formKonten"); // Form di dalam modal

// Klik "+ Konten baru" -> buka modal
tombolTambah.addEventListener("click", () => {
  modal.showModal(); // Tampilkan modal (dengan latar gelap)
});

// Klik "Batal" -> tutup modal dan kosongkan form
tombolBatal.addEventListener("click", () => {
  form.reset(); // Kembalikan isian ke kosong
  modal.close(); // Tutup modal
});

// Saat form disimpan (submit)
form.addEventListener("submit", () => {
  const data = Object.fromEntries(new FormData(form)); // Ubah isian form jadi objek {judul, platform, tahap, deadline}
  console.log("Konten baru:", data); // Sementara tampil di console; nanti bisa disimpan/ditampilkan
  form.reset(); // Kosongkan form setelah simpan
});
