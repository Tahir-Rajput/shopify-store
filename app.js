const cartOpen = document.querySelector(".cart-open");
const sideDiv = document.querySelector(".side-bar");
const overlay2 = document.getElementById("overlay2");

cartOpen.addEventListener("click", () => {
  sideDiv.classList.add("active");
  overlay2.style.display = "block";
});

overlay2.addEventListener("click", () => {
  sideDiv.classList.remove("active");
  overlay2.style.display = "none";
});

// ---------- Slider ----------
const slider = document.querySelector(".slider-item");
const images = document.querySelectorAll(".slider-item img");
let index = 0;
let imgHeight = 380;

function movingImg() {
  index++;
  if (index >= images.length) {
    index = 0;
  }
  slider.style.transform = `translateY(-${index * imgHeight}px)`;
}
setInterval(movingImg, 2500);

// ---------- Product Rendering ----------
const mainContainer = document.getElementById("products-wrapper");
const productcontaner = document.querySelector(".product-contaner");
const productDetail = document.getElementById("productDetail");
const loadingBtn = document.querySelector(".loadingBtn");
const itemtitles = document.querySelector(".item-titles");
const counter = document.querySelector(".counter");
const searchBox = document.getElementById("searchBox");
const suggestions = document.getElementById("suggestions");

let limit = 8;
let skip = 0;
let allProducts = []; // master array

function renderProducts(products) {
  mainContainer.innerHTML = ""; // clear old
  products.forEach(product => {
    const parent = document.createElement("div");
    parent.classList.add("products-parent");

    parent.addEventListener("click", () => showProductDetail(product));

    const imgDiv = document.createElement("div");
    imgDiv.classList.add("product--img");
    imgDiv.innerHTML = `<img src="${product.thumbnail}" alt="${product.title}">`;

    const rating = Math.floor(product.rating);
    let stars = "";
    for (let i = 0; i < 5; i++) {
      stars += i < rating ? "⭐" : "☆";
    }

    const infoDiv = document.createElement("div");
    infoDiv.classList.add("info");
    infoDiv.innerHTML = `
      <h3 class="title">${product.title}</h3>
      <h3 class="price">$${product.price}</h3>
      <p class="rating">${stars} (${product.rating})</p>
    `;

    parent.appendChild(imgDiv);
    parent.appendChild(infoDiv);
    mainContainer.appendChild(parent);
  });
}

// ---------- Fetch Products ----------
async function getProducts() {
  const res = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
  const data = await res.json();
  allProducts = [...allProducts, ...data.products]; // add to master
  renderProducts(allProducts); // show all
}

// ---------- Product Detail ----------
function showProductDetail(product) {
  productcontaner.style.display = "none";
  itemtitles.style.display = "none";
  counter.style.display = "none";
  productDetail.style.display = "block";

  const rating = Math.floor(product.rating);
  let stars = "";
  for (let i = 0; i < 5; i++) {
    stars += i < rating ? "⭐" : "☆";
  }

  productDetail.innerHTML = `
    <div class="product-box2">
      <div>
        <h1>${product.title}</h1>
        <img src="${product.thumbnail}" alt="${product.title}">
      </div>
      <div>
        <p class="price2"><strong>Price:</strong> $${product.price}</p>
        <p class="price2"><strong>Rating:</strong> ${product.rating}</p>
        <button class="returnBtn" onclick="backToList()">⬅ Back to Products</button>
        <button class="returnBtn cartBtn">➡ Add to Cart</button>
      </div>
      <div class="residence">
        <div class="location"><i class="fa-solid fa-location-dot"></i><p>Sindh, Karachi - Gulshan-e-Iqbal, Block 15</p></div>
        <div class="location"><i class="fa-solid fa-money-bill-wave"></i><p>Cash on Delivery Available</p></div>
        <div class="location"><i class="fa-solid fa-arrow-rotate-left"></i><p>7 Days Returns</p></div>
        <div class="location"><i class="fa-solid fa-calendar-check"></i><p>Warranty are available</p></div>
      </div>
    </div>
  `;

  // ---------- Cart System ----------
  const cartBtn = document.querySelector(".cartBtn");
  const overlay = document.getElementById("overlay");
  const cartMsg = document.getElementById("cartMsg");
  const closeCart = document.getElementById("closeCart");
  const cartCountEl = document.getElementById("cart-count");

  cartBtn.addEventListener("click", () => {
    let cartCount = parseInt(cartCountEl.textContent) || 0;
    cartCount++;
    cartCountEl.textContent = cartCount;
    cartCountEl.style.display = "inline-block";

    cartMsg.textContent = `${cartCount} new item(s) have been added to your cart`;
    overlay.style.display = "flex";

    setTimeout(() => {
      overlay.style.display = "none";
    }, 3000);
  });

  closeCart.addEventListener("click", () => {
    overlay.style.display = "none";
  });
}

function backToList() {
  productcontaner.style.display = "block";
  counter.style.display = "block";
  productDetail.style.display = "none";
}

// ---------- Search + Suggestions ----------
searchBox.addEventListener("input", () => {
  const value = searchBox.value.toLowerCase();
  suggestions.innerHTML = "";

  if (!value) {
    suggestions.style.display = "none";
    renderProducts(allProducts);
    return;
  }

  const filtered = allProducts.filter(p => p.title.toLowerCase().includes(value));

  if (filtered.length > 0) {
    suggestions.style.display = "block";
    filtered.slice(0, 5).forEach(product => {
      const li = document.createElement("li");
      li.textContent = product.title;

      li.addEventListener("click", () => {
        searchBox.value = product.title;
        suggestions.style.display = "none";
        showProductDetail(product);
      });

      suggestions.appendChild(li);
    });
    renderProducts(filtered);
  } else {
    suggestions.style.display = "none";
    mainContainer.innerHTML = "<p>No products found</p>";
  }
});


loadingBtn.addEventListener("click", () => {
  skip += limit;
  getProducts();
});


getProducts();
