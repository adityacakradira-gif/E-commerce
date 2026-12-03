async function getData() {
  const url = "https://adityacakradira-gif.github.io/JSON_API/products.json";

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.products;
  } catch (error) {
    console.error("Failed to retrieve data:", error.message);
    return [];
  }
}

function showProducts(products) {
  const container = document.getElementById("product-list");
  container.innerHTML = "";

  products.forEach((p) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.thumbnail}" alt="${p.title}" />
      <h3>${p.title}</h3>
      <p class="category">${p.category}</p>
      <p class="description">${p.description}</p>
      <p class="price">$${p.price}</p>
    `;
    container.appendChild(card);
  });
}

function setupCategoryDropdown(products) {
  const menu = document.getElementById("category-dropdown-menu");
  const dropdown = document.querySelector(".category-dropdown-container");
  const arrow = dropdown.querySelector(".category-arrow-btn");

  const categories = ["All Categories", ...new Set(products.map(p => p.category))];
  menu.innerHTML = categories.map(c => `<li>${c}</li>`).join("");

  arrow.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.classList.toggle("open");
  });

  document.addEventListener("click", () => {
    dropdown.classList.remove("open");
  });
}

async function main() {
  const status = document.getElementById("status");
  const products = await getData();

  if (products.length === 0) {
    status.textContent = "Failed to retrieve data.";
    return;
  }

  status.textContent = "";
  document.getElementById("count").textContent = products.length + " Products";
  setupCategoryDropdown(products);
  showProducts(products);
}

main();