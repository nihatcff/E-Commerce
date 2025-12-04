const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("search");

let favourites = JSON.parse(localStorage.getItem("favourites")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let allProducts = []; 
async function loadProducts() {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    const products = await res.json();
    allProducts = products; // save all products
    showProducts(products);
  } catch (error) {
    console.error("Error:", error);
  }
}


function showProducts(arr) {
  productsContainer.innerHTML = "";

  arr.forEach(item => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
    <div class="shekil">    
        <img src="${item.image}" alt="">
    </div>
      <div class="text">
        <h2>${item.title.slice(0, 25)}...</h2>
        <span>${item.description.slice(0, 100)}...</span>
        <p>Price: $${item.price}</p>
      </div>
      <div class="card-buttons">
        <button class="fav-btn">❤️ Favourite</button>
        <button class="cart-btn">🛒 Basket</button>
      </div>
    `;

    card.querySelector(".fav-btn").addEventListener("click", () => addToFavourites(item));
    card.querySelector(".cart-btn").addEventListener("click", () => addToCart(item));

    productsContainer.appendChild(card);
  });
}

function addToFavourites(product) {
  if (!favourites.some(p => p.id === product.id)) {
    favourites.push(product);
    localStorage.setItem("favourites", JSON.stringify(favourites));
  } else {
    alert("Already in Wish List!");
  }
}

function addToCart(product) {
  const existing = cart.find(p => p.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity    : 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
}

searchInput.addEventListener("input", () => {
  const searchText = searchInput.value.toLowerCase();
  const filteredProducts = allProducts.filter(product =>
    product.title.toLowerCase().includes(searchText)
  );
  showProducts(filteredProducts);
});

loadProducts();
