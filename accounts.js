const form = document.getElementById("account-form");
const list = document.getElementById("account-list");

let accounts = JSON.parse(localStorage.getItem("kenzo_accounts") || "[]");

function renderAccounts() {
  if (!accounts.length) {
    list.innerHTML = "<p>Одоогоор зар алга байна.</p>";
    return;
  }

  list.innerHTML = accounts.map((account, index) => `
    <div class="product-card">
      ${account.image ? `<img src="${account.image}" alt="PUBG данс">` : ""}
      <h3>${escapeHTML(account.name)}</h3>
      <p>Rank: ${escapeHTML(account.rank)}</p>
      <p>${escapeHTML(account.description)}</p>
      <h3>${Number(account.price).toLocaleString("mn-MN")} ₮</h3>
      <button onclick="deleteAccount(${index})">Зараа устгах</button>
    </div>
  `).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

form?.addEventListener("submit", event => {
  event.preventDefault();

  const account = {
    name: document.getElementById("account-name").value.trim(),
    rank: document.getElementById("account-rank").value.trim(),
    price: Number(document.getElementById("account-price").value),
    image: document.getElementById("account-image").value.trim(),
    description: document.getElementById("account-description").value.trim()
  };

  accounts.push(account);
  localStorage.setItem("kenzo_accounts", JSON.stringify(accounts));

  form.reset();
  renderAccounts();
  alert("Зар хадгалагдлаа!");
});

function deleteAccount(index) {
  if (!confirm("Энэ зарыг устгах уу?")) return;

  accounts.splice(index, 1);
  localStorage.setItem("kenzo_accounts", JSON.stringify(accounts));
  renderAccounts();
}

renderAccounts();