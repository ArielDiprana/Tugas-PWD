// Ambil tombol "Konten baru" dari HTML berdasarkan id-nya
const tombolKonten = document.getElementById("btn-konten");

// Ambil tombol "Endorsement baru" dari HTML berdasarkan id-nya
const tombolEndorsement = document.getElementById("btn-endorsement");

// Saat tombol "Konten baru" diklik, jalankan fungsi di dalam kurung
tombolKonten.addEventListener("click", function () {
  alert("Form konten baru akan dibuka."); // Tampilkan pesan pop-up
});

// Saat tombol "Endorsement baru" diklik, jalankan fungsi di dalam kurung
tombolEndorsement.addEventListener("click", function () {
  alert("Form endorsement baru akan dibuka."); // Tampilkan pesan pop-up
});