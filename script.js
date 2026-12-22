const FALLBACK_CATEGORIES = [
    { name: "อาหารจานเดียว", nameEn: "Rice Dishes", emoji: "🍛" },
    { name: "เมนูเส้น", nameEn: "Noodles", emoji: "🍜" },
    { name: "กับข้าว", nameEn: "Side Dishes", emoji: "🍲" },
    { name: "ของหวาน", nameEn: "Desserts", emoji: "🍨" },
    { name: "เครื่องดื่ม", nameEn: "Drinks", emoji: "🧋" }
];

const FALLBACK_FOODS = [
    { id: 1, name: "ข้าวกะเพราหมูสับ", nameEn: "Minced Pork Basil Rice", price: 55, category: "อาหารจานเดียว", emoji: "🍛", image: "", popular: true, options: [{ label: "เพิ่มข้าว", price: 10 }, { label: "เพิ่มหมูสับ", price: 15 }, { label: "ไข่ดาว", price: 10 }] },
    { id: 2, name: "ข้าวไข่เจียวหมูสับ", nameEn: "Minced Pork Omelette Rice", price: 45, category: "อาหารจานเดียว", emoji: "🍳", image: "", popular: true, options: [{ label: "เพิ่มข้าว", price: 10 }, { label: "เพิ่มหมูสับ", price: 15 }, { label: "เพิ่มไข่", price: 10 }] },
    { id: 3, name: "ข้าวผัดกุ้ง", nameEn: "Shrimp Fried Rice", price: 65, category: "อาหารจานเดียว", emoji: "🍤", image: "", popular: true, options: [{ label: "เพิ่มข้าว", price: 10 }, { label: "เพิ่มกุ้ง", price: 20 }, { label: "ไข่ดาว", price: 10 }] },
    { id: 4, name: "ผัดซีอิ๊วหมู", nameEn: "Pork Pad See Ew", price: 55, category: "เมนูเส้น", emoji: "🍜", image: "", popular: false, options: [{ label: "เพิ่มเส้น", price: 10 }, { label: "เพิ่มหมู", price: 15 }, { label: "เพิ่มผัก", price: 5 }] },
    { id: 5, name: "ราดหน้าหมู", nameEn: "Pork Rad Na", price: 55, category: "เมนูเส้น", emoji: "🥘", image: "", popular: false, options: [{ label: "เพิ่มเส้น", price: 10 }, { label: "เพิ่มหมู", price: 15 }, { label: "เพิ่มผัก", price: 5 }] },
    { id: 6, name: "ต้มยำกุ้ง", nameEn: "Tom Yum Shrimp", price: 85, category: "กับข้าว", emoji: "🍲", image: "", popular: true, options: [{ label: "เพิ่มกุ้ง", price: 25 }, { label: "เพิ่มเห็ด", price: 15 }] },
    { id: 7, name: "ผัดผักรวม", nameEn: "Stir-fried Mixed Vegetables", price: 50, category: "กับข้าว", emoji: "🥦", image: "", popular: false, options: [{ label: "เพิ่มผัก", price: 10 }, { label: "เพิ่มหมู", price: 15 }] },
    { id: 8, name: "ไอศกรีมวานิลลา", nameEn: "Vanilla Ice Cream", price: 35, category: "ของหวาน", emoji: "🍨", image: "", popular: false, options: [{ label: "เพิ่มท็อปปิ้ง", price: 10 }] },
    { id: 9, name: "ชาไทย", nameEn: "Thai Milk Tea", price: 30, category: "เครื่องดื่ม", emoji: "🧋", image: "", popular: true, options: [{ label: "เพิ่มไข่มุก", price: 10 }, { label: "หวานน้อย", price: 0 }] }
];

