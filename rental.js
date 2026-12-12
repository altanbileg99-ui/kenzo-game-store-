const form = document.getElementById("rental-form");
const list = document.getElementById("rental-list");

let rentals = JSON.parse(localStorage.getItem("kenzo_rentals") || "[]");

function safe(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  })[c]);
}

function renderRentals() {
  if (!rentals.length) {
    list.innerHTML = "<p>Одоогоор зар алга байна.</p>";
    return;
  }

  list.innerHTML = rentals.map((r, i) => `
    <div class="product-card">
      ${r.image ? `<img src="${safe(r.image)}" alt="Данс">` : ""}
      <h3>${safe(r.name)}</h3>
      <p>Rank: ${safe(r.rank)}</p>
      <p>Хугацаа: ${safe(r.duration)}</p>
      <p>${safe(r.description)}</p>
      <h3>${Number(r.price).toLocaleString("mn-MN")} ₮</h3>
      <button onclick="deleteRental(${i})">Устгах</button>
    </div>
  `).join("");
}

form?.addEventListener("submit", e => {
  e.preventDefault();

  rentals.push({
    name: document.getElementById("rental-name").value.trim(),
    rank: document.getElementById("rental-rank").value.trim(),
    price: Number(document.getElementById("rental-price").value),
    duration: document.getElementById("rental-duration").value,
    image: document.getElementById("rental-image").value.trim(),
    description: document.getElementById("rental-description").value.trim()
  });

  localStorage.setItem("kenzo_rentals", JSON.stringify(rentals));
  form.reset();
  renderRentals();
  alert("Түрээсийн зар хадгалагдлаа!");
});

function deleteRental(index) {
  if (!confirm("Зарыг устгах уу?")) return;
  rentals.splice(index, 1);
  localStorage.setItem("kenzo_rentals", JSON.stringify(rentals));
  renderRentals();
}

renderRentals();