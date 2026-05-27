// ===============================
// SHOPNOW ENTERPRISE SCRIPT
// STAGE 4 + 5 COMPLETE
// ===============================

// PRODUCTS
const products = [

  // ELECTRONICS
  {
    id: 1,
    name: "Wireless Headphones",
    price: 120,
    category: "electronics",
    rating: 5,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    description: "Premium wireless audio experience."
  },

  {
    id: 2,
    name: "Gaming Laptop",
    price: 1500,
    category: "electronics",
    rating: 5,
    image: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8",
    description: "High performance gaming machine."
  },

  {
    id: 3,
    name: "Smart Watch",
    price: 250,
    category: "electronics",
    rating: 4,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    description: "Track fitness and productivity."
  },

  {
    id: 4,
    name: "Bluetooth Speaker",
    price: 90,
    category: "electronics",
    rating: 4,
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab",
    description: "Deep bass portable speaker."
  },

  {
    id: 5,
    name: "4K Monitor",
    price: 450,
    category: "electronics",
    rating: 5,
    image: "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc",
    description: "Ultra HD professional display."
  },

  // FASHION
  {
    id: 6,
    name: "Sneakers",
    price: 80,
    category: "fashion",
    rating: 5,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    description: "Stylish premium sneakers."
  },

  {
    id: 7,
    name: "Luxury Jacket",
    price: 180,
    category: "fashion",
    rating: 5,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    description: "Elegant fashion jacket."
  },

  {
    id: 8,
    name: "Designer Hoodie",
    price: 110,
    category: "fashion",
    rating: 4,
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1",
    description: "Modern streetwear hoodie."
  },

  {
    id: 9,
    name: "Classic Suit",
    price: 320,
    category: "fashion",
    rating: 5,
    image: "https://images.unsplash.com/photo-1593032465171-8bd1b0b5b5db",
    description: "Professional luxury suit."
  },

  {
    id: 10,
    name: "Casual T-Shirt",
    price: 35,
    category: "fashion",
    rating: 4,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    description: "Comfortable everyday wear."
  },

  // ACCESSORIES
  {
    id: 11,
    name: "Leather Backpack",
    price: 140,
    category: "accessories",
    rating: 5,
    image: "https://images.unsplash.com/photo-1581605405669-fcdf81165afa",
    description: "Premium leather backpack."
  },

  {
    id: 12,
    name: "Luxury Sunglasses",
    price: 95,
    category: "accessories",
    rating: 4,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
    description: "Stylish UV protection."
  },

  {
    id: 13,
    name: "Smart Wallet",
    price: 60,
    category: "accessories",
    rating: 4,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93",
    description: "Modern minimalist wallet."
  },

  {
    id: 14,
    name: "Luxury Wristwatch",
    price: 550,
    category: "accessories",
    rating: 5,
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3",
    description: "Elegant premium watch."
  },

  {
    id: 15,
    name: "Travel Bag",
    price: 170,
    category: "accessories",
    rating: 4,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    description: "Durable luxury travel bag."
  }

];

// ===============================
// STATE
// ===============================
let cart =
  JSON.parse(localStorage.getItem("cart")) || [];

let wishlist = [];

const productList =
  document.getElementById("product-list");

const resultCount =
  document.getElementById("result-count");

// ===============================
// DISPLAY PRODUCTS
// ===============================
function displayProducts(items){

  productList.innerHTML = "";

  resultCount.innerText =
    `${items.length} Products Found`;

  if(items.length === 0){

    productList.innerHTML = `
      <div class="no-results">
        <h2>🔍 No products found</h2>
      </div>
    `;

    return;
  }

  items.forEach(product => {

    const stars =
      "⭐".repeat(product.rating);

    productList.innerHTML += `

      <div class="card">

        <img
          src="${product.image}"
          alt="${product.name}"
        >

        <div class="card-body">

          <span class="badge">
            Premium
          </span>

          <h3>${product.name}</h3>

          <p class="stars">
            ${stars}
          </p>

          <p class="price">
            $${product.price}
          </p>

          <p class="mini-desc">
            ${product.description}
          </p>

          <div class="card-actions">

            <button
              class="view-btn"
              onclick="openModal(${product.id})"
            >
              View Product
            </button>

            <button
              class="cart-add-btn"
              onclick="addToCart(${product.id})"
            >
              Add To Cart
            </button>

          </div>

          <button
            class="wishlist-btn"
            onclick="addWishlist(${product.id})"
          >
            ♥ Wishlist
          </button>

        </div>

      </div>

    `;
  });

}

