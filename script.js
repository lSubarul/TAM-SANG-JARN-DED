const FALLBACK_FOODS = [
    { id: 1, name: "ข้าวกะเพราหมูสับ", nameEn: "Minced Pork Basil Rice", price: 55, category: "อาหารจานเดียว", emoji: "🍛", popular: true },
    { id: 2, name: "ข้าวไข่เจียวหมูสับ", nameEn: "Minced Pork Omelette Rice", price: 45, category: "อาหารจานเดียว", emoji: "🍳", popular: true },
    { id: 3, name: "ข้าวผัดกุ้ง", nameEn: "Shrimp Fried Rice", price: 65, category: "อาหารจานเดียว", emoji: "🍤", popular: true },
    { id: 4, name: "ผัดซีอิ๊วหมู", nameEn: "Pork Pad See Ew", price: 55, category: "เมนูเส้น", emoji: "🍜", popular: false },
    { id: 5, name: "ราดหน้าหมู", nameEn: "Pork Rad Na", price: 55, category: "เมนูเส้น", emoji: "🥘", popular: false },
    { id: 6, name: "ต้มยำกุ้ง", nameEn: "Tom Yum Shrimp", price: 85, category: "กับข้าว", emoji: "🍲", popular: true },
    { id: 7, name: "ผัดผักรวม", nameEn: "Stir-fried Mixed Vegetables", price: 50, category: "กับข้าว", emoji: "🥦", popular: false },
    { id: 8, name: "ไอศกรีมวานิลลา", nameEn: "Vanilla Ice Cream", price: 35, category: "ของหวาน", emoji: "🍨", popular: false },
    { id: 9, name: "ชาไทย", nameEn: "Thai Milk Tea", price: 30, category: "เครื่องดื่ม", emoji: "🧋", popular: true }
];

const translations = {
    th: {
        home: "หน้าแรก", popular: "เมนูยอดนิยม", menu: "เมนูอาหาร", about: "เกี่ยวกับเรา", reviews: "รีวิว",
        login: "เข้าสู่ระบบ", cart: "ตะกร้า", heroLine1: "หิวเมื่อไหร่", heroLine2: "ก็แวะมา",
        shopName: "ตามสั่งจานเด็ด", heroDescription: "อร่อยทุกจาน สดใหม่ทุกวัน เลือกเมนูที่ชอบ แล้วให้เราทำความอร่อยถึงมือคุณ",
        chooseMenu: "เลือกเมนูอาหาร", freshFood: "อร่อย สดใหม่ ทุกจาน", popularTitle: "เมนูยอดนิยม",
        seeAll: "ดูเมนูทั้งหมด →", menuTitle: "เมนูอาหารทั้งหมด", searchPlaceholder: "ค้นหาเมนูอาหาร...",
        sortDefault: "เรียงตามปกติ", sortLow: "ราคาน้อยไปมาก", sortHigh: "ราคามากไปน้อย",
        all: "ทั้งหมด", singleDish: "อาหารจานเดียว", noodles: "เมนูเส้น", sideDish: "กับข้าว",
        dessert: "ของหวาน", drinks: "เครื่องดื่ม", aboutTitle: "เรื่องราวของร้านตามสั่งจานเด็ด",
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
        orderSuccess: "สั่งซื้อสำเร็จ! ขอบคุณที่ใช้บริการ", loginMessage: "ระบบเข้าสู่ระบบกำลังพัฒนา",
        currency: "บาท",
        category: { "อาหารจานเดียว": "อาหารจานเดียว", "เมนูเส้น": "เมนูเส้น", "กับข้าว": "กับข้าว", "ของหวาน": "ของหวาน", "เครื่องดื่ม": "เครื่องดื่ม" }
    },
    en: {
        home: "Home", popular: "Popular", menu: "Menu", about: "About Us", reviews: "Reviews",
        login: "Login", cart: "Cart", heroLine1: "Feeling Hungry?", heroLine2: "Come and Enjoy",
        shopName: "Our Delicious Food", heroDescription: "Fresh and delicious food every day. Choose your favorite dishes and enjoy every meal.",
        chooseMenu: "Explore Menu", freshFood: "Fresh and Delicious", popularTitle: "Popular Dishes",
        seeAll: "See All Menu →", menuTitle: "Our Menu", searchPlaceholder: "Search for food...",
        sortDefault: "Default Order", sortLow: "Price: Low to High", sortHigh: "Price: High to Low",
        all: "All", singleDish: "Rice Dishes", noodles: "Noodles", sideDish: "Side Dishes",
        dessert: "Desserts", drinks: "Drinks", aboutTitle: "About Tam Sang Jarn Ded",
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
        orderSuccess: "Order successful! Thank you for choosing us.", loginMessage: "Login system is under development.",
        currency: "THB",
        category: { "อาหารจานเดียว": "Rice Dishes", "เมนูเส้น": "Noodles", "กับข้าว": "Side Dishes", "ของหวาน": "Desserts", "เครื่องดื่ม": "Drinks" }
    }
};

const API_BASE = (window.APP_CONFIG?.API_BASE_URL || "").replace(/\/$/, "");
const SHIPPING_FEE = 20;

let foods = [...FALLBACK_FOODS];
let cart = JSON.parse(localStorage.getItem("tamSangCart")) || [];
let reviews = JSON.parse(localStorage.getItem("tamSangReviews")) || [];
let currentLanguage = localStorage.getItem("tamSangLanguage") || "th";
let selectedCategory = "ทั้งหมด";

