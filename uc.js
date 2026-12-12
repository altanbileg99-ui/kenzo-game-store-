const list = document.getElementById("uc-list");

function getPackages() {
  return JSON.parse(localStorage.getItem("kenzo_uc") || "[]");
}

function renderPackages() {
  const packages = getPackages();

  if (!packages.length) {
    list.innerHTML = "<p>Одоогоор UC багц алга байна.</p>";
    return;
  }

  list.innerHTML = packages.map(item => `
    <div class="product-card">
      <h2>${Number(item.uc).toLocaleString("mn-MN")} UC</h2>
      <h3>${Number(item.price).toLocaleString("mn-MN")} ₮</h3>
      <p>Захиалгын мэдээллийг дэлгүүрээс лавлана уу.</p>
    </div>
  `).join("");
}

renderPackages();