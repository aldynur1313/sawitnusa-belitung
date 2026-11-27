// Data Harga Resmi Sawit Belitung (DPKP Prov. Kep. Bangka Belitung)
const HARGA_BELITUNG = {
  periode: "16–30 November 2026",
  tbsPuncak: 3558,      // Umur 10-20 tahun (Rp/kg)
  tbsTm1: 2906,         // Umur 3 tahun (Rp/kg)
  cpo: 14650.87,        // Rp/kg
  kernel: 12494,        // Rp/kg
  indeksK: 92.99,       // %
  patokanPsr: 50000     // Patokan Bibit Siap Tanam PSR Belitung (Rp/pokok)
};

// Katalog 8 Varietas Bersertifikat Standar Harga Belitung
const VARIETIES = [
  {
    id: "ppks-yangambi",
    name: "DxP PPKS Yangambi",
    producer: "PPKS Medan",
    stage: "Siap Tanam",
    stageLabel: "Siap Tanam (12 Bulan)",
    unit: "pokok",
    price: 50000,
    lot: "PPKS-BLT-2026-8841",
    sp2bks: "503/SP2B-KS/BPSB-BABEL/XI/2026",
    landType: "Mineral & Podsolik",
    cpoPotency: 8.8,
    tbsPotency: 35,
    harvestAge: "28–30 Bulan",
    heightGrowth: "55–65 cm/thn",
    oilExtraction: "25.4%",
    spacing: "9 x 9 x 9 m (143 pokok/Ha)",
    minOrder: 50,
    fertilizerNote: "Cocok untuk tanah podsolik merah kuning di Badau & Membalong. Wajib aplikasi Dolomit 1,5 kg/lubang tanam dan Boron 50 gr saat tanam.",
    description: "Varietas paling diminati pekebun PSR (Peremajaan Sawit Rakyat) di Kabupaten Belitung karena ukuran tandan besar dan adaptasi kuat di tanah mineral berpasir."
  },
  {
    id: "ppks-simalungun",
    name: "DxP PPKS Simalungun",
    producer: "PPKS Medan",
    stage: "Siap Tanam",
    stageLabel: "Siap Tanam (12 Bulan)",
    unit: "pokok",
    price: 52000,
    lot: "PPKS-BLT-2026-8845",
    sp2bks: "508/SP2B-KS/BPSB-BABEL/XI/2026",
    landType: "Mineral & Podsolik",
    cpoPotency: 9.1,
    tbsPotency: 36,
    harvestAge: "26–28 Bulan",
    heightGrowth: "50–60 cm/thn",
    oilExtraction: "26.1%",
    spacing: "9 x 9 x 9 m (143 pokok/Ha)",
    minOrder: 50,
    fertilizerNote: "Responsif terhadap pemupukan NPK 13-6-27-4+0.65B. Sangat ideal untuk lahan bergelombang di Sijuk dan Kelapa Kampit.",
    description: "Unggul dalam kecepatan berbuah awal (precocious) dengan rendemen minyak tinggi sehingga cepat menghasilkan arus kas bagi pekebun Belitung."
  },
  {
    id: "socfindo-mtgano",
    name: "DxP Socfindo MT Gano",
    producer: "Socfindo",
    stage: "Siap Tanam",
    stageLabel: "Siap Tanam (12 Bulan)",
    unit: "pokok",
    price: 58000,
    lot: "SOC-BLT-2026-1092",
    sp2bks: "512/SP2B-KS/BPSB-BABEL/XI/2026",
    landType: "Mineral & Podsolik",
    cpoPotency: 9.4,
    tbsPotency: 37,
    harvestAge: "28 Bulan",
    heightGrowth: "48–55 cm/thn",
    oilExtraction: "26.8%",
    spacing: "9 x 9 x 9 m (143 pokok/Ha)",
    minOrder: 50,
    fertilizerNote: "Direkomendasikan untuk lahan replanting eks-kebun sawit atau karet tua di Belitung Timur yang rawan cendawan Ganoderma.",
    description: "Varietas premium moderat tahan Ganoderma (MT Gano) dengan pertumbuhan meninggi lambat sehingga umur ekonomis panen lebih panjang hingga 25 tahun."
  },
  {
    id: "topaz-1",
    name: "DxP Topaz 1",
    producer: "Asian Agri (Topaz)",
    stage: "Siap Tanam",
    stageLabel: "Siap Tanam (12 Bulan)",
    unit: "pokok",
    price: 54000,
    lot: "TPZ-BLT-2026-4410",
    sp2bks: "519/SP2B-KS/BPSB-BABEL/XI/2026",
    landType: "Mineral & Podsolik",
    cpoPotency: 9.2,
    tbsPotency: 36,
    harvestAge: "26–28 Bulan",
    heightGrowth: "52–58 cm/thn",
    oilExtraction: "26.3%",
    spacing: "9 x 9 x 9 m (143 pokok/Ha)",
    minOrder: 50,
    fertilizerNote: "Pertumbuhan vegetatif cepat di fase TBM; berikan Rock Phosphate 500 gr/lubang pada tanah masam Belitung.",
    description: "Silangan Deli Dura x Nigeria Pisifera dengan produktivitas TBS stabil sepanjang musim kemarau pendek di Pulau Belitung."
  },
  {
    id: "topaz-3-gambut",
    name: "DxP Topaz 3 Lahan Pasir & Gambut",
    producer: "Asian Agri (Topaz)",
    stage: "Siap Tanam",
    stageLabel: "Siap Tanam (12 Bulan)",
    unit: "pokok",
    price: 55000,
    lot: "TPZ-BLT-2026-4418",
    sp2bks: "524/SP2B-KS/BPSB-BABEL/XI/2026",
    landType: "Pasir Kuarsa & Gambut",
    cpoPotency: 8.9,
    tbsPotency: 34,
    harvestAge: "28 Bulan",
    heightGrowth: "45–52 cm/thn",
    oilExtraction: "25.8%",
    spacing: "8.8 x 8.8 x 8.8 m (150 pokok/Ha)",
    minOrder: 50,
    fertilizerNote: "Spesialis lahan berpasir kuarsa, rawa gambut pesisir Dendang/Gantung, dan lahan rehabilitasi pasca-tambang timah (tailing) dengan tambahan kompos tandan kosong.",
    description: "Dirancang khusus memiliki perakaran kokoh untuk mencegah tanaman doyong pada tanah berpasir lepas dan lahan marjinal Belitung."
  },
  {
    id: "lonsum-bahlias",
    name: "DxP Lonsum Bah Lias 1",
    producer: "PP London Sumatra",
    stage: "Pre-Nursery",
    stageLabel: "Pre-Nursery (3 Bulan)",
    unit: "pokok",
    price: 24000,
    lot: "LSM-BLT-2026-3319",
    sp2bks: "530/SP2B-KS/BPSB-BABEL/XI/2026",
    landType: "Mineral & Podsolik",
    cpoPotency: 8.7,
    tbsPotency: 34,
    harvestAge: "28–30 Bulan",
    heightGrowth: "50–56 cm/thn",
    oilExtraction: "25.5%",
    spacing: "9 x 9 x 9 m (143 pokok/Ha)",
    minOrder: 100,
    fertilizerNote: "Siap pindah ke polybag besar (Main Nursery 40x50 cm) selama 8–9 bulan di kebun pembibitan petani sebelum tanam lapangan.",
    description: "Solusi hemat biaya investasi bagi kelompok tani Belitung yang memiliki fasilitas pembibitan utama (Main Nursery) mandiri."
  },
  {
    id: "kecambah-dumpy",
    name: "Kecambah DxP PPKS Dumpy",
    producer: "PPKS Medan",
    stage: "Kecambah",
    stageLabel: "Kecambah Siap Semai",
    unit: "butir",
    price: 9500,
    lot: "PPKS-BLT-2026-9012",
    sp2bks: "537/SP2B-KS/BPSB-BABEL/XI/2026",
    landType: "Mineral & Podsolik",
    cpoPotency: 8.6,
    tbsPotency: 33,
    harvestAge: "30 Bulan",
    heightGrowth: "40–45 cm/thn (Batang Pendek)",
    oilExtraction: "25.1%",
    spacing: "9 x 9 x 9 m (143 pokok/Ha)",
    minOrder: 250,
    fertilizerNote: "Dikirim dalam kotak bersegel resmi via kargo udara Bandara H.A.S. Hanandjoeddin Tanjung Pandan. Wajib disemai maksimal 3 hari setelah diterima.",
    description: "Benih kecambah asli berstempel laser PPKS dengan karakter batang gemuk dan pendek (Dumpy) sehingga sangat mudah dipanen."
  },
  {
    id: "kecambah-lame",
    name: "Kecambah DxP Socfindo Lame",
    producer: "Socfindo",
    stage: "Kecambah",
    stageLabel: "Kecambah Siap Semai",
    unit: "butir",
    price: 10500,
    lot: "SOC-BLT-2026-1104",
    sp2bks: "541/SP2B-KS/BPSB-BABEL/XI/2026",
    landType: "Mineral & Podsolik",
    cpoPotency: 9.0,
    tbsPotency: 35,
    harvestAge: "28 Bulan",
    heightGrowth: "46–52 cm/thn",
    oilExtraction: "26.2%",
    spacing: "9 x 9 x 9 m (143 pokok/Ha)",
    minOrder: 250,
    fertilizerNote: "Gunakan media top soil gembur yang diayak halus pada baby polybag 15x20 cm dengan naungan paranet 60%.",
    description: "Kecambah unggul asal La Me dengan tingkat daya kecambah di atas 98% dan keseragaman pertumbuhan tinggi di pembibitan."
  }
];