// ===============================
// FILTER CATEGORY
// ===============================
function filterCategory(category){

  if(category === "all"){

    displayProducts(products);

    return;
  }

  const filtered =
    products.filter(product =>
      product.category === category
    );

  displayProducts(filtered);

}

// ===============================
// SEARCH
// ===============================
document
.getElementById("search")
.addEventListener("input", function(){

  const value =
    this.value.toLowerCase().trim();

  const filtered =
    products.filter(product =>
      product.name
      .toLowerCase()
      .includes(value)
    );

  displayProducts(filtered);

});

// ===============================
// MODAL
// ===============================
function openModal(id){

  const modal =
    document.getElementById("modal");

  const product =
    products.find(item => item.id === id);

  document.getElementById(
    "modal-image"
  ).src = product.image;

  document.getElementById(
    "modal-title"
  ).innerText = product.name;

  document.getElementById(
    "modal-price"
  ).innerText = "$" + product.price;

  document.getElementById(
    "modal-category"
  ).innerText = product.category;

  document.getElementById(
    "modal-btn"
  ).onclick = function(){

    addToCart(id);

  };

  modal.classList.add("active");

}

// ===============================
// CLOSE MODAL
// ===============================
function closeModal(){

  document
    .getElementById("modal")
    .classList.remove("active");

}

// ===============================
// ADD TO CART
// ===============================
function addToCart(id){

  const product =
    products.find(item => item.id === id);

  const existing =
    cart.find(item => item.id === id);

  if(existing){

    existing.quantity += 1;

  }else{

    cart.push({
      ...product,
      quantity: 1
    });

  }

  saveCart();

  updateCart();

  showToastMessage(
    "Product added to cart"
  );

}

// ===============================
// UPDATE CART
// ===============================
function updateCart(){

  const cartItems =
    document.getElementById("cart-items");

  const cartCount =
    document.getElementById("cart-count");

  const cartTotal =
    document.getElementById("cart-total");

  cartItems.innerHTML = "";

  if(cart.length === 0){

    cartItems.innerHTML = `
      <h3>Your cart is empty</h3>
    `;

  }

  let total = 0;

  cart.forEach((item, index) => {

    total += item.price * item.quantity;

    cartItems.innerHTML += `

      <div class="cart-item">

        <h4>${item.name}</h4>

        <p>
          $${item.price}
          × ${item.quantity}
        </p>

        <button
          onclick="removeItem(${index})"
        >
          Remove
        </button>

      </div>

    `;

  });

  cartCount.innerText = cart.length;

  cartTotal.innerText = total;

}

// ===============================
// REMOVE ITEM
// ===============================
function removeItem(index){

  cart.splice(index, 1);

  saveCart();

  updateCart();

}

// ===============================
// TOGGLE CART
// ===============================
function toggleCart(){

  document
    .getElementById("cart-panel")
    .classList.toggle("active");

}

// ===============================
// SAVE CART
// ===============================
function saveCart(){

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );

}

// ===============================
// WISHLIST
// ===============================
function addWishlist(id){

  const product =
    products.find(item => item.id === id);

  wishlist.push(product);

  showToastMessage(
    "Added to wishlist"
  );

}

// ===============================
// TOAST
// ===============================
function showToastMessage(message){

  const toast =
    document.getElementById("toast");

  toast.innerText = message;

  toast.classList.add("show");

  setTimeout(() => {

    toast.classList.remove("show");

  }, 2000);

}