const translations = {
    th: {
        home: "หน้าแรก", popular: "เมนูยอดนิยม", menu: "เมนูอาหาร", about: "เกี่ยวกับเรา", reviews: "รีวิว",
        login: "เข้าสู่ระบบ", logout: "ออกจากระบบ", cart: "ตะกร้า", heroLine1: "หิวเมื่อไหร่", heroLine2: "ก็แวะมา",
        shopName: "ตามสั่งจานเด็ด", heroDescription: "อร่อยทุกจาน สดใหม่ทุกวัน เลือกเมนูที่ชอบ แล้วให้เราทำความอร่อยถึงมือคุณ",
        chooseMenu: "เลือกเมนูอาหาร", freshFood: "อร่อย สดใหม่ ทุกจาน", popularTitle: "เมนูยอดนิยม",
        seeAll: "ดูเมนูทั้งหมด →", menuTitle: "เมนูอาหารทั้งหมด", searchPlaceholder: "ค้นหาเมนูอาหาร...",
        sortDefault: "เรียงตามปกติ", sortLow: "ราคาน้อยไปมาก", sortHigh: "ราคามากไปน้อย",
        all: "ทั้งหมด", aboutTitle: "เรื่องราวของร้านตามสั่งจานเด็ด",
        aboutDescription: "เราอยากให้ทุกมื้ออาหารเป็นมื้อที่พิเศษ ด้วยวัตถุดิบสดใหม่ ปรุงอาหารอย่างใส่ใจ และมีเมนูหลากหลายให้เลือกในราคาที่เข้าถึงง่าย",
        openingHours: "เวลาเปิดให้บริการ", weekdays: "วันจันทร์ - วันศุกร์", weekends: "วันเสาร์ - วันอาทิตย์",
        reviewTitle: "เสียงจากลูกค้า", writeReview: "เขียนรีวิวของคุณ", yourName: "ชื่อของคุณ",
        reviewPlaceholder: "เขียนความคิดเห็น...", submitReview: "ส่งรีวิว", footerSlogan: "อร่อยทุกจาน ถูกใจทุกมื้อ",
        contactUs: "ติดต่อเรา", cartTitle: "ตะกร้าสินค้า", subtotal: "รวมสินค้า", shipping: "ค่าจัดส่ง",
        total: "ยอดรวม", checkout: "สั่งซื้อสินค้า", confirmOrder: "ยืนยันคำสั่งซื้อ",
        paymentTotal: "ยอดชำระทั้งหมด", recipientName: "ชื่อผู้รับสินค้า", phoneNumber: "เบอร์โทรศัพท์",
        deliveryAddress: "ที่อยู่จัดส่ง", confirmOrderButton: "ยืนยันการสั่งซื้อ", addToCart: "เพิ่มลงตะกร้า",
        emptyMenu: "ไม่พบเมนูอาหาร", emptyCart: "ยังไม่มีสินค้าในตะกร้า",
        emptyReviews: "ยังไม่มีรีวิว เป็นคนแรกที่รีวิวร้านของเรา!", reviewCount: "รีวิว",
        reviewSuccess: "ขอบคุณสำหรับรีวิวของคุณ!", emptyCartAlert: "กรุณาเลือกสินค้าใส่ตะกร้าก่อน",
        orderSuccess: "สั่งซื้อสำเร็จ! ขอบคุณที่ใช้บริการ", currency: "บาท"
    },
    en: {
        home: "Home", popular: "Popular", menu: "Menu", about: "About Us", reviews: "Reviews",
        login: "Login", logout: "Logout", cart: "Cart", heroLine1: "Feeling Hungry?", heroLine2: "Come and Enjoy",
        shopName: "Our Delicious Food", heroDescription: "Fresh and delicious food every day. Choose your favorite dishes and enjoy every meal.",
        chooseMenu: "Explore Menu", freshFood: "Fresh and Delicious", popularTitle: "Popular Dishes",
        seeAll: "See All Menu →", menuTitle: "Our Menu", searchPlaceholder: "Search for food...",
        sortDefault: "Default Order", sortLow: "Price: Low to High", sortHigh: "Price: High to Low",
        all: "All", aboutTitle: "About Tam Sang Jarn Ded",
        aboutDescription: "We want every meal to be special with fresh ingredients, carefully prepared food, and a variety of delicious dishes at affordable prices.",
        openingHours: "Opening Hours", weekdays: "Monday - Friday", weekends: "Saturday - Sunday",
        reviewTitle: "Customer Reviews", writeReview: "Write Your Review", yourName: "Your Name",
        reviewPlaceholder: "Write your comment...", submitReview: "Submit Review", footerSlogan: "Delicious Food for Every Meal",
        contactUs: "Contact Us", cartTitle: "Shopping Cart", subtotal: "Subtotal", shipping: "Delivery Fee",
        total: "Total", checkout: "Checkout", confirmOrder: "Confirm Your Order",
        paymentTotal: "Total Payment", recipientName: "Recipient Name", phoneNumber: "Phone Number",
        deliveryAddress: "Delivery Address", confirmOrderButton: "Confirm Order", addToCart: "Add to Cart",
        emptyMenu: "No food found", emptyCart: "Your cart is empty",
        emptyReviews: "No reviews yet. Be the first to review!", reviewCount: "reviews",
        reviewSuccess: "Thank you for your review!", emptyCartAlert: "Please add items to your cart first.",
        orderSuccess: "Order successful! Thank you for choosing us.", currency: "THB"
    }
};

