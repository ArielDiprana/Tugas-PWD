// ambil elemen yang dibutuhin
const tahun = document.getElementById("tahun");
const linkFooter = document.querySelectorAll(".footer-link");

// isi tahun otomatis, jadi nggak perlu ganti manual tiap tahun
tahun.textContent = new Date().getFullYear();

// tandai link footer sesuai halaman yang lagi dibuka
linkFooter.forEach(function (link) {
  const halamanIni = window.location.pathname;
  const tujuanLink = new URL(link.href).pathname;

  if (halamanIni === tujuanLink) {
    link.classList.add("aktif");
  }
});