// Tarif Pengiriman Armada Truk Rak Bibit & Kargo Udara Wilayah Belitung
const BELITUNG_SHIPPING = [
  { id: "tp-badau", label: "Kec. Tanjung Pandan & Badau (Kab. Belitung)", fee: 450000, eta: "1 Hari Kerja (Armada Truk Rak)" },
  { id: "sijuk-membalong", label: "Kec. Sijuk & Membalong (Kab. Belitung)", fee: 650000, eta: "1 Hari Kerja (Armada Truk Rak)" },
  { id: "selat-nasik", label: "Kec. Selat Nasik (Via Kapal Kayu Pelabuhan Tanjung Pandan)", fee: 1450000, eta: "2 Hari Kerja" },
  { id: "manggar-damar", label: "Kec. Manggar, Damar & Kelapa Kampit (Belitung Timur)", fee: 950000, eta: "1–2 Hari Kerja (Armada Truk Rak)" },
  { id: "gantung-dendang", label: "Kec. Gantung, Dendang & Simpang Pesak (Belitung Timur)", fee: 1150000, eta: "1–2 Hari Kerja (Armada Truk Rak)" },
  { id: "kargo-tjq", label: "Kargo Udara Bandara H.A.S. Hanandjoeddin (Khusus Kecambah)", fee: 750000, eta: "Same Day / 1 Hari" },
  { id: "pulau-bangka", label: "Pengiriman Lintas Pulau ke Sungailiat / Pangkalpinang (Bangka)", fee: 3800000, eta: "2–3 Hari Kerja (Kapal Roro)" }
];