const API_BASE = (window.APP_CONFIG?.API_BASE_URL || "").replace(/\/$/, "");
const SHIPPING_FEE = 20;

function readStoredJSON(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (error) {
        console.warn(`Ignoring invalid local data: ${key}`, error);
        localStorage.removeItem(key);
        return fallback;
    }
}

function normalizeCart(items) {
    if (!Array.isArray(items)) return [];
    return items.map(item => ({
        id: Number(item?.id),
        quantity: Math.min(99, Math.max(1, Math.floor(Number(item?.quantity) || 1))),
        selectedOptions: Array.isArray(item?.selectedOptions) ? item.selectedOptions
            .filter(option => option && typeof option.label === "string")
            .map(option => ({ label: option.label.slice(0, 80), price: Math.max(0, Number(option.price) || 0) })) : [],
        note: String(item?.note || "").slice(0, 300)
    })).filter(item => Number.isSafeInteger(item.id) && item.id > 0);
}

let categories = [...FALLBACK_CATEGORIES];
let foods = [...FALLBACK_FOODS];
let cart = normalizeCart(readStoredJSON("tamSangCart", []));
let reviews = readStoredJSON("tamSangReviews", []);
if (!Array.isArray(reviews)) reviews = [];
let currentLanguage = localStorage.getItem("tamSangLanguage") || "th";
let selectedCategory = "ทั้งหมด";
let authToken = localStorage.getItem("tamSangToken") || "";
let currentUser = readStoredJSON("tamSangUser", null);
let pendingFoodImage = "";
let authMode = "login";
let activeOptionFood = null;
let activeOptionQty = 1;
let editingCartIndex = null;

const t = key => translations[currentLanguage][key] || key;
const saveCart = () => localStorage.setItem("tamSangCart", JSON.stringify(normalizeCart(cart)));
const saveReviews = () => localStorage.setItem("tamSangReviews", JSON.stringify(reviews));
const formatPrice = price => `${price} ${t("currency")}`;
const getFoodName = food => (currentLanguage === "en" && food.nameEn ? food.nameEn : food.name);
const authHeaders = () => ({
    "Content-Type": "application/json",
    ...(authToken ? { Authorization: `Bearer ${authToken}` } : {})
});

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[char]));
}

function parseOptionsText(text) {
    return String(text || "")
        .split("\n")
        .map(line => line.trim())
        .filter(Boolean)
        .map(line => {
            const [label, price] = line.split(":");
            return { label: (label || "").trim(), price: Math.max(0, Number(price || 0)) };
        })
        .filter(item => item.label);
}

function getItemUnitPrice(food, item) {
    const available = Array.isArray(food.options) ? food.options : [];
    const extra = (item.selectedOptions || []).reduce((sum, selected) => {
        const trustedOption = available.find(option => option.label === selected.label);
        return sum + (trustedOption ? Number(trustedOption.price) || 0 : 0);
    }, 0);
    return Number(food.price || 0) + extra;
}

function updateAccountButton() {
    const btn = document.getElementById("accountBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    if (!currentUser) {
        btn.textContent = t("login");
        logoutBtn.style.display = "none";
        return;
    }
    btn.textContent = currentUser.role === "admin" ? `Admin: ${currentUser.name}` : currentUser.name;
    logoutBtn.textContent = t("logout");
    logoutBtn.style.display = "inline-flex";
}

function logoutUser() {
    authToken = "";
    currentUser = null;
    localStorage.removeItem("tamSangToken");
    localStorage.removeItem("tamSangUser");
    document.getElementById("adminModal").classList.remove("show");
    updateAccountButton();
    renderFoods();
    renderPopular();
}

