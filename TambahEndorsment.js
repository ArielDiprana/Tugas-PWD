// JS eksternal minimal: hanya untuk membuka & menutup modal.
// Tampilan sepenuhnya diatur oleh HTML dan CSS.

// Ambil semua tombol yang punya atribut data-buka-modal
document.querySelectorAll('[data-buka-modal]').forEach((tombol) => {
  // Saat tombol diklik...
  tombol.addEventListener('click', () => {
    // ...cari modal berdasarkan id yang tertulis di atribut data-buka-modal
    const modal = document.getElementById(tombol.dataset.bukaModal);
    // showModal() menampilkan <dialog> lengkap dengan backdrop gelap
    modal.showModal();
  });
});

// Ambil semua tombol yang punya atribut data-tutup-modal (silang & Batal)
document.querySelectorAll('[data-tutup-modal]').forEach((tombol) => {
  tombol.addEventListener('click', () => {
    // closest('dialog') mencari modal induk terdekat dari tombol ini, lalu menutupnya
    tombol.closest('dialog').close();
  });
});

// Klik area gelap di luar kotak modal juga menutup modal
document.querySelectorAll('dialog.modal').forEach((modal) => {
  modal.addEventListener('click', (e) => {
    // Jika yang diklik adalah elemen <dialog> itu sendiri (bukan isinya), berarti klik di backdrop
    if (e.target === modal) modal.close();
  });
});