// بيانات المنيو (تقدري تعدّليها براحتك)
const menuItems = [
  {
    id: 1,
    name: "برجر دبل تشيز",
    description: "لحم بقري، جبنة شيدر، خس، طماطم، صوص خاص.",
    price: 120,
    category: "burgers",
    popular: true,
    emoji: "🍔",
  },
  {
    id: 2,
    name: "برجر تشيكن كرسبي",
    description: "دجاج مقرمش، مايونيز، خس، خيار مخلل.",
    price: 110,
    category: "burgers",
    popular: true,
    emoji: "🍗",
  },
  {
    id: 3,
    name: "بيتزا مارجريتا",
    description: "جبنة موزاريلا، صوص طماطم، ريحان طازة.",
    price: 150,
    category: "pizzas",
    popular: true,
    emoji: "🍕",
  },
  {
    id: 4,
    name: "بيتزا سوبر سوبريم",
    description: "لحم، فلفل ألوان، زيتون، مشروم، جبنة.",
    price: 185,
    category: "pizzas",
    popular: false,
    emoji: "🍕",
  },
  {
    id: 5,
    name: "تشيز كيك فراولة",
    description: "قاعدة بسكويت مع كريم تشيز وصوص فراولة.",
    price: 85,
    category: "desserts",
    popular: true,
    emoji: "🍰",
  },
  {
    id: 6,
    name: "براونيز شوكولاتة",
    description: "كيك شوكولاتة غني مع قطع شوكولاتة داكنة.",
    price: 75,
    category: "desserts",
    popular: false,
    emoji: "🍫",
  },
  {
    id: 7,
    name: "مشروب موهيتو",
    description: "ليمون، نعناع، صودا، سكر بني مجروش.",
    price: 55,
    category: "drinks",
    popular: false,
    emoji: "🥤",
  },
  {
    id: 8,
    name: "عصير برتقال فريش",
    description: "برتقال طبيعي طازج بدون سكر مضاف.",
    price: 40,
    category: "drinks",
    popular: true,
    emoji: "🧃",
  },
];

let currentFilter = "all";
let currentSort = "popular";
let cart = [];

const menuContainer = document.getElementById("menuContainer");
const filterButtons = document.querySelectorAll(".filter-btn");
const sortSelect = document.getElementById("sortSelect");

const cartToggleBtn = document.getElementById("cartToggle");
const cartPanel = document.getElementById("cartPanel");
const cartCount = document.getElementById("cartCount");
const cartSmallCount = document.getElementById("cartSmallCount");
const cartItemsContainer = document.getElementById("cartItems");
const subtotalAmount = document.getElementById("subtotalAmount");
const serviceAmount = document.getElementById("serviceAmount");
const totalAmount = document.getElementById("totalAmount");
const clearCartBtn = document.getElementById("clearCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");

const orderModal = document.getElementById("orderModal");
const orderSummary = document.getElementById("orderSummary");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalDoneBtn = document.getElementById("modalDoneBtn");

function formatPrice(value) {
  return `${value.toFixed(0)} ج.م`;
}

function getFilteredAndSortedMenu() {
  let items = [...menuItems];

  if (currentFilter !== "all") {
    items = items.filter((item) => item.category === currentFilter);
  }

  if (currentSort === "popular") {
    items.sort((a, b) => Number(b.popular) - Number(a.popular));
  } else if (currentSort === "price-asc") {
    items.sort((a, b) => a.price - b.price);
  } else if (currentSort === "price-desc") {
    items.sort((a, b) => b.price - a.price);
  }

  return items;
}

function renderMenu() {
  const items = getFilteredAndSortedMenu();
  menuContainer.innerHTML = "";

  if (!items.length) {
    menuContainer.innerHTML =
      '<p class="text-sm text-slate-500">لا توجد منتجات في هذا القسم حالياً.</p>';
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className =
      "group relative flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/80 backdrop-blur p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition";

    card.innerHTML = `
      <div class="flex items-start justify-between gap-3">
        <div>
          <h3 class="text-sm font-semibold text-slate-900 mb-1">
            ${item.name}
          </h3>
          <p class="text-xs text-slate-500 line-clamp-2 mb-2">
            ${item.description}
          </p>
          <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
              ${item.emoji} ${item.category === "burgers"
        ? "ساندوتش"
        : item.category === "pizzas"
        ? "بيتزا"
        : item.category === "desserts"
        ? "حلو"
        : "مشروب"}
            </span>
            ${item.popular
        ? '<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-100">⭐ الأكثر طلبًا</span>'
        : ""
      }
          </div>
        </div>
        <div class="flex flex-col items-end gap-2">
          <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary-600 to-rose-400 text-white flex items-center justify-center text-xl shadow-inner">
            ${item.emoji}
          </div>
          <p class="text-xs font-semibold text-slate-900">
            ${formatPrice(item.price)}
          </p>
        </div>
      </div>

      <button
        data-id="${item.id}"
        class="add-to-cart-btn mt-1 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 text-white py-1.5 text-xs font-semibold hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
      >
        <span>إضافة للسلة</span>
        <span class="text-[11px] px-1.5 py-0.5 rounded-full bg-white/10">سعر: ${formatPrice(
        item.price
      )}</span>
      </button>
    `;

    menuContainer.appendChild(card);
  });

  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.getAttribute("data-id"));
      addToCart(id);
    });
  });
}

function addToCart(itemId) {
  const existing = cart.find((entry) => entry.id === itemId);
  if (existing) {
    existing.quantity += 1;
  } else {
    const item = menuItems.find((m) => m.id === itemId);
    if (!item) return;
    cart.push({ ...item, quantity: 1 });
  }
  renderCart();
}