const CART_KEY = "sawitnusa_belitung_cart";
const INVOICE_KEY = "sawitnusa_belitung_invoice";

function formatRupiah(amount) {
  return "Rp " + Math.round(amount).toLocaleString("id-ID");
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(varietyId, qty) {
  const item = VARIETIES.find(v => v.id === varietyId);
  if (!item) return;
  const cart = getCart();
  const existing = cart.find(c => c.id === varietyId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: varietyId, qty: qty });
  }
  saveCart(cart);
  showToast(`+${qty} ${item.unit} ${item.name} ditambahkan ke keranjang`);
}

function updateCartQty(varietyId, delta) {
  let cart = getCart();
  const idx = cart.findIndex(c => c.id === varietyId);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart(cart);
}

function removeFromCart(varietyId) {
  const cart = getCart().filter(c => c.id !== varietyId);
  saveCart(cart);
}

function getCartSummary() {
  const cart = getCart();
  let totalQty = 0;
  let subtotal = 0;
  const detailedItems = cart.map(entry => {
    const product = VARIETIES.find(v => v.id === entry.id);
    if (!product) return null;
    const lineTotal = product.price * entry.qty;
    totalQty += entry.qty;
    subtotal += lineTotal;
    return { ...product, qty: entry.qty, lineTotal };
  }).filter(Boolean);

  return { detailedItems, totalQty, subtotal };
}

function updateCartBadge() {
  const badge = document.getElementById("nav-cart-count");
  if (!badge) return;
  const { totalQty } = getCartSummary();
  badge.textContent = totalQty.toLocaleString("id-ID");
}