function fileToCompressedDataURL(file, maxSize = 600) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const img = new Image();
            img.onload = () => {
                const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
                const canvas = document.createElement("canvas");
                canvas.width = Math.round(img.width * scale);
                canvas.height = Math.round(img.height * scale);
                canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
                resolve(canvas.toDataURL("image/jpeg", 0.8));
            };
            img.onerror = reject;
            img.src = reader.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function renderFoodMedia(food) {
    if (food.image && /^(https?:\/\/|data:image\/(png|jpeg|webp);base64,)/i.test(food.image)) {
        return `<div class="food-image"><img loading="lazy" src="${escapeHTML(food.image)}" alt="${escapeHTML(getFoodName(food))}" style="width:100%;height:100%;object-fit:cover;"></div>`;
    }
    return `<div class="food-image">${escapeHTML(food.emoji || "🍽️")}</div>`;
}

function renderCategoryButtons() {
    const list = document.querySelector(".category-list");
    if (!list) return;
    list.innerHTML = [
        `<button class="category-btn ${selectedCategory === "ทั้งหมด" ? "active" : ""}" data-category="ทั้งหมด">${t("all")}</button>`,
        ...categories.map(c => `<button class="category-btn ${selectedCategory === c.name ? "active" : ""}" data-category="${escapeHTML(c.name)}">${escapeHTML(c.name)}</button>`)
    ].join("");
}

function renderFoodGrid(targetId, list) {
    const grid = document.getElementById(targetId);
    if (!list.length) {
        grid.innerHTML = `<p class="empty-message">${t("emptyMenu")}</p>`;
        return;
    }
    const isAdmin = currentUser?.role === "admin";
    grid.innerHTML = list.map(food => `
        <div class="food-card">
            ${renderFoodMedia(food)}
            <div class="food-info">
                <h3>${escapeHTML(getFoodName(food))}</h3>
                <p>${escapeHTML(food.category)}</p>
                <div class="food-bottom">
                    <span class="food-price">${formatPrice(food.price)}</span>
                    <div class="d-flex gap-1 flex-wrap">
                        ${isAdmin ? `<button type="button" class="cart-button" data-quick-edit="${food.id}">แก้ไข</button>` : ""}
                        <button type="button" class="add-button" data-open-option="${food.id}">${t("addToCart")}</button>
                    </div>
                </div>
            </div>
        </div>
    `).join("");
}

function renderFoods() {
    const searchText = document.getElementById("searchInput").value.toLowerCase();
    const sortType = document.getElementById("sortSelect").value;
    let filtered = foods.filter(food =>
        (selectedCategory === "ทั้งหมด" || food.category === selectedCategory) &&
        ((food.name || "").toLowerCase().includes(searchText) || (food.nameEn || "").toLowerCase().includes(searchText))
    );
    if (sortType === "low") filtered.sort((a, b) => a.price - b.price);
    if (sortType === "high") filtered.sort((a, b) => b.price - a.price);
    renderFoodGrid("menuGrid", filtered);
}

function renderPopular() {
    renderFoodGrid("popularGrid", foods.filter(food => food.popular));
}

function renderCart() {
    const cartItems = document.getElementById("cartItems");
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => {
        const food = foods.find(p => p.id === item.id);
        return sum + (food ? getItemUnitPrice(food, item) * item.quantity : 0);
    }, 0);
    const shipping = count > 0 ? SHIPPING_FEE : 0;
    const total = subtotal + shipping;

    document.getElementById("cartCount").textContent = count;
    cartItems.innerHTML = count === 0
        ? `<p class="empty-message">${t("emptyCart")}</p>`
        : cart.map((item, idx) => {
            const food = foods.find(p => p.id === item.id);
            if (!food) return "";
            const optText = (item.selectedOptions || []).map(o => `+${o.label} (${o.price})`).join(", ");
            return `
                <div class="cart-item">
                    <div>
                        <h4>${escapeHTML(getFoodName(food))}</h4>
                        <p>${formatPrice(getItemUnitPrice(food, item))}</p>
                        ${optText ? `<small style="color:#666;">${escapeHTML(optText)}</small>` : ""}
                        ${item.note ? `<div><small style="color:#888;">หมายเหตุ: ${escapeHTML(item.note)}</small></div>` : ""}
                        <button type="button" class="cart-button mt-1" data-edit-cart="${idx}">แก้ไขตัวเลือก</button>
                    </div>
                    <div class="quantity-control">
                        <button data-cart-qty="${idx}" data-amount="-1">-</button>
                        <span>${item.quantity}</span>
                        <button data-cart-qty="${idx}" data-amount="1">+</button>
                    </div>
                </div>
            `;
        }).join("");

    document.getElementById("cartSubtotal").textContent = formatPrice(subtotal);
    document.getElementById("shippingPrice").textContent = formatPrice(shipping);
    document.getElementById("cartTotal").textContent = formatPrice(total);
    document.getElementById("checkoutTotal").textContent = formatPrice(total);
}

