
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

// FIREBASE ТОХИРГОО
const firebaseConfig = {
  apiKey: "AIzaSyCq9mOKRpCl0W4gBmQf0WR2-iPeZxDJye0",
  authDomain: "kenzo-game-store.firebaseapp.com",
  databaseURL: "https://kenzo-game-store-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "kenzo-game-store",
  storageBucket: "kenzo-game-store.firebasestorage.app",
  messagingSenderId: "514135793144",
  appId: "1:514135793144:web:6b690da38f82b8d91bca0d",
  measurementId: "G-JQWEY101ZT"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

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

function showToast(message) {
  if (!toast) {
    console.log(message);
    return;
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function formatPrice(price) {
  return Number(price).toLocaleString("mn-MN") + " ₮";
}

// FIRESTORE-ООС БАРАА УНШИХ
function loadProducts() {
  const productsQuery = query(
    collection(db, "products"),
    orderBy("name")
  );

  onSnapshot(productsQuery, snapshot => {
    products.length = 0;

    snapshot.forEach(document => {
      const data = document.data();

      if (data.active === false) return;

      products.push({
        id: document.id,
        name: data.name || "Нэргүй бараа",
        price: Number(data.price || 0),
        category: data.category || "Бусад",
        description: data.description || "",
        image: data.image || ""
      });
    });

    renderProducts();
  }, error => {
    console.error("Firestore алдаа:", error);
    showToast("Бараа ачаалахад алдаа гарлаа.");
  });
}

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
      <div class="empty">Одоогоор бараа алга байна.</div>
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

        <button class="btn primary full add-cart"
          data-id="${escapeHTML(product.id)}">
          САГСАНД НЭМЭХ
        </button>
      </div>
    </article>
  `).join("");
}

if (searchInput) {
  searchInput.addEventListener("input", renderProducts);
}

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

function updateCart() {
  if (cartBtn) {
    cartBtn.textContent = `🛒 ${cart.length}`;
  }
}

if (cartBtn) {
  cartBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Таны сагс хоосон байна.");
      return;
    }

    const total = cart.reduce(
      (sum, item) => sum + Number(item.price), 0
    );

    showToast(
      `${cart.length} бараа | Нийт: ${formatPrice(total)}`
    );
  });
}

// FIRESTORE-Д ШИНЭ БАРАА НЭМЭХ
if (sellForm) {
  sellForm.addEventListener("submit", async event => {
    event.preventDefault();

    const formData = new FormData(sellForm);

    const name = String(formData.get("name") || "").trim();
    const price = Number(formData.get("price"));
    const category = String(formData.get("category") || "Бусад");
    const image = String(formData.get("image") || "").trim();

    if (!name || !Number.isFinite(price) || price <= 0) {
      showToast("Мэдээллээ зөв оруулна уу.");
      return;
    }

    try {
      await addDoc(collection(db, "products"), {
        name,
        price,
        category,
        image,
        active: true,
        createdAt: new Date()
      });

      sellForm.reset();
      showToast("Бараа Firebase-д хадгалагдлаа!");
    } catch (error) {
      console.error(error);
      showToast("Хадгалж чадсангүй. Нэвтрэх эрх болон Firestore дүрмийг шалгана уу.");
    }
  });
}

loadProducts();
updateCart();

console.log("KENZO GAME STORE Firebase-тай холбогдлоо!");

