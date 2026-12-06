// ===== Mock data =====
const brandData = [
  { name: "Brand B", value: 3500000, color: "#1b2650" },
  { name: "Brand A", value: 2000000, color: "#2e3a74" },
  { name: "Brand C", value: 1200000, color: "#9a9a9a" },
];

// ===== Helpers =====
const formatRupiah = (n) => "Rp " + new Intl.NumberFormat("id-ID").format(n);

// ===== Render =====
function renderBrandChart(data, containerId = "brand-chart") {
  const container = document.getElementById(containerId);
  if (!container) return;

  // Urutkan dari terbesar & jadikan nilai terbesar sebagai 100%
  const sorted = [...data].sort((a, b) => b.value - a.value);
  const max = Math.max(...sorted.map((d) => d.value));

  container.innerHTML = sorted
    .map(
      (d) => `
      <li class="bar-row">
        <div class="bar-row-head">
          <span class="bar-label">${d.name}</span>
          <span class="bar-value">${formatRupiah(d.value)}</span>
        </div>
        <div class="bar-track" role="img"
             aria-label="${d.name}: ${formatRupiah(d.value)}">
          <div class="bar-fill"
               style="--bar-color:${d.color}"
               data-width="${(d.value / max) * 100}"></div>
        </div>
      </li>`,
    )
    .join("");

  // Animasi isi bar
  requestAnimationFrame(() => {
    container.querySelectorAll(".bar-fill").forEach((el) => {
      el.style.width = el.dataset.width + "%";
    });
  });
}

renderBrandChart(brandData);