function renderReviews() {
    const reviewList = document.getElementById("reviewList");
    const averageRating = document.getElementById("averageRating");
    const reviewCount = document.getElementById("reviewCount");

    if (!reviews.length) {
        averageRating.textContent = "0.0";
        reviewCount.textContent = `0 ${t("reviewCount")}`;
        reviewList.innerHTML = `<p class="empty-message">${t("emptyReviews")}</p>`;
        return;
    }

    const avg = reviews.reduce((sum, r) => sum + Number(r.rating), 0) / reviews.length;
    averageRating.textContent = avg.toFixed(1);
    reviewCount.textContent = `${reviews.length} ${t("reviewCount")}`;
    reviewList.innerHTML = reviews.map(r => `
        <div class="review-card">
            <h4>${escapeHTML(r.name)}</h4>
            <div class="review-stars">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</div>
            <p>${escapeHTML(r.message)}</p>
        </div>
    `).join("");
}

function renderAdminPanel() {
    if (currentUser?.role !== "admin") return;
    const catSelect = document.getElementById("foodCategorySelect");
    catSelect.innerHTML = categories.map(c => `<option value="${escapeHTML(c.name)}">${escapeHTML(c.name)}</option>`).join("");

    document.getElementById("adminCategoryList").innerHTML = categories.map(c => `
        <span class="cart-button" style="display:inline-flex;align-items:center;gap:6px;">
            ${escapeHTML(c.emoji || "")} ${escapeHTML(c.name)}
            <button type="button" data-del-cat="${c._id || ""}" style="border:none;background:none;color:#c0392b;">✕</button>
        </span>
    `).join("");

    document.getElementById("adminFoodList").innerHTML = foods.map(f => `
        <div style="display:flex;justify-content:space-between;align-items:center;border:1px solid #eee;padding:8px 12px;border-radius:8px;gap:8px;">
            <div><strong>${escapeHTML(f.name)}</strong> (${escapeHTML(f.category)}) — ${f.price} บาท</div>
            <div style="display:flex;gap:6px;">
                <button type="button" class="cart-button" data-edit-food="${f.id}">แก้ไข</button>
                <button type="button" class="cart-button" data-del-food="${f.id}">ลบ</button>
            </div>
        </div>
    `).join("");
}

function openOptionModal(food, cartIndex = null) {
    activeOptionFood = food;
    editingCartIndex = cartIndex;
    const existing = cartIndex !== null ? cart[cartIndex] : null;
    activeOptionQty = existing ? existing.quantity : 1;

    document.getElementById("optionFoodName").textContent = getFoodName(food);
    document.getElementById("optionBasePrice").textContent = `ราคาเริ่มต้น ${formatPrice(food.price)}`;
    document.getElementById("optQtyValue").textContent = activeOptionQty;
    document.getElementById("optionNote").value = existing?.note || "";

    const opts = Array.isArray(food.options) && food.options.length
        ? food.options
        : [
            { label: "เพิ่มข้าว", price: 10 },
            { label: "เพิ่มเนื้อ", price: 15 },
            { label: "เพิ่มผัก", price: 5 }
        ];
    const selectedLabels = new Set((existing?.selectedOptions || []).map(o => o.label));

    document.getElementById("optionChoicesList").innerHTML = opts.map(opt => `
        <label class="d-flex justify-content-between align-items-center border rounded p-2">
            <span>
                <input type="checkbox" class="form-check-input me-2 option-check" data-label="${escapeHTML(opt.label)}" data-price="${opt.price}" ${selectedLabels.has(opt.label) ? "checked" : ""}>
                ${escapeHTML(opt.label)}
            </span>
            <strong>+${opt.price} บาท</strong>
        </label>
    `).join("");

    document.getElementById("confirmOptionBtn").textContent = cartIndex !== null ? "บันทึกการแก้ไข" : "เพิ่มลงตะกร้า";
    document.getElementById("optionModal").classList.add("show");
}

