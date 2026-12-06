/* ===== Fungsi bantu: jumlahkan nominal berdasarkan status ===== */
function totalByStatus(list, status) {
  return list
    .filter(item => item.status === status)
    .reduce((sum, item) => sum + item.nominal, 0);
}

/* ===== Fungsi bantu: ubah angka jadi format "Rp 8,5 jt" ===== */
function formatJuta(angka) {
  const juta = angka / 1000000;
  // toLocaleString("id-ID") menghasilkan koma desimal, contoh 8,5
  return "Rp " + juta.toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " jt";
}

/* ===== Tampilkan ke kartu ringkasan ===== */
function renderSummary() {
  const lunas   = totalByStatus(endorsements, "lunas");
  const pending = totalByStatus(endorsements, "menunggu");

  document.getElementById("lunas").textContent   = formatJuta(lunas);
  document.getElementById("pending").textContent = formatJuta(pending);
}

renderSummary();