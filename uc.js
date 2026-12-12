const packages = [
  { uc: 60, price: 2500 },
  { uc: 325, price: 12000 },
  { uc: 660, price: 24000 },
  { uc: 1800, price: 60000 },
  { uc: 3850, price: 120000 },
  { uc: 8100, price: 240000 }
];

const list = document.getElementById("uc-list");

function renderPackages() {
  list.innerHTML = packages.map(item => `
    <div class="product-card">
      <h2>${item.uc} UC</h2>
      <h3>${item.price.toLocaleString("mn-MN")} ₮</h3>
      <p>Үнэ, захиалгыг админтай холбогдож лавлана уу.</p>
    </div>
  `).join("");
}

renderPackages();