function fillAdminFoodForm(food) {
    renderAdminPanel();
    document.getElementById("editFoodId").value = food.id;
    document.getElementById("foodName").value = food.name;
    document.getElementById("foodNameEn").value = food.nameEn || "";
    document.getElementById("foodPrice").value = food.price;
    document.getElementById("foodCategorySelect").value = food.category;
    document.getElementById("foodEmoji").value = food.emoji || "🍽️";
    document.getElementById("foodPopular").checked = Boolean(food.popular);
    document.getElementById("foodOptionsText").value = (food.options || []).map(o => `${o.label}:${o.price}`).join("\n");
    pendingFoodImage = "";
    document.getElementById("adminModal").classList.add("show");
}

function changeLanguage(language) {
    if (!translations[language]) language = "th";
    currentLanguage = language;
    localStorage.setItem("tamSangLanguage", language);
    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.dataset.i18n;
        if (translations[language][key]) el.textContent = translations[language][key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        el.placeholder = translations[language][el.dataset.i18nPlaceholder];
    });

    updateAccountButton();
    renderCategoryButtons();
    renderFoods();
    renderPopular();
    renderCart();
    renderReviews();
}

async function fetchRemoteData() {
    if (!API_BASE) return;
    try {
        const [catRes, foodsRes, reviewsRes] = await Promise.all([
            fetch(`${API_BASE}/api/categories`),
            fetch(`${API_BASE}/api/foods`),
            fetch(`${API_BASE}/api/reviews`)
        ]);
        if (catRes.ok) {
            const dbCats = await catRes.json();
            if (Array.isArray(dbCats) && dbCats.length > 0) categories = dbCats;
        }
        if (foodsRes.ok) {
            const dbFoods = await foodsRes.json();
            if (Array.isArray(dbFoods) && dbFoods.length > 0) foods = dbFoods;
        }
        if (reviewsRes.ok) {
            const dbReviews = await reviewsRes.json();
            if (Array.isArray(dbReviews)) {
                reviews = dbReviews;
                saveReviews();
            }
        }
    } catch (err) {
        console.warn("API unavailable, using fallback/local data:", err.message);
    }
    changeLanguage(currentLanguage);
    renderAdminPanel();
}

function setAuthMode(mode) {
    authMode = mode;
    document.getElementById("authTitle").textContent = mode === "login" ? "เข้าสู่ระบบ" : "สมัครสมาชิก";
    document.getElementById("authSubmit").textContent = mode === "login" ? "เข้าสู่ระบบ" : "สมัครสมาชิก";
    const nameInput = document.getElementById("authName");
    nameInput.classList.toggle("d-none", mode !== "register");
    nameInput.required = false;
    document.getElementById("tabLogin").classList.toggle("active", mode === "login");
    document.getElementById("tabRegister").classList.toggle("active", mode === "register");
}

document.getElementById("languageSelect").addEventListener("change", e => changeLanguage(e.target.value));
document.getElementById("searchInput").addEventListener("input", renderFoods);
document.getElementById("sortSelect").addEventListener("change", renderFoods);
document.getElementById("logoutBtn").addEventListener("click", logoutUser);

document.addEventListener("click", e => {
    const catBtn = e.target.closest(".category-list .category-btn");
    if (catBtn) {
        document.querySelector(".category-list .category-btn.active")?.classList.remove("active");
        catBtn.classList.add("active");
        selectedCategory = catBtn.dataset.category;
        renderFoods();
    }
    const optBtn = e.target.closest("[data-open-option]");
    if (optBtn) {
        const food = foods.find(f => f.id === Number(optBtn.dataset.openOption));
        if (food) openOptionModal(food);
    }
    const quickEditBtn = e.target.closest("[data-quick-edit]");
    if (quickEditBtn) {
        const food = foods.find(f => f.id === Number(quickEditBtn.dataset.quickEdit));
        if (food) fillAdminFoodForm(food);
    }
    const editCartBtn = e.target.closest("[data-edit-cart]");
    if (editCartBtn) {
        const idx = Number(editCartBtn.dataset.editCart);
        const item = cart[idx];
        const food = item && foods.find(f => f.id === item.id);
        if (food) openOptionModal(food, idx);
    }
    const qtyBtn = e.target.closest("[data-cart-qty]");
    if (qtyBtn) {
        const idx = Number(qtyBtn.dataset.cartQty);
        const item = cart[idx];
        if (!item) return;
        item.quantity += Number(qtyBtn.dataset.amount);
        if (item.quantity <= 0) cart.splice(idx, 1);
        saveCart();
        renderCart();
    }
});

