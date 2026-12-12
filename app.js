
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
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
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

        <button
          class="btn primary full add-cart"
          data-id="${product.id}">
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
      (sum, item) => sum + Number(item.price),
      0
    );

    showToast(
      `${cart.length} бараа | Нийт: ${formatPrice(total)}`
    );
  });
}

if (sellForm) {
  sellForm.addEventListener("submit", event => {
    event.preventDefault();

    const formData = new FormData(sellForm);

    const name = String(formData.get("name") || "").trim();
    const price = Number(formData.get("price"));
    const category = String(formData.get("category"));
    const image = String(formData.get("image") || "").trim();

    if (!name || !Number.isFinite(price) || price <= 0) {
      showToast("Мэдээллээ зөв оруулна уу.");
      return;
    }

    products.push({
      id: String(Date.now()),
      name,
      price,
      category,
      image
    });

    sellForm.reset();
    activeCategory = "all";

    if (categoryFilters) {
      categoryFilters.querySelectorAll(".filter")
        .forEach(button => {
          button.classList.toggle(
            "active",
            button.dataset.category === "all"
          );
        });
    }

    if (searchInput) {
      searchInput.value = "";
    }

    renderProducts();
    showToast("Бараа амжилттай нэмэгдлээ!");
  });
}

renderProducts();
updateCart();

console.log("KENZO GAME STORE ажиллаж эхэллээ!");
