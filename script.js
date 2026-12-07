
const products = [
  {
    id: 1, name: "Zebra Premium jalyuzi", category: "zebra",
    price: 350000, description: "Zamonaviy ikki qatlamli zebra jalyuzi.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 2, name: "Oq rulonli jalyuzi", category: "roller",
    price: 280000, description: "Minimalistik dizayn va qulay boshqaruv.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 3, name: "Vertikal jalyuzi", category: "vertical",
    price: 320000, description: "Ofis va katta derazalar uchun.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 4, name: "Yog‘och jalyuzi", category: "wood",
    price: 550000, description: "Tabiiy yog‘och ko‘rinishidagi jalyuzi.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 5, name: "Rim jalyuzi", category: "roman",
    price: 420000, description: "Xonaga nafis ko‘rinish beruvchi model.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 6, name: "Blackout rulon jalyuzi", category: "roller",
    price: 390000, description: "Quyosh nurini to‘sishga yordam beradi.",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 7, name: "Kulrang Zebra", category: "zebra",
    price: 370000, description: "Zamonaviy kulrang rangdagi model.",
    image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 8, name: "Bambuk jalyuzi", category: "wood",
    price: 490000, description: "Tabiiy uslubni yoqtiruvchilar uchun.",
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 9, name: "Bej rang vertikal", category: "vertical",
    price: 330000, description: "Uy va ofis interyeri uchun mos.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=85"
  }
];

let cart = [];

const productsGrid = document.getElementById("productsGrid");
const cartCount = document.getElementById("cartCount");

function formatPrice(price) {
  return price.toLocaleString("uz-UZ") + " so‘m";
}

function renderProducts(category = "all") {
  const filtered = category === "all"
    ? products
    : products.filter(product => product.category === category);

  productsGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}"
          onerror="this.src='https://placehold.co/700x500/e9e5de/333?text=Jalyuzi+rasmi'">
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="price">${formatPrice(product.price)}</div>
        <button class="add-btn" onclick="addToCart(${product.id})">
          Savatchaga qo‘shish
        </button>
      </div>
    </article>
  `).join("");
}

renderProducts();

// Kategoriyalar
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    renderProducts(button.dataset.category);
  });
});

// Savatcha
function addToCart(id) {
  const product = products.find(item => item.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
  alert(product.name + " savatchaga qo‘shildi!");
}

function updateCart() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartItems = document.getElementById("cartItems");

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Savatchangiz hozircha bo‘sh.</p>";
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-row">
        <span>${item.name} × ${item.quantity}</span>
        <strong>${formatPrice(item.price * item.quantity)}</strong>
        <button onclick="removeFromCart(${item.id})">O‘chirish</button>
      </div>
    `).join("");
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  document.getElementById("cartTotal").textContent =
    "Jami: " + formatPrice(total);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// Modal oynalar
function openModal(id) {
  document.getElementById(id).classList.add("show");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("show");
}

document.getElementById("loginBtn").onclick = () => openModal("loginModal");
document.getElementById("cartBtn").onclick = () => {
  updateCart();
  openModal("cartModal");
};

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => closeModal(button.dataset.close));
});

document.querySelectorAll(".modal").forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) modal.classList.remove("show");
  });
});

// Ro‘yxatdan o‘tish
document.getElementById("registerBtn").onclick = () => {
  const name = document.getElementById("userName").value.trim();
  const phone = document.getElementById("userPhone").value.trim();
  const message = document.getElementById("registerMessage");

  if (!name || !phone) {
    message.textContent = "Iltimos, barcha maydonlarni to‘ldiring.";
    return;
  }

  message.textContent = "Rahmat, " + name + "! Ma’lumotlaringiz qabul qilindi.";
};

// Buyurtma berish
document.getElementById("checkoutBtn").onclick = () => {
  if (cart.length === 0) {
    alert("Avval savatchaga mahsulot qo‘shing!");
    return;
  }

  closeModal("cartModal");
  openModal("orderModal");
};

document.getElementById("sendOrderBtn").onclick = () => {
  const name = document.getElementById("orderName").value.trim();
  const phone = document.getElementById("orderPhone").value.trim();
  const address = document.getElementById("orderAddress").value.trim();
  const note = document.getElementById("orderNote").value.trim();
  const message = document.getElementById("orderMessage");

  if (!name || !phone || !address) {
    message.textContent = "Ism, telefon va manzilni kiriting.";
    return;
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const order = {
    name,
    phone,
    address,
    note,
    products: cart,
    total,
    date: new Date().toISOString()
  };

  const savedOrders = JSON.parse(
    localStorage.getItem("jalyuziOrders") || "[]"
  );

  savedOrders.push(order);
  localStorage.setItem("jalyuziOrders", JSON.stringify(savedOrders));

  message.textContent =
    "Buyurtmangiz ushbu brauzerda saqlandi. Tez orada siz bilan bog‘lanamiz.";

  cart = [];
  updateCart();

  setTimeout(() => {
    closeModal("orderModal");
    message.textContent = "";
  }, 3000);
};

// Tun va kun rejimi
document.getElementById("themeBtn").onclick = () => {
  document.body.classList.toggle("dark");

  const dark = document.body.classList.contains("dark");
  document.getElementById("themeBtn").textContent = dark ? "☀️" : "🌙";

  localStorage.setItem("jalyuziTheme", dark ? "dark" : "light");
};

if (localStorage.getItem("jalyuziTheme") === "dark") {
  document.body.classList.add("dark");
  document.getElementById("themeBtn").textContent = "☀️";
}

// Mobil menyu
document.getElementById("menuBtn").onclick = () => {
  document.getElementById("navbar").classList.toggle("open");
};

document.querySelectorAll("#navbar a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navbar").classList.remove("open");
  });
});

// Carousel
const slides = document.querySelector(".slides");
const slideImages = slides.querySelectorAll("img");
const dotsContainer = document.getElementById("dots");

let currentSlide = 0;

slideImages.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.className = "dot" + (index === 0 ? " active" : "");
  dot.addEventListener("click", () => showSlide(index));
  dotsContainer.appendChild(dot);
});

function showSlide(index) {
  currentSlide = (index + slideImages.length) % slideImages.length;
  slides.style.transform = `translateX(-${currentSlide * 100}%)`;

  document.querySelectorAll(".dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });
}

document.getElementById("prevBtn").onclick = () =>
  showSlide(currentSlide - 1);

document.getElementById("nextBtn").onclick = () =>
  showSlide(currentSlide + 1);

setInterval(() => showSlide(currentSlide + 1), 5000);

updateCart();