// ===============================
// SCROLL
// ===============================
function scrollToProducts(){

  document
    .getElementById("products-section")
    .scrollIntoView({
      behavior: "smooth"
    });

}

// ===============================
// INITIAL LOAD
// ===============================
displayProducts(products);

updateCart();

// ===============================
// SHOPNOW ENTERPRISE - PHASE 1 UPGRADES
// (ADD-ON ONLY - NO CORE DELETION)
// ===============================

let isDarkMode = false;

let orders = JSON.parse(localStorage.getItem("orders")) || [];

let reviews = JSON.parse(localStorage.getItem("reviews")) || {};

// ===============================
// DARK MODE
// ===============================
function toggleDarkMode() {
  isDarkMode = !isDarkMode;
  
  document.body.classList.toggle("dark-mode");
  
  const checkbox = document.getElementById("darkToggle");
  if (checkbox) {
    checkbox.checked = isDarkMode;
  }
  
  localStorage.setItem("darkMode", isDarkMode);
}

// restore dark mode
window.onload = function() {
  if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark-mode");
    isDarkMode = true;
  }
  
  loadOrders();
  loadReviews();
};

// ===============================
// AUTH MODAL
// ===============================
function loginUser() {
  alert("Login simulated successfully");
  document.getElementById("auth-modal").style.display = "none";
}

function openAuthModal() {
  document.getElementById("auth-modal").style.display = "flex";
}

// ===============================
// USER DASHBOARD
// ===============================
function openUserDashboard() {
  document.getElementById("user-dashboard").style.display = "block";
}

function closeUserDashboard() {
  document.getElementById("user-dashboard").style.display = "none";
}

// ===============================
// ADMIN DASHBOARD
// ===============================
function openAdminDashboard() {
  document.getElementById("admin-dashboard").style.display = "block";
}

function closeAdminDashboard() {
  document.getElementById("admin-dashboard").style.display = "none";
}

// ===============================
// PAYMENT
// ===============================
function openPayment() {
  document.getElementById("payment-ui").style.display = "block";
}

function processPayment() {
  alert("Payment Successful!");
  
  const order = {
    id: Date.now(),
    total: document.getElementById("cart-total").innerText
  };
  
  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));
  
  updateOrderHistory();
}

// ===============================
// ORDER HISTORY
// ===============================
function loadOrders() {
  updateOrderHistory();
}

function updateOrderHistory() {
  const list = document.getElementById("order-history");
  
  if (!list) return;
  
  list.innerHTML = "";
  
  if (orders.length === 0) {
    list.innerHTML = "<p>No orders yet</p>";
    return;
  }
  
  orders.forEach(order => {
    list.innerHTML += `<p>Order #${order.id} - $${order.total}</p>`;
  });
}

// ===============================
// REVIEWS SYSTEM
// ===============================
function addReview() {
  const text = document.getElementById("reviewText").value;
  
  if (!text) return;
  
  const productId = 1; // simple demo
  
  if (!reviews[productId]) {
    reviews[productId] = [];
  }
  
  reviews[productId].push(text);
  
  localStorage.setItem("reviews", JSON.stringify(reviews));
  
  loadReviews();
}

function loadReviews() {
  const container = document.getElementById("reviewList");
  
  if (!container) return;
  
  container.innerHTML = "";
  
  const productId = 1;
  
  if (!reviews[productId]) return;
  
  reviews[productId].forEach(r => {
    container.innerHTML += `<p>⭐ ${r}</p>`;
  });
}

// ===============================
// ANALYTICS (SIMPLE CHART)
// ===============================
function drawChart() {
  const canvas = document.getElementById("salesChart");
  if (!canvas) return;
  
  const ctx = canvas.getContext("2d");
  
  ctx.fillStyle = "#2563eb";
  
  let data = [10, 20, 30, 40, 25];
  
  data.forEach((val, i) => {
    ctx.fillRect(i * 40, 100 - val, 20, val);
  });
}

drawChart();

// ===============================
// UI HELPERS
// ===============================
function closePayment() {
  document.getElementById("payment-ui").style.display = "none";
}
