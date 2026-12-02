/* ========== PENGATURAN ========== */
const EMAIL_ULASAN = "brigneatery@gmail.com";

/* Menu */
const MENU = {
  bestseller: [
    { name: "Kopi Bright", desc: "Smooth, creamy, perfect. Disajikan dingin.", price: "Rp 15.000", img: "assets/bestseller.jpeg" },
    { name: "Ayam Radja", desc: "Nasi hangat dengan ayam dan sambal.", price: "Rp 16.000", img: "assets/AyamRadja.png" },
    { name: "Mie Nyemek", desc: "Mie dengan rasa gurih dan lezat.", price: "Rp 14.000", img: "assets/MieNyemek.png" }
  ],
  minuman: [
    { name: "Kopi Bright", desc: "Smooth, creamy, perfect. Disajikan dingin.", price: "Rp 15.000", img: "assets/bestseller.jpeg" },
    { name: "Mocacino", desc: "Kopi susu klasik.", price: "Rp 20.000", img: "assets/Mocacino.png" },
    { name: "Strawberry Milky", desc: "Strawberry milk dengan rasa yang lezat.", price: "Rp 21.000", img: "assets/StrawberryMilky.jpeg" },
    { name: "lycheTea", desc: "Teh dengan sirup leci.", price: "Rp 18.000", img: "assets/LycheTea.jpeg" },
    { name: "Butterflypea", desc: "Minuman dengan sirup bunga telang.", price: "Rp 18.000", img: "assets/butterfly pea.jpeg" }
  ],
  snack: [
    { name: "Churros", desc: "Snack klasik dengan rasa manis.", price: "Rp 18.000", img: "assets/Churros.png" },
    { name: "Kentang Goreng", desc: "Kentang goreng renyah.", price: "Rp 18.000", img: "assets/Kentang.png" },
    { name: "Mix Platter", desc: "Platter campuran dengan berbagai pilihan.", price: "Rp 22.000", img: "assets/MixPlatter.png" }
  ],
  makanan: [
    { name: "Ayam Radja", desc: "Nasi hangat dengan ayam dan sambal.", price: "Rp 16.000", img: "assets/AyamRadja.png" },
    { name: "Katsu", desc: "Nasi dengan katsu.", price: "Rp 18.000", img: "assets/Katsu.png" },
    { name: "Mie Nyemek", desc: "Mie dengan rasa gurih dan lezat.", price: "Rp 14.000", img: "assets/MieNyemek.png" },
    { name: "Nasi Goreng ", desc: "Nasi goreng ayam dengan rasa lezat.", price: "Rp 23.000", img: "assets/Nasi_goreng.png" }
  ]
};
/* ================================================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Navbar: berubah putih saat digulir + menu mobile
const nav = $("#nav"), burger = $("#burger"), links = $("#links");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40 || links.classList.contains("open"));
window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
burger.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
  onScroll();
});
$$("a", links).forEach(a => a.addEventListener("click", () => {
  links.classList.remove("open"); burger.setAttribute("aria-expanded", false); onScroll();
}));

// Tandai link aktif sesuai bagian yang sedang dilihat
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) $$("a", links).forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
$$("main section").forEach(s => spy.observe(s));

// Menu
const cards = $("#cards");
function renderMenu(cat) {
  cards.innerHTML = MENU[cat].map(i => `
    <article class="card pop">
      <div class="thumb">${i.img ? `<img src="${esc(i.img)}" alt="${esc(i.name)}" loading="lazy" onerror="this.remove()">` : "Foto menu"}</div>
      <div class="card-body">
        ${cat === "bestseller" ? '<span class="badge">Best Seller</span>' : ""}
        <h3>${esc(i.name)}</h3>
        <p class="desc">${esc(i.desc)}</p>
        <span class="price">${esc(i.price)}</span>
      </div>
    </article>`).join("");
}
$$("#tabs button").forEach(b => b.addEventListener("click", () => {
  $$("#tabs button").forEach(x => x.classList.toggle("on", x === b));
  renderMenu(b.dataset.cat);
}));
renderMenu("bestseller");

// Form ulasan -> membuka aplikasi email dengan isi ulasan
$("#reviewForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, msg = $("#formMsg");
  const nama = f.nama.value.trim(), ulasan = f.ulasan.value.trim();
  if (!nama || !ulasan) { msg.textContent = "Isi nama dan ulasan terlebih dahulu."; msg.className = "form-msg err"; return; }
  const subject = encodeURIComponent(`Ulasan Bright dari ${nama}`);
  const body = encodeURIComponent(`Nama: ${nama}\nPenilaian: ${f.bintang.value}\n\n${ulasan}`);
  window.location.href = `mailto:${EMAIL_ULASAN}?subject=${subject}&body=${body}`;
  msg.textContent = "Aplikasi email dibuka. Tekan kirim di sana untuk menyelesaikan."; msg.className = "form-msg";
});