function showToast(message) {
  let toast = document.getElementById("global-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "global-toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

function initSharedLayout(activePage) {
  const navItems = [
    { id: "beranda", label: "Beranda", href: "index.html" },
    { id: "katalog", label: "Katalog Bibit", href: "katalog.html" },
    { id: "kalkulator", label: "Kalkulator Lahan", href: "kalkulator.html" },
    { id: "verifikasi", label: "Verifikasi Lot", href: "verifikasi.html" },
    { id: "panduan", label: "Panduan & Logistik", href: "panduan.html" },
    { id: "invoice", label: "Invoice", href: "invoice.html" }
  ];

  const headerHTML = `
    <div class="price-ticker">
      <div class="container ticker-inner">
        <div class="ticker-items">
          <span class="ticker-pill">Acuan DPKP Babel (${HARGA_BELITUNG.periode}):</span>
          <span class="ticker-pill">TBS Puncak (10–20 Thn): <strong>Rp ${HARGA_BELITUNG.tbsPuncak.toLocaleString("id-ID")}/kg</strong></span>
          <span class="ticker-pill">TBS TM1 (3 Thn): <strong>Rp ${HARGA_BELITUNG.tbsTm1.toLocaleString("id-ID")}/kg</strong></span>
          <span class="ticker-pill">CPO Belitung: <strong>Rp 14.650,87/kg</strong></span>
          <span class="ticker-pill">Patokan PSR Belitung: <strong>Rp 50.000/pokok</strong></span>
        </div>
        <span class="mono" style="color:#A7F3D0;">Hub Tanjung Pandan</span>
      </div>
    </div>
    <header class="navbar">
      <div class="container nav-inner">
        <a href="index.html" class="brand">
          <div class="brand-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <path d="M12 22v-9" />
              <path d="M12 13C12 8 7 5 3 7c3 2 5 4 9 6Z" />
              <path d="M12 13c0-5 5-8 9-6-3 2-5 4-9 6Z" />
              <path d="M12 10c-2-4-6-6-9-4 2 2 5 3 9 4Z" />
              <path d="M12 10c2-4 6-6 9-4-2 2-5 3-9 4Z" />
            </svg>
          </div>
          <div>
            <div class="brand-title">SawitNusa Belitung</div>
            <div class="brand-sub">Penangkar Resmi SP2B-KS • Tanjung Pandan</div>
          </div>
        </a>

        <nav class="nav-links" id="main-nav">
          ${navItems.map(item => `
            <a href="${item.href}" class="nav-link ${activePage === item.id ? "active" : ""}">${item.label}</a>
          `).join("")}
        </nav>

        <div class="nav-actions">
          <a href="checkout.html" class="cart-btn">
            <span>Keranjang</span>
            <span class="cart-badge" id="nav-cart-count">0</span>
          </a>
          <button class="mobile-toggle" onclick="document.getElementById('main-nav').classList.toggle('open')">Menu</button>
        </div>
      </div>
    </header>
  `;

  const footerHTML = `
    <footer>
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="footer-title">PT SawitNusa Agritech Belitung</div>
            <p style="margin-bottom:10px;">Pusat penyediaan kecambah dan bibit kelapa sawit siap tanam bersertifikat resmi SP2B-KS untuk pekebun rakyat, koperasi PSR, dan perkebunan di Kabupaten Belitung & Belitung Timur.</p>
            <p class="mono" style="font-size:0.8rem; color:#A7F3D0;">Depo Utama: Jl. Jend. Sudirman Km. 7, Kec. Tanjung Pandan, Kab. Belitung 33411</p>
          </div>
          <div>
            <div class="footer-title">Navigasi Halaman</div>
            <ul class="footer-links">
              <li><a href="index.html">Beranda & Harga Sawit Belitung</a></li>
              <li><a href="katalog.html">Katalog 8 Varietas Bersertifikat</a></li>
              <li><a href="kalkulator.html">Kalkulator Lahan & Proyeksi TBS</a></li>
              <li><a href="verifikasi.html">Verifikasi Nomor Lot SP2B-KS</a></li>
              <li><a href="panduan.html">Panduan Lahan Pasir & Logistik</a></li>
            </ul>
          </div>
          <div>
            <div class="footer-title">Layanan & Dokumen</div>
            <ul class="footer-links">
              <li><a href="checkout.html">Keranjang & Pengiriman Belitung</a></li>
              <li><a href="invoice.html">Cetak Proforma Invoice Resmi</a></li>
              <li>Izin Usaha Penangkar: 503/IUP-B/DPMPTSP-BLT/2026</li>
              <li>Pengawasan Mutu: BPSB Prov. Kep. Bangka Belitung</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; 2026 PT SawitNusa Agritech Belitung. Seluruh hak cipta dilindungi.</span>
          <span>Acuan Harga TBS: DPKP Prov. Kepulauan Bangka Belitung</span>
        </div>
      </div>
    </footer>
  `;

  document.body.insertAdjacentHTML("afterbegin", headerHTML);
  document.body.insertAdjacentHTML("beforeend", footerHTML);
  updateCartBadge();
}