const t = key => translations[currentLanguage][key] || key;
const saveCart = () => localStorage.setItem("tamSangCart", JSON.stringify(cart));
const saveReviews = () => localStorage.setItem("tamSangReviews", JSON.stringify(reviews));
const formatPrice = price => `${price} ${t("currency")}`;
const getFoodName = food => (currentLanguage === "en" ? food.nameEn : food.name);
const getCategoryName = category => translations[currentLanguage].category[category] || category;

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[char]));
}

async function fetchRemoteData() {
    if (!API_BASE) return;
    try {
        const [foodsRes, reviewsRes] = await Promise.all([
            fetch(`${API_BASE}/api/foods`),
            fetch(`${API_BASE}/api/reviews`)
        ]);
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
}

function changeLanguage(language) {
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

    renderFoods();
    renderPopular();
    renderCart();
    renderReviews();
}

function renderFoodGrid(targetId, list) {
    const grid = document.getElementById(targetId);
    if (!list.length) {
        grid.innerHTML = `<p class="empty-message">${t("emptyMenu")}</p>`;
        return;
    }
    grid.innerHTML = list.map(food => `
        <div class="food-card">
            <div class="food-image">${food.emoji}</div>
            <div class="food-info">
                <h3>${escapeHTML(getFoodName(food))}</h3>
                <p>${escapeHTML(getCategoryName(food.category))}</p>
                <div class="food-bottom">
                    <span class="food-price">${formatPrice(food.price)}</span>
                    <button class="add-button" data-add="${food.id}">${t("addToCart")}</button>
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
        (food.name.toLowerCase().includes(searchText) || food.nameEn.toLowerCase().includes(searchText))
    );
    if (sortType === "low") filtered.sort((a, b) => a.price - b.price);
    if (sortType === "high") filtered.sort((a, b) => b.price - a.price);
    renderFoodGrid("menuGrid", filtered);
}

function renderPopular() {
    renderFoodGrid("popularGrid", foods.filter(food => food.popular));
}

function addToCart(id) {
    const food = foods.find(item => item.id === Number(id));
    if (!food) return;
    const item = cart.find(p => p.id === food.id);
    if (item) item.quantity++;
    else cart.push({ id: food.id, quantity: 1 });
    saveCart();
    renderCart();
}

function changeQuantity(id, amount) {
    const item = cart.find(p => p.id === Number(id));
    if (!item) return;
    item.quantity += amount;
    if (item.quantity <= 0) cart = cart.filter(p => p.id !== Number(id));
    saveCart();
    renderCart();
}

function getCartTotal() {
    return cart.reduce((sum, item) => {
        const food = foods.find(p => p.id === item.id);
        return sum + (food ? food.price * item.quantity : 0);
    }, 0);
}

function renderCart() {
    const cartItems = document.getElementById("cartItems");
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = getCartTotal();
    const shipping = count > 0 ? SHIPPING_FEE : 0;
    const total = subtotal + shipping;

    document.getElementById("cartCount").textContent = count;
    cartItems.innerHTML = count === 0
        ? `<p class="empty-message">${t("emptyCart")}</p>`
        : cart.map(item => {
            const food = foods.find(p => p.id === item.id);
            if (!food) return "";
            return `
                <div class="cart-item">
                    <div>
                        <h4>${escapeHTML(getFoodName(food))}</h4>
                        <p>${formatPrice(food.price)}</p>
                    </div>
                    <div class="quantity-control">
                        <button data-quantity="${food.id}" data-amount="-1">-</button>
                        <span>${item.quantity}</span>
                        <button data-quantity="${food.id}" data-amount="1">+</button>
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

document.getElementById("languageSelect").addEventListener("change", e => changeLanguage(e.target.value));
document.getElementById("searchInput").addEventListener("input", renderFoods);
document.getElementById("sortSelect").addEventListener("change", renderFoods);

document.querySelectorAll(".category-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".category-btn.active")?.classList.remove("active");
        btn.classList.add("active");
        selectedCategory = btn.dataset.category;
        renderFoods();
    });
});

document.addEventListener("click", e => {
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) addToCart(addBtn.dataset.add);
    const qtyBtn = e.target.closest("[data-quantity]");
    if (qtyBtn) changeQuantity(qtyBtn.dataset.quantity, Number(qtyBtn.dataset.amount));
});

document.getElementById("cartButton").addEventListener("click", () => {
    if (!cart.length) return alert(t("emptyCartAlert"));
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
        }
        renderReviews();
        e.target.reset();
        alert(t("reviewSuccess"));
    } catch (err) {
        alert("บันทึกรีวิวไม่สำเร็จ: " + err.message);
    }
});

document.getElementById("accountBtn").addEventListener("click", () => alert(t("loginMessage")));
document.getElementById("mobileMenu").addEventListener("click", () => document.getElementById("mainNav").classList.toggle("show"));
document.querySelectorAll("#mainNav a").forEach(a => a.addEventListener("click", () => document.getElementById("mainNav").classList.remove("show")));
document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        document.getElementById("cartOverlay").classList.remove("show");
        document.getElementById("checkoutModal").classList.remove("show");
        document.getElementById("mainNav").classList.remove("show");
    }
});

document.getElementById("languageSelect").value = currentLanguage;
changeLanguage(currentLanguage);
fetchRemoteData().then(() => changeLanguage(currentLanguage));