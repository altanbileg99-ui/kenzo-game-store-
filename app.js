

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import {
  getFirestore,
  collection,
  onSnapshot,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

// FIREBASE ТОХИРГОО
// Өөрийн өмнөх Firebase тохиргоог хэвээр үлдээнэ.
const firebaseConfig = {
  apiKey: "ӨӨРИЙН_API_KEY",
  authDomain: "kenzo-game-store.firebaseapp.com",
  projectId: "kenzo-game-store",
  storageBucket: "kenzo-game-store.firebasestorage.app",
  messagingSenderId: "514135793144",
  appId: "1:514135793144:web:6b690da38f82b8d91bca0d",
  measurementId: "G-JQWEY101ZT"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ЭХНИЙ ТОХИРГОО
const products = [];
let cart = [];
let activeCategory = "all";

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const productCount = document.getElementById("productCount");
const categoryFilters = document.getElementById("categoryFilters");
const sellForm = document.getElementById("sellForm");
const cartBtn = document.getElementById("cartBtn");
const toast = document.getElementById("toast");

// МЭДЭГДЭЛ
function showToast(message) {
  if (!toast) {
    alert(message);
    return;
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// HTML АЮУЛГҮЙ БОЛГОХ
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

// ҮНЭ ХАРУУЛАХ
function formatPrice(price) {
  return Number(price).toLocaleString("mn-MN") + " ₮";
}

// FIREBASE-ААС БАРАА АВАХ
function loadProducts() {
  const productsQuery = query(
    collection(db, "products"),
    orderBy("name")
  );

  onSnapshot(
    productsQuery,
    snapshot => {
      products.length = 0;

      snapshot.forEach(document => {
        const data = document.data();

        if (data.active === false) return;

        products.push({
          id: document.id,
          name: data.name || "Нэргүй бараа",
          price: Number(data.price || 0),
          category: String(data.category || "Бусад").toLowerCase(),
          description: data.description || "",
          image: data.image || ""
        });
      });

      renderProducts();
    },
    error => {
      console.error("Firebase алдаа:", error);
      showToast("Бараа ачаалахад алдаа гарлаа.");
    }
  );
}

// БАРАА ХАРУУЛАХ
function renderProducts() {
  if (!productGrid) return;

  const keyword = searchInput
    ? searchInput.value.toLowerCase().trim()
    : "";

  const filtered = products.filter(product => {
    const matchesCategory =
      activeCategory === "all" ||
      product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(keyword);

    return matchesCategory && matchesSearch;
  });

  if (productCount) {
    productCount.textContent = filtered.length + " бараа";
  }

  if (filtered.length === 0) {
    productGrid.innerHTML = `
      <div class="empty">
        Одоогоор бараа алга байна.
      </div>
    `;
    return;
  }

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image">
        ${
          product.image
            ? `<img src="${escapeHTML(product.image)}"
                alt="${escapeHTML(product.name)}"
                loading="lazy">`
            : `<div class="product-placeholder">🎮</div>`
        }
      </div>

      <div class="product-info">
        <span class="product-category">
          ${escapeHTML(product.category.toUpperCase())}
        </span>

        <h3>${escapeHTML(product.name)}</h3>

        <strong class="product-price">
          ${formatPrice(product.price)}
        </strong>

        <button class="primary full add-cart"
          data-id="${escapeHTML(product.id)}">
          🛒 САГСАНД НЭМЭХ
        </button>
      </div>
    </article>
  `).join("");
}

// ХАЙЛТ
if (searchInput) {
  searchInput.addEventListener("input", renderProducts);
}

// АНГИЛАЛ
if (categoryFilters) {
  categoryFilters.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");

    if (!button) return;

    activeCategory = button.dataset.category;

    categoryFilters.querySelectorAll(".filter")
      .forEach(item => item.classList.remove("active"));

    button.classList.add("active");

    renderProducts();
  });
}

// САГСАНД БАРАА НЭМЭХ
if (productGrid) {
  productGrid.addEventListener("click", event => {
    const button = event.target.closest(".add-cart");

    if (!button) return;

    const product = products.find(
      item => item.id === button.dataset.id
    );

    if (!product) return;

    cart.push(product);
    updateCart();

    showToast("Бараа сагсанд нэмэгдлээ!");
  });
}

// САГСНЫ ТОО
function updateCart() {
  if (cartBtn) {
    cartBtn.textContent = `🛒 ${cart.length}`;
  }
}

// САГС ХАРАХ
if (cartBtn) {
  cartBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Таны сагс хоосон байна.");
      return;
    }

    const total = cart.reduce(
      (sum, item) => sum + Number(item.price),
      0
    );

    showToast(
      `${cart.length} бараа | Нийт: ${formatPrice(total)}`
    );
  });
}

// БАРАА НЭМЭХ ХЭСЭГ
// Админ нэвтрэх болон Firestore дүрмийг тохируулсны
// дараа Firebase-д бараа хадгалахыг идэвхжүүлнэ.
if (sellForm) {
  sellForm.addEventListener("submit", event => {
    event.preventDefault();

    showToast(
      "Бараа нэмэхийн тулд админ нэвтрэх эрхийг тохируулах шаардлагатай."
    );
  });
}

// ЭХЛҮҮЛЭХ
loadProducts();
updateCart();

console.log("KENZO GAME STORE эхэллээ!");