document.getElementById("cartButton").addEventListener("click", () => {
    renderCart();
    document.getElementById("cartOverlay").classList.add("show");
});
document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (!cart.length) return alert(t("emptyCartAlert"));
    window.location.href = "order.html";
});
document.getElementById("closeCart").addEventListener("click", () => document.getElementById("cartOverlay").classList.remove("show"));
document.getElementById("cartOverlay").addEventListener("click", e => {
    if (e.target.id === "cartOverlay") e.currentTarget.classList.remove("show");
});
document.getElementById("closeCheckout").addEventListener("click", () => document.getElementById("checkoutModal").classList.remove("show"));
document.getElementById("checkoutModal").addEventListener("click", e => {
    if (e.target.id === "checkoutModal") e.currentTarget.classList.remove("show");
});

document.getElementById("closeOption").addEventListener("click", () => document.getElementById("optionModal").classList.remove("show"));
document.getElementById("optQtyMinus").addEventListener("click", () => {
    activeOptionQty = Math.max(1, activeOptionQty - 1);
    document.getElementById("optQtyValue").textContent = activeOptionQty;
});
document.getElementById("optQtyPlus").addEventListener("click", () => {
    activeOptionQty += 1;
    document.getElementById("optQtyValue").textContent = activeOptionQty;
});
document.getElementById("confirmOptionBtn").addEventListener("click", () => {
    if (!activeOptionFood) return;
    const selectedOptions = [...document.querySelectorAll(".option-check:checked")].map(el => ({
        label: el.dataset.label,
        price: Number(el.dataset.price || 0)
    }));
    const note = document.getElementById("optionNote").value.trim();
    const itemData = { id: activeOptionFood.id, quantity: activeOptionQty, selectedOptions, note };
    if (editingCartIndex !== null) cart[editingCartIndex] = itemData;
    else cart.push(itemData);
    saveCart();
    renderCart();
    document.getElementById("optionModal").classList.remove("show");
});

document.getElementById("checkoutForm").addEventListener("submit", e => {
    e.preventDefault();
    if (!cart.length) return;
    alert(t("orderSuccess"));
    cart = [];
    saveCart();
    renderCart();
    e.target.reset();
    document.getElementById("checkoutModal").classList.remove("show");
});

document.getElementById("reviewForm").addEventListener("submit", async e => {
    e.preventDefault();
    const payload = {
        name: document.getElementById("reviewName").value.trim(),
        rating: Number(document.getElementById("reviewRating").value),
        message: document.getElementById("reviewMessage").value.trim()
    };
    if (!payload.name || !payload.message || payload.rating < 1 || payload.rating > 5) return;

    try {
        if (API_BASE) {
            const res = await fetch(`${API_BASE}/api/reviews`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });
            if (!res.ok) throw new Error("Submit failed");
            await fetchRemoteData();
        } else {
            reviews.unshift(payload);
            saveReviews();
            renderReviews();
        }
        e.target.reset();
        alert(t("reviewSuccess"));
    } catch (err) {
        alert("บันทึกรีวิวไม่สำเร็จ: " + err.message);
    }
});

document.getElementById("accountBtn").addEventListener("click", () => {
    if (currentUser?.role === "admin") {
        renderAdminPanel();
        document.getElementById("adminModal").classList.add("show");
        return;
    }
    if (currentUser) {
        logoutUser();
        return;
    }
    document.getElementById("authModal").classList.add("show");
});

document.getElementById("closeAuth").addEventListener("click", () => document.getElementById("authModal").classList.remove("show"));
document.getElementById("closeAdmin").addEventListener("click", () => document.getElementById("adminModal").classList.remove("show"));
document.getElementById("tabLogin").addEventListener("click", () => setAuthMode("login"));
document.getElementById("tabRegister").addEventListener("click", () => setAuthMode("register"));

