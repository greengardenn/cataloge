// Nomor WhatsApp Tujuan (diawali 62)
const WA_NUMBER = "6287774137957";

// Katalog Produk menggunakan foto tanaman & taman kiriman
const products = [
    {
        id: 1,
        name: "Monstera",
        category: "tanaman",
        price: 375000,
        image: "images/pot-monstera.jpg",
        desc: "Monstera daun belah khas tropis dalam pot terrazzo modern dengan alas kotak."
    },
    {
        id: 2,
        name: "Anthurium Corong",
        category: "tanaman",
        price: 175000,
        image: "images/pot-anthurium-2.jpg",
        desc: "Anthurium Corong berdaun lebar dan elegan dalam pot terrazzo, cocok untuk indoor maupun teras."
    },
    {
        id: 3,
        name: "Anthurium Garuda Corong",
        category: "tanaman",
        price: 350000,
        image: "images/pot-anthurium-1.jpg",
        desc: "Anthurium Garuda Corong dengan daun hijau tua gagah dan tangkai kokoh dalam pot terrazzo."
    },
    {
        id: 4,
        name: "Calathea Ornata",
        category: "tanaman",
        price: 180000,
        image: "images/pot-calathea.jpg",
        desc: "Calathea Ornata berdaun motif garis pink dengan bagian bawah daun ungu, cantik untuk dekorasi ruangan."
    },
    {
        id: 5,
        name: "Homalomena",
        category: "tanaman",
        price: 250000,
        image: "images/aglaonema-lorek-hijau.jpg",
        desc: "Homalomena rimbun dengan corak daun hijau tua dan hijau muda yang eksotis dalam pot keramik putih."
    },
    {
        id: 6,
        name: "Aglaonema Frozen",
        category: "tanaman",
        price: 350000,
        image: "images/aglaonema-hijau-muda.jpg",
        desc: "Aglaonema Frozen dengan perpaduan daun hijau muda cerah dan batang pink lembut dalam pot putih."
    },
    {
        id: 7,
        name: "Aglaonema Harlequin",
        category: "tanaman",
        price: 350000,
        image: "images/aglaonema-merah-pink.jpg",
        desc: "Aglaonema Harlequin dengan corak daun pink-merah dan hijau yang mencolok dalam pot keramik putih bersih."
    },
    {
        id: 8,
        name: "Gemany Lamborghini",
        category: "tanaman",
        price: 250000,
        image: "images/tanaman-daun-oval.jpg",
        desc: "Gemany Lamborghini berdaun oval hijau mengkilap dan tebal, tampil gagah dan elegan dalam pot putih."
    },
    {
        id: 9,
        name: "Aglaonema Snow White",
        category: "tanaman",
        price: 250000,
        image: "images/aglaonema-putih-bintik.jpg",
        desc: "Aglaonema Snow White dengan dominasi daun putih berbintik hijau yang terang dan bersih, cocok untuk ruang minimalis."
    },
    {
        id: 10,
        name: "Bonsai Beringin Red Bull",
        category: "tanaman",
        price: 15000000,
        image: "images/bonsai-halaman-depan.jpg",
        desc: "Bonsai Beringin Red Bull berkarakter kuat dengan tajuk bertingkat rapi untuk tampilan halaman depan yang berwibawa."
    },
    {
        id: 11,
        name: "Taman Semi-Tropis uk. <5m",
        category: "taman",
        price: 6800000,
        image: "images/taman-dinding-batu.jpg",
        desc: "Paket pembuatan taman semi-tropis ukuran <5m berlatar dinding batu, tanaman hias, batu koral, dan sentuhan kayu."
    },
    {
        id: 12,
        name: "Taman Tropis uk. <10m",
        category: "taman",
        price: 11600000,
        image: "images/taman-panel-kayu.jpg",
        desc: "Paket pembuatan taman tropis ukuran <10m dengan tanaman rimbun, latar panel kayu, dan pencahayaan hangat."
    },
    {
        id: 13,
        name: "Vertical Garden perM",
        category: "taman",
        price: 1350000,
        image: "images/taman-kolam-vertikal.jpg",
        desc: "Jasa pembuatan vertical garden per meter persegi dengan penataan tanaman dinding yang rapi dan menyegarkan."
    },
    {
        id: 14,
        name: "Taman Bonsai uk. <25m",
        category: "taman",
        price: 26000000,
        image: "images/taman-bonsai-depan.jpg",
        desc: "Paket pembuatan taman bonsai ukuran <25m lengkap dengan bonsai pangkas, rumput, dan tanaman hias pilihan."
    },
    {
        id: 15,
        name: "Taman Tropis uk. <10m (Paket Premium)",
        category: "taman",
        price: 15000000,
        image: "images/taman-sudut-minimalis.jpg",
        desc: "Paket taman tropis ukuran <10m dengan penataan lebih lengkap, batu pijakan, bonsai, dan hamparan batu koral."
    },
    {
        id: 16,
        name: "Taman Modern Tropis uk. <20m",
        category: "taman",
        price: 25000000,
        image: "images/bonsai-galeri-kaca.jpg",
        desc: "Paket pembuatan taman modern tropis ukuran <20m berdinding kaca dengan bonsai bertingkat, batu alam, dan tanaman penutup tanah."
    },
    {
        id: 17,
        name: "Taman Zen uk. <5m",
        category: "taman",
        price: 4500000,
        image: "images/taman-zen.jpg",
        desc: "Paket taman zen indoor di bawah tangga ukuran <5m dengan batu koral putih, batu aksen alami, lampu taman batu, rumput sintetis, dan tanaman hias minimalis."
    },
    {
        id: 18,
        name: "Taman Semi Zen uk. <15m",
        category: "taman",
        price: 16500000,
        image: "images/taman-semi-zen.jpg",
        desc: "Paket pembuatan taman semi zen ukuran <15m dengan perpaduan koral putih dan hitam, batu aksen pembatas, bonsai berkarakter, heliconia/pisang hias, tanaman border, serta dinding abu-abu modern."
    }
];

