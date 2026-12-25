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
let currentLanguage = ["th", "en"].includes(localStorage.getItem("tamSangLanguage"))
    ? localStorage.getItem("tamSangLanguage")
    : "th";
let selectedCategory = "ทั้งหมด";
let authToken = localStorage.getItem("tamSangToken") || "";
let currentUser = authToken ? readStoredJSON("tamSangUser", null) : null;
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


function renderFoodOptionEditor(options = []) {
    const editor = document.getElementById("foodOptionsEditor");
    if (!editor) return;
    editor.innerHTML = options.map((option, index) => `
        <div class="food-option-row">
            <label class="food-option-toggle"><input type="checkbox" class="food-option-enabled" checked aria-label="เปิดใช้ตัวเลือกนี้"><span></span></label>
            <input class="food-option-label" type="text" maxlength="80" placeholder="ชื่อตัวเลือก เช่น เพิ่มไข่มุก" value="${escapeHTML(option.label || "")}">
            <div class="food-option-price-wrap"><input class="food-option-price" type="number" min="0" max="100000" step="1" value="${Math.max(0, Number(option.price) || 0)}"><span>บาท</span></div>
            <button type="button" class="food-option-remove" aria-label="ลบตัวเลือก" title="ลบตัวเลือก">×</button>
        </div>`).join("");
    if (!options.length) editor.innerHTML = '<div class="food-options-empty">ยังไม่มีตัวเลือกเสริม เพิ่มรายการได้ตามประเภทของเมนูนี้</div>';
}
function readFoodOptionEditor() {
    return [...document.querySelectorAll("#foodOptionsEditor .food-option-row")]
        .filter(row => row.querySelector(".food-option-enabled").checked)
        .map(row => ({ label: row.querySelector(".food-option-label").value.trim(), price: Math.max(0, Number(row.querySelector(".food-option-price").value) || 0) }))
        .filter(option => option.label);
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
            const optText = (item.selectedOptions || []).map(o => `+${escapeHTML(o.label)} (${Number(o.price) || 0})`).join(", ");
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
            <div class="review-stars">${"★".repeat(Math.floor(Math.min(5, Math.max(0, Number(r.rating) || 0))))}${"☆".repeat(5 - Math.floor(Math.min(5, Math.max(0, Number(r.rating) || 0))))}</div>
            <p>${escapeHTML(r.message)}</p>
        </div>
    `).join("");
}

function renderAdminPanel() {
    if (currentUser?.role !== "admin") return;
    const catSelect = document.getElementById("foodCategorySelect");
    catSelect.innerHTML = categories.map(c => `<option value="${escapeHTML(c.name)}">${escapeHTML(c.name)}</option>`).join("");

    document.getElementById("adminCategoryList").innerHTML = categories.map(c => `
        <span class="admin-category-chip"><span>${escapeHTML(c.emoji || "🍽️")} ${escapeHTML(c.name)}</span>
            <button type="button" data-del-cat="${escapeHTML(c._id || "")}" aria-label="ลบหมวดหมู่ ${escapeHTML(c.name)}" title="ลบหมวดหมู่">×</button>
        </span>
    `).join("") || '<span class="admin-muted">ยังไม่มีหมวดหมู่</span>';

    const optionCount = foods.reduce((sum, food) => sum + (Array.isArray(food.options) ? food.options.length : 0), 0);
    document.getElementById("adminFoodCount").textContent = foods.length;
    document.getElementById("adminPopularCount").textContent = foods.filter(food => food.popular).length;
    document.getElementById("adminOptionCount").textContent = optionCount;

    const search = (document.getElementById("adminFoodSearch")?.value || "").trim().toLocaleLowerCase();
    const visibleFoods = foods.filter(food => `${food.name || ""} ${food.nameEn || ""} ${food.category || ""}`.toLocaleLowerCase().includes(search));
    document.getElementById("adminFoodList").innerHTML = visibleFoods.length ? visibleFoods.map(f => {
        const hasImage = typeof f.image === "string" && /^(https?:\/\/|data:image\/(png|jpeg|webp);base64,)/i.test(f.image);
        const media = hasImage
            ? `<img src="${escapeHTML(f.image)}" alt="${escapeHTML(f.name)}" loading="lazy">`
            : `<span class="admin-product-emoji">${escapeHTML(f.emoji || "🍽️")}</span>`;
        const optionTotal = Array.isArray(f.options) ? f.options.length : 0;
        return `<article class="admin-product-card">
            <div class="admin-product-photo">${media}<span class="admin-product-category">${escapeHTML(f.category || "ไม่ระบุหมวดหมู่")}</span>${f.popular ? '<span class="admin-product-popular">⭐ ยอดนิยม</span>' : ''}</div>
            <div class="admin-product-info"><div class="admin-product-name-row"><h4>${escapeHTML(f.name || "ไม่มีชื่อเมนู")}</h4><strong>${formatPrice(Number(f.price) || 0)}</strong></div>
                ${f.nameEn ? `<p class="admin-product-en">${escapeHTML(f.nameEn)}</p>` : '<p class="admin-product-en">&nbsp;</p>'}
                <div class="admin-product-meta"><span>🧩 ${optionTotal} ตัวเลือกเสริม</span><span>รหัส #${escapeHTML(f.id)}</span></div>
                <div class="admin-product-actions"><button type="button" class="admin-edit-button" data-edit-food="${escapeHTML(f.id)}">✎ แก้ไขสินค้า</button><button type="button" class="admin-delete-button" data-del-food="${escapeHTML(f.id)}" aria-label="ลบ ${escapeHTML(f.name)}" title="ลบสินค้า">⌫</button></div>
            </div>
        </article>`;
    }).join("") : '<div class="admin-products-empty"><span>🔎</span><strong>ไม่พบเมนูที่ค้นหา</strong><small>ลองค้นหาด้วยชื่อเมนูหรือหมวดหมู่อื่น</small></div>';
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

    // Only show options configured by the server; invented fallback options
    // would be rejected when the order is validated by the API.
    const opts = Array.isArray(food.options) ? food.options : [];
    const selectedLabels = new Set((existing?.selectedOptions || []).map(o => o.label));

    document.getElementById("optionChoicesList").innerHTML = opts.length
        ? opts.map(opt => `
            <label class="d-flex justify-content-between align-items-center border rounded p-2">
                <span>
                    <input type="checkbox" class="form-check-input me-2 option-check" data-label="${escapeHTML(opt.label)}" ${selectedLabels.has(opt.label) ? "checked" : ""}>
                    ${escapeHTML(opt.label)}
                </span>
                <strong>+${Number(opt.price) || 0} บาท</strong>
            </label>
        `).join("")
        : `<p class="text-muted mb-0">เมนูนี้ไม่มีตัวเลือกเพิ่มเติม</p>`;

    document.getElementById("confirmOptionBtn").textContent = cartIndex !== null ? "บันทึกการแก้ไข" : "เพิ่มลงตะกร้า";
    document.getElementById("optionModal").classList.add("show");
}

function setAdminImagePreview(image = "", emoji = "🍽️") {
    const preview = document.getElementById("foodImagePreview");
    if (!preview) return;
    if (image && /^(https?:\/\/|data:image\/(png|jpeg|webp);base64,)/i.test(image)) {
        preview.innerHTML = `<img src="${escapeHTML(image)}" alt="ตัวอย่างรูปสินค้า"><small>รูปสินค้าปัจจุบัน</small>`;
    } else {
        preview.innerHTML = `<span>${escapeHTML(emoji || "🍽️")}</span><small>ยังไม่มีรูปสินค้า</small>`;
    }
}

function fillAdminFoodForm(food) {
    renderAdminPanel();
    document.getElementById("adminEditorTitle").textContent = `แก้ไขเมนู: ${food.name}`;
    document.getElementById("editFoodId").value = food.id;
    document.getElementById("foodName").value = food.name;
    document.getElementById("foodNameEn").value = food.nameEn || "";
    document.getElementById("foodPrice").value = food.price;
    document.getElementById("foodCategorySelect").value = food.category;
    document.getElementById("foodEmoji").value = food.emoji || "🍽️";
    document.getElementById("foodPopular").checked = Boolean(food.popular);
    renderFoodOptionEditor(food.options || []);
    pendingFoodImage = "";
    setAdminImagePreview(food.image, food.emoji || "🍽️");
    document.getElementById("adminModal").classList.add("show");
    document.getElementById("adminEditorTitle").scrollIntoView({ behavior: "smooth", block: "center" });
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
    if (authToken) {
        try {
            const sessionRes = await fetch(`${API_BASE}/api/auth/me`, { headers: authHeaders() });
            if (sessionRes.ok) {
                const sessionData = await sessionRes.json();
                currentUser = sessionData.user;
                localStorage.setItem("tamSangUser", JSON.stringify(currentUser));
            } else if (sessionRes.status === 401) {
                logoutUser();
            }
        } catch (error) {
            console.warn("Could not verify the current session:", error.message);
        }
    } else {
        currentUser = null;
        localStorage.removeItem("tamSangUser");
    }
    updateAccountButton();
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


async function loadAdminOrders() {
    const list = document.getElementById("adminOrderList");
    if (currentUser?.role !== "admin") return;
    list.innerHTML = `<p class="empty-message">กำลังโหลดคำสั่งซื้อ...</p>`;
    try {
        const res = await fetch(`${API_BASE}/api/orders`, { headers: authHeaders() });
        const data = await res.json().catch(() => []);
        if (!res.ok) throw new Error(data.message || "โหลดคำสั่งซื้อไม่สำเร็จ");
        if (!Array.isArray(data) || data.length === 0) {
            list.innerHTML = `<p class="empty-message">ยังไม่มีคำสั่งซื้อ</p>`;
            return;
        }
        list.innerHTML = data.map(order => {
            const date = order.createdAt ? new Date(order.createdAt).toLocaleString("th-TH") : "-";
            const customer = order.customer || {};
            const items = Array.isArray(order.items) ? order.items : [];
            return `
                <article class="admin-order-card">
                    <div class="admin-order-top">
                        <strong>${escapeHTML(order.orderId || "ไม่ทราบหมายเลข")}</strong>
                        <span>${escapeHTML(date)}</span>
                    </div>
                    <p><strong>ลูกค้า:</strong> ${escapeHTML(customer.name || "-")} · ${escapeHTML(customer.phone || "-")}</p>
                    <p><strong>ที่อยู่:</strong> ${escapeHTML(customer.address || "-")}</p>
                    <p><strong>รายการ:</strong> ${items.map(item => `${escapeHTML(item.name || "เมนู")} × ${Number(item.quantity) || 0}`).join(", ")}</p>
                    <div class="admin-order-bottom">
                        <span>${escapeHTML(order.paymentMethod || "-")} · ${escapeHTML(order.status || "pending")}</span>
                        <strong>${formatPrice(Number(order.total) || 0)}</strong>
                    </div>
                </article>
            `;
        }).join("");
    } catch (error) {
        list.innerHTML = `<p class="empty-message">${escapeHTML(error.message)}</p>`;
    }
}

function setAuthMode(mode) {
    authMode = mode;
    document.getElementById("authTitle").textContent = mode === "login" ? "ยินดีต้อนรับกลับมา" : "สร้างบัญชีของคุณ";
    document.querySelector(".auth-subtitle").textContent = mode === "login" ? "เข้าสู่ระบบเพื่อสั่งอาหารและติดตามคำสั่งซื้อ" : "สมัครสมาชิกเพื่อเริ่มต้นประสบการณ์ที่สะดวกยิ่งขึ้น";
    document.getElementById("authPassword").autocomplete = mode === "login" ? "current-password" : "new-password";
    document.getElementById("authSubmit").textContent = mode === "login" ? "เข้าสู่ระบบ" : "สร้างบัญชี";
    document.getElementById("authConfirmField").classList.toggle("d-none", mode !== "register");
    document.getElementById("authConfirmPassword").required = mode === "register";
    document.getElementById("authConfirmPassword").value = "";
    document.getElementById("authFeedback").textContent = "";
    document.getElementById("authFeedback").className = "auth-feedback";
    document.getElementById("tabLogin").classList.toggle("active", mode === "login");
    document.getElementById("tabRegister").classList.toggle("active", mode === "register");
}

document.addEventListener("click", event => {
    const toggle = event.target.closest("[data-toggle-password]");
    if (!toggle) return;
    const input = document.getElementById(toggle.dataset.togglePassword);
    if (!input) return;
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    toggle.textContent = show ? "ซ่อน" : "แสดง";
    toggle.setAttribute("aria-label", show ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน");
});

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

// Open the full order page directly instead of showing the side cart panel.
document.getElementById("cartButton").addEventListener("click", () => {
    window.location.href = "order.html";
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
    activeOptionQty = Math.min(99, activeOptionQty + 1);
    document.getElementById("optQtyValue").textContent = activeOptionQty;
});
document.getElementById("confirmOptionBtn").addEventListener("click", () => {
    if (!activeOptionFood) return;
    const selectedOptions = [...document.querySelectorAll(".option-check:checked")].map(el => ({
        label: el.dataset.label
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
    if (currentUser && currentUser.role !== "admin") {
        openAccountModal();
        return;
    }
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
document.getElementById("closeAccount")?.addEventListener("click", () => document.getElementById("accountModal").classList.remove("show"));
document.getElementById("accountLogout")?.addEventListener("click", () => { document.getElementById("accountModal").classList.remove("show"); logoutUser(); });
async function openAccountModal() {
    document.getElementById("accountDisplayName").textContent = currentUser?.name || "บัญชีของฉัน";
    document.getElementById("accountUsername").textContent = currentUser?.username ? `@${currentUser.username}` : "";
    document.getElementById("accountModal").classList.add("show");
    const list = document.getElementById("accountOrdersList");
    list.innerHTML = '<p class="account-orders-muted">กำลังโหลดประวัติคำสั่งซื้อ...</p>';
    if (!authToken || !API_BASE) { list.innerHTML = '<p class="account-orders-muted">ไม่สามารถเชื่อมต่อประวัติคำสั่งซื้อได้</p>'; return; }
    try {
        const response = await fetch(`${API_BASE}/api/orders/mine`, { headers: authHeaders() });
        if (!response.ok) throw new Error(response.status === 401 ? "เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่" : "โหลดประวัติไม่สำเร็จ");
        const orders = await response.json();
        list.innerHTML = orders.length ? orders.map(order => `<article class="account-order-card"><div><strong>${escapeHTML(order.orderId)}</strong><small>${new Date(order.createdAt).toLocaleString("th-TH")}</small></div><span class="account-order-status">${escapeHTML(order.status || "pending")}</span><p>${(order.items || []).map(item => `${escapeHTML(item.name)} × ${Number(item.quantity) || 0}`).join(" · ")}</p><b>${formatPrice(Number(order.total) || 0)}</b></article>`).join("") : '<p class="account-orders-muted">ยังไม่มีคำสั่งซื้อที่ผูกกับบัญชีนี้</p>';
    } catch (error) { list.innerHTML = `<p class="account-orders-muted">${escapeHTML(error.message)}</p>`; }
}

document.getElementById("closeAdmin").addEventListener("click", () => document.getElementById("adminModal").classList.remove("show"));
if (window.location.hash === "#login") document.getElementById("authModal").classList.add("show");
document.getElementById("tabLogin").addEventListener("click", () => setAuthMode("login"));
document.getElementById("tabRegister").addEventListener("click", () => setAuthMode("register"));

document.getElementById("authForm").addEventListener("submit", async e => {
    e.preventDefault();
    if (!API_BASE) return showAuthFeedback("ระบบยังไม่ได้ตั้งค่า API กรุณาติดต่อผู้ดูแล", true);
    const username = document.getElementById("authUsername").value.trim().toLowerCase();
    const password = document.getElementById("authPassword").value;
    const confirmPassword = document.getElementById("authConfirmPassword").value;
    if (!username) return showAuthFeedback("กรุณากรอกชื่อผู้ใช้", true);
    if (authMode === "register") {
        if (!/^[a-z0-9._-]{3,24}$/.test(username)) return showAuthFeedback("ชื่อผู้ใช้ต้องมี 3–24 ตัวอักษร ใช้ a-z, 0-9, จุด ขีด หรือขีดล่างได้", true);
        if (password.length < 8) return showAuthFeedback("รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร", true);
        if (password !== confirmPassword) return showAuthFeedback("รหัสผ่านทั้งสองช่องไม่ตรงกัน", true);
    }
    const endpoint = authMode === "login" ? "/api/auth/login" : "/api/auth/register";
    const body = authMode === "login" ? { username, password } : { username, password, confirmPassword };
    const submit = document.getElementById("authSubmit");
    submit.disabled = true;
    submit.textContent = authMode === "login" ? "กำลังเข้าสู่ระบบ..." : "กำลังสร้างบัญชี...";
    try {
        const res = await fetch(`${API_BASE}${endpoint}`, {
            method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) return showAuthFeedback(data.message || "ไม่สามารถดำเนินการได้ กรุณาลองใหม่", true);
        authToken = data.token;
        currentUser = data.user;
        localStorage.setItem("tamSangToken", authToken);
        localStorage.setItem("tamSangUser", JSON.stringify(currentUser));
        document.getElementById("authModal").classList.remove("show");
        document.getElementById("authForm").reset();
        setAuthMode("login");
        updateAccountButton();
        renderFoods();
        renderPopular();
        if (currentUser.role === "admin") {
            renderAdminPanel();
            document.getElementById("adminModal").classList.add("show");
        }
    } catch (error) {
        showAuthFeedback("เชื่อมต่อระบบไม่ได้ กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองใหม่", true);
    } finally {
        submit.disabled = false;
        submit.textContent = authMode === "login" ? "เข้าสู่ระบบ" : "สร้างบัญชี";
    }
});

function showAuthFeedback(message, isError = false) {
    const feedback = document.getElementById("authFeedback");
    if (!feedback) return;
    feedback.textContent = message;
    feedback.className = `auth-feedback ${isError ? "is-error" : "is-success"}`;
}

document.getElementById("refreshOrdersBtn").addEventListener("click", loadAdminOrders);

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
    if (!file.type.startsWith("image/")) {
        alert("กรุณาเลือกไฟล์รูปภาพเท่านั้น");
        e.target.value = "";
        return;
    }
    if (file.size > 8 * 1024 * 1024) {
        alert("รูปภาพมีขนาดใหญ่เกิน 8 MB");
        e.target.value = "";
        return;
    }
    try {
        pendingFoodImage = await fileToCompressedDataURL(file);
        setAdminImagePreview(pendingFoodImage, document.getElementById("foodEmoji").value);
    } catch (error) {
        alert("ไม่สามารถอ่านรูปภาพนี้ได้");
        e.target.value = "";
    }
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
        options: readFoodOptionEditor(),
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

document.getElementById("addFoodOptionBtn")?.addEventListener("click", () => {
    const current = [...document.querySelectorAll("#foodOptionsEditor .food-option-row")].map(row => ({ label: row.querySelector(".food-option-label").value, price: row.querySelector(".food-option-price").value }));
    current.push({ label: "", price: 0 });
    renderFoodOptionEditor(current);
    document.querySelector("#foodOptionsEditor .food-option-row:last-child .food-option-label")?.focus();
});
document.getElementById("foodOptionsEditor")?.addEventListener("click", event => {
    if (!event.target.closest(".food-option-remove")) return;
    const rows = [...document.querySelectorAll("#foodOptionsEditor .food-option-row")];
    const row = event.target.closest(".food-option-row");
    row?.remove();
    if (!document.querySelector("#foodOptionsEditor .food-option-row")) renderFoodOptionEditor([]);
});

document.getElementById("resetFoodFormBtn").addEventListener("click", () => {
    document.getElementById("editFoodId").value = "";
    document.getElementById("foodAdminForm").reset();
    renderFoodOptionEditor([]);
    pendingFoodImage = "";
    document.getElementById("adminEditorTitle").textContent = "เพิ่มเมนูใหม่";
    setAdminImagePreview("", document.getElementById("foodEmoji").value || "🍽️");
    document.getElementById("foodImageFile").value = "";
});

document.getElementById("adminFoodSearch")?.addEventListener("input", renderAdminPanel);
document.getElementById("foodEmoji")?.addEventListener("input", () => {
    if (!pendingFoodImage && !document.getElementById("editFoodId").value) setAdminImagePreview("", document.getElementById("foodEmoji").value);
});

document.getElementById("adminModal").addEventListener("click", async e => {
    const delCat = e.target.dataset.delCat;
    if (delCat && confirm("ลบหมวดหมู่นี้?")) {
        const res = await fetch(`${API_BASE}/api/categories/${delCat}`, { method: "DELETE", headers: authHeaders() });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) return alert(data.message || "ลบหมวดหมู่ไม่สำเร็จ");
        await fetchRemoteData();
    }
    const delFood = e.target.dataset.delFood;
    if (delFood && confirm("ลบสินค้านี้?")) {
        const res = await fetch(`${API_BASE}/api/foods/${delFood}`, { method: "DELETE", headers: authHeaders() });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) return alert(data.message || "ลบสินค้าไม่สำเร็จ");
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