document.getElementById("authForm").addEventListener("submit", async e => {
    e.preventDefault();
    if (!API_BASE) return alert("กรุณาตั้งค่า API_BASE_URL ใน config.js ก่อน");
    const endpoint = authMode === "login" ? "/api/auth/login" : "/api/auth/register";
    const body = {
        username: document.getElementById("authUsername").value.trim(),
        password: document.getElementById("authPassword").value,
        ...(authMode === "register" ? { name: document.getElementById("authName").value.trim() } : {})
    };
    const res = await fetch(`${API_BASE}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message || "ไม่สำเร็จ");
    authToken = data.token;
    currentUser = data.user;
    localStorage.setItem("tamSangToken", authToken);
    localStorage.setItem("tamSangUser", JSON.stringify(currentUser));
    document.getElementById("authModal").classList.remove("show");
    updateAccountButton();
    renderFoods();
    renderPopular();
    if (currentUser.role === "admin") {
        renderAdminPanel();
        document.getElementById("adminModal").classList.add("show");
    }
});

document.getElementById("addCategoryBtn").addEventListener("click", async () => {
    const name = document.getElementById("newCatName").value.trim();
    const emoji = document.getElementById("newCatEmoji").value.trim() || "🍽️";
    if (!name) return;
    const res = await fetch(`${API_BASE}/api/categories`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ name, emoji })
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message || "เพิ่มหมวดหมู่ไม่สำเร็จ");
    document.getElementById("newCatName").value = "";
    await fetchRemoteData();
});

document.getElementById("foodImageFile").addEventListener("change", async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    pendingFoodImage = await fileToCompressedDataURL(file);
});

document.getElementById("foodAdminForm").addEventListener("submit", async e => {
    e.preventDefault();
    const editId = document.getElementById("editFoodId").value;
    const payload = {
        name: document.getElementById("foodName").value.trim(),
        nameEn: document.getElementById("foodNameEn").value.trim(),
        price: Number(document.getElementById("foodPrice").value),
        category: document.getElementById("foodCategorySelect").value,
        emoji: document.getElementById("foodEmoji").value.trim() || "🍽️",
        popular: document.getElementById("foodPopular").checked,
        options: parseOptionsText(document.getElementById("foodOptionsText").value),
        ...(pendingFoodImage ? { image: pendingFoodImage } : {})
    };
    const url = editId ? `${API_BASE}/api/foods/${editId}` : `${API_BASE}/api/foods`;
    const method = editId ? "PUT" : "POST";
    const res = await fetch(url, { method, headers: authHeaders(), body: JSON.stringify(payload) });
    const data = await res.json();
    if (!res.ok) return alert(data.message || "บันทึกสินค้าไม่สำเร็จ");
    document.getElementById("resetFoodFormBtn").click();
    await fetchRemoteData();
});

document.getElementById("resetFoodFormBtn").addEventListener("click", () => {
    document.getElementById("editFoodId").value = "";
    document.getElementById("foodAdminForm").reset();
    document.getElementById("foodOptionsText").value = "";
    pendingFoodImage = "";
});

document.getElementById("adminModal").addEventListener("click", async e => {
    const delCat = e.target.dataset.delCat;
    if (delCat && confirm("ลบหมวดหมู่นี้?")) {
        await fetch(`${API_BASE}/api/categories/${delCat}`, { method: "DELETE", headers: authHeaders() });
        await fetchRemoteData();
    }
    const delFood = e.target.dataset.delFood;
    if (delFood && confirm("ลบสินค้านี้?")) {
        await fetch(`${API_BASE}/api/foods/${delFood}`, { method: "DELETE", headers: authHeaders() });
        await fetchRemoteData();
    }
    const editFoodId = e.target.dataset.editFood;
    if (editFoodId) {
        const food = foods.find(f => String(f.id) === String(editFoodId));
        if (food) fillAdminFoodForm(food);
    }
});

document.querySelectorAll("#mainNav a").forEach(a => a.addEventListener("click", () => {
    const nav = document.getElementById("mainNav");
    if (nav.classList.contains("show")) nav.classList.remove("show");
}));
document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        document.getElementById("cartOverlay").classList.remove("show");
        document.getElementById("checkoutModal").classList.remove("show");
        document.getElementById("authModal").classList.remove("show");
        document.getElementById("optionModal").classList.remove("show");
        document.getElementById("adminModal").classList.remove("show");
    }
});

document.getElementById("languageSelect").value = translations[currentLanguage] ? currentLanguage : "th";
changeLanguage(currentLanguage);
fetchRemoteData();