let cart = [];

// Format Rupiah
function formatRupiah(num) {
    return "Rp " + num.toLocaleString("id-ID");
}

// Render Produk
const productGrid = document.getElementById("productGrid");

function renderProducts(filter = "all") {
    const filtered = filter === "all" ? products : products.filter(p => p.category === filter);
    productGrid.innerHTML = filtered.map(p => `
        <div class="product-card">
            <div class="product-img-box">
                <span class="product-badge">${p.category}</span>
                <img src="${p.image}" alt="${p.name}" class="product-img">
            </div>
            <div class="product-body">
                <h3>${p.name}</h3>
                <p>${p.desc}</p>
                <div class="product-footer">
                    <span class="product-price">${formatRupiah(p.price)}</span>
                    <button class="add-cart-btn" onclick="addToCart(${p.id})">
                        <i class="fa-solid fa-plus"></i> Keranjang
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

// Filter Buttons
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderProducts(btn.dataset.filter);
    });
});

// Tambah ke Keranjang
function addToCart(id) {
    const item = products.find(p => p.id === id);
    const existing = cart.find(c => c.id === id);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...item, qty: 1 });
    }
    updateCartUI();
    showToast(`${item.name} ditambahkan ke keranjang!`);
}

// Update Qty
function changeQty(id, delta) {
    const target = cart.find(c => c.id === id);
    if (!target) return;
    target.qty += delta;
    if (target.qty <= 0) {
        cart = cart.filter(c => c.id !== id);
    }
    updateCartUI();
}

// Hapus Item
function removeItem(id) {
    cart = cart.filter(c => c.id !== id);
    updateCartUI();
}

// Render Keranjang
function updateCartUI() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotalPrice = document.getElementById("cartTotalPrice");

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    cartCount.textContent = totalQty;
    cartTotalPrice.textContent = formatRupiah(totalPrice);

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fa-solid fa-basket-shopping"></i>
                <p>Keranjang Anda masih kosong.</p>
            </div>
        `;
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <span>${formatRupiah(item.price * item.qty)}</span>
            </div>
            <div class="cart-qty-controls">
                <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                <button class="remove-btn" onclick="removeItem(${item.id})" title="Hapus">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        </div>
    `).join("");
}

// Checkout via WhatsApp
document.getElementById("checkoutWaBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        showToast("Keranjang masih kosong!");
        return;
    }
    const name = document.getElementById("customerName").value.trim() || "Pelanggan";
    const address = document.getElementById("customerAddress").value.trim() || "-";

    let message = `Halo *Green Garden*, saya ingin memesan:\n\n`;
    let total = 0;

    cart.forEach((item, idx) => {
        const subtotal = item.price * item.qty;
        total += subtotal;
        message += `${idx + 1}. ${item.name} (${item.qty}x) = ${formatRupiah(subtotal)}\n`;
    });

    message += `\n*Total Estimasi:* ${formatRupiah(total)}`;
    message += `\n*Nama:* ${name}`;
    message += `\n*Alamat/Catatan:* ${address}`;
    message += `\n\nMohon informasi ketersediaan dan biaya pengirimannya. Terima kasih!`;

    const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank");
});

// Toggle Cart Drawer
const cartToggle = document.getElementById("cartToggle");
const closeCart = document.getElementById("closeCart");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

function openDrawer() {
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("open");
}

function closeDrawer() {
    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("open");
}

cartToggle.addEventListener("click", openDrawer);
closeCart.addEventListener("click", closeDrawer);
cartOverlay.addEventListener("click", closeDrawer);

// Mobile Menu
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => navMenu.classList.remove("open"));
});

// Toast
function showToast(text) {
    const toast = document.getElementById("toast");
    toast.textContent = text;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
}

// Dark Mode Toggle (Default: Light Mode)
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

function applyTheme(isDark) {
    body.classList.toggle("dark-mode", isDark);
    const icon = themeToggle.querySelector("i");
    if (isDark) {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    } else {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    }
}

const savedTheme = localStorage.getItem("greenGardenTheme");
applyTheme(savedTheme === "dark");

themeToggle.addEventListener("click", () => {
    const isDark = !body.classList.contains("dark-mode");
    applyTheme(isDark);
    localStorage.setItem("greenGardenTheme", isDark ? "dark" : "light");
});

// Initial Render
renderProducts();

// Pop-up detail produk
const modal = document.createElement("dialog");
modal.className = "product-modal";
document.body.appendChild(modal);

function openProduct(id) {
    const p = products.find(x => x.id === id);
    const ask = encodeURIComponent(`Halo Green Garden, saya ingin bertanya tentang ${p.name}.`);
    modal.innerHTML = `
        <button class="modal-close" aria-label="Tutup">&times;</button>
        <img src="${p.image}" alt="${p.name}">
        <div class="modal-info">
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
            <strong>${formatRupiah(p.price)}</strong>
            <button class="modal-add">Tambah ke Keranjang</button>
            <a href="https://wa.me/${WA_NUMBER}?text=${ask}" target="_blank" rel="noopener">Tanya via WhatsApp</a>
        </div>`;
    modal.querySelector(".modal-close").onclick = () => modal.close();
    modal.querySelector(".modal-add").onclick = () => { modal.close(); addToCart(p.id); };
    modal.showModal();
}

// Klik di area gelap menutup pop-up
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

function clickable(el, id) {
    el.tabIndex = 0;
    el.classList.add("clickable");
    el.addEventListener("click", e => { if (!e.target.closest(".add-cart-btn")) openProduct(id); });
    el.addEventListener("keydown", e => { if (e.key === "Enter" && e.target === el) openProduct(id); });
}

function bindCards() {
    productGrid.querySelectorAll(".product-card").forEach((card, i) => {
        const id = products.find(p => p.image === card.querySelector("img").getAttribute("src")).id;
        card.style.animationDelay = `${(i % 4) * 90}ms`;
        clickable(card, id);
    });
}
new MutationObserver(bindCards).observe(productGrid, { childList: true });
bindCards();

document.querySelectorAll(".gallery-item").forEach(item => {
    const p = products.find(x => x.image === item.querySelector("img").getAttribute("src"));
    if (p) clickable(item, p.id);
});

// Animasi muncul saat di-scroll
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const reveal = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("seen"); reveal.unobserve(e.target); }
    }), { threshold: 0.15 });
    document.querySelectorAll(".section-header, .service-card, .gallery-item, .cta-box").forEach(el => {
        el.classList.add("reveal");
        reveal.observe(el);
    });
}