function updateCartCount() {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = itemCount;
  cartSmallCount.textContent = itemCount
    ? `${itemCount} منتج${itemCount > 1 ? "ات" : ""}`
    : "0 منتج";
}

function calculateTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const service = subtotal * 0.05;
  const total = subtotal + service;
  return { subtotal, service, total };
}

function renderCart() {
  cartItemsContainer.innerHTML = "";

  if (!cart.length) {
    cartItemsContainer.innerHTML =
      '<p class="text-xs text-slate-400">السلة فاضية. ابدئي بإضافة وجبتك المفضلة.</p>';
  } else {
    cart.forEach((item) => {
      const row = document.createElement("div");
      row.className =
        "flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-2.5 py-2 text-xs";

      row.innerHTML = `
        <div class="flex items-center gap-2">
          <span class="text-lg">${item.emoji}</span>
          <div>
            <p class="font-semibold text-slate-900">${item.name}</p>
            <p class="text-[11px] text-slate-500">
              ${item.quantity} × ${formatPrice(item.price)}
            </p>
          </div>
        </div>
        <div class="flex flex-col items-end gap-1">
          <p class="text-xs font-semibold text-slate-900">
            ${formatPrice(item.price * item.quantity)}
          </p>
          <div class="flex items-center gap-1">
            <button
              class="change-qty-btn w-6 h-6 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center justify-center"
              data-id="${item.id}"
              data-action="minus"
            >
              -
            </button>
            <button
              class="change-qty-btn w-6 h-6 rounded-full bg-slate-900 text-white hover:bg-slate-800 flex items-center justify-center"
              data-id="${item.id}"
              data-action="plus"
            >
              +
            </button>
          </div>
        </div>
      `;

      cartItemsContainer.appendChild(row);
    });

    document.querySelectorAll(".change-qty-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.getAttribute("data-id"));
        const action = btn.getAttribute("data-action");
        changeQuantity(id, action);
      });
    });
  }

  updateCartCount();
  const { subtotal, service, total } = calculateTotals();
  subtotalAmount.textContent = formatPrice(subtotal);
  serviceAmount.textContent = formatPrice(service);
  totalAmount.textContent = formatPrice(total);

  const hasItems = cart.length > 0;
  clearCartBtn.disabled = !hasItems;
  checkoutBtn.disabled = !hasItems;
}

function changeQuantity(itemId, action) {
  const idx = cart.findIndex((item) => item.id === itemId);
  if (idx === -1) return;

  if (action === "plus") {
    cart[idx].quantity += 1;
  } else if (action === "minus") {
    cart[idx].quantity -= 1;
    if (cart[idx].quantity <= 0) {
      cart.splice(idx, 1);
    }
  }
  renderCart();
}

function clearCart() {
  cart = [];
  renderCart();
}

function toggleCartPanel() {
  if (window.innerWidth < 1024) {
    cartPanel.classList.toggle("fixed");
    cartPanel.classList.toggle("left-0");
    cartPanel.classList.toggle("right-0");
    cartPanel.classList.toggle("bottom-0");
    cartPanel.classList.toggle("rounded-none");
    cartPanel.classList.toggle("rounded-t-3xl");
    cartPanel.classList.toggle("shadow-2xl");
  } else {
    cartPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function openOrderModal() {
  const { subtotal, service, total } = calculateTotals();

  orderSummary.innerHTML = `
    <p class="mb-1 text-slate-700 font-semibold">ملخص الطلب:</p>
  `;

  cart.forEach((item) => {
    const line = document.createElement("p");
    line.className = "flex justify-between gap-2";
    line.innerHTML = `
      <span>${item.quantity} × ${item.name}</span>
      <span>${formatPrice(item.price * item.quantity)}</span>
    `;
    orderSummary.appendChild(line);
  });

  orderSummary.innerHTML += `
    <hr class="my-2 border-slate-200" />
    <p class="flex justify-between text-slate-600">
      <span>المجموع الفرعي</span>
      <span>${formatPrice(subtotal)}</span>
    </p>
    <p class="flex justify-between text-slate-600 text-[11px]">
      <span>خدمة (5%)</span>
      <span>${formatPrice(service)}</span>
    </p>
    <p class="flex justify-between font-bold text-slate-900 mt-1">
      <span>الإجمالي</span>
      <span>${formatPrice(total)}</span>
    </p>
  `;

  orderModal.classList.remove("hidden");
}

function closeOrderModal() {
  orderModal.classList.add("hidden");
  clearCart();
}

// Events
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      b.classList.remove("bg-slate-900", "text-white");
      b.classList.add("bg-slate-100", "text-slate-700");
    });

    btn.classList.add("bg-slate-900", "text-white");
    btn.classList.remove("bg-slate-100", "text-slate-700");

    currentFilter = btn.getAttribute("data-filter");
    renderMenu();
  });
});

sortSelect.addEventListener("change", () => {
  currentSort = sortSelect.value;
  renderMenu();
});

cartToggleBtn.addEventListener("click", toggleCartPanel);
clearCartBtn.addEventListener("click", clearCart);
checkoutBtn.addEventListener("click", openOrderModal);

closeModalBtn.addEventListener("click", closeOrderModal);
modalDoneBtn.addEventListener("click", closeOrderModal);
orderModal.addEventListener("click", (e) => {
  if (e.target === orderModal) {
    closeOrderModal();
  }
});

// أول تحميل
renderMenu();
renderCart();

