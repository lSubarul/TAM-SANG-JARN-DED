
const foods = [
    {
        id: 1,
        name: "ข้าวกะเพราหมูสับ",
        nameEn: "Minced Pork Basil Rice",
        price: 55,
        category: "อาหารจานเดียว",
        emoji: "🍛",
        popular: true
    },
    {
        id: 2,
        name: "ข้าวไข่เจียวหมูสับ",
        nameEn: "Minced Pork Omelette Rice",
        price: 45,
        category: "อาหารจานเดียว",
        emoji: "🍳",
        popular: true
    },
    {
        id: 3,
        name: "ข้าวผัดกุ้ง",
        nameEn: "Shrimp Fried Rice",
        price: 65,
        category: "อาหารจานเดียว",
        emoji: "🍤",
        popular: true
    },
    {
        id: 4,
        name: "ผัดซีอิ๊วหมู",
        nameEn: "Pork Pad See Ew",
        price: 55,
        category: "เมนูเส้น",
        emoji: "🍜",
        popular: false
    },
    {
        id: 5,
        name: "ราดหน้าหมู",
        nameEn: "Pork Rad Na",
        price: 55,
        category: "เมนูเส้น",
        emoji: "🥘",
        popular: false
    },
    {
        id: 6,
        name: "ต้มยำกุ้ง",
        nameEn: "Tom Yum Shrimp",
        price: 85,
        category: "กับข้าว",
        emoji: "🍲",
        popular: true
    },
    {
        id: 7,
        name: "ผัดผักรวม",
        nameEn: "Stir-fried Mixed Vegetables",
        price: 50,
        category: "กับข้าว",
        emoji: "🥦",
        popular: false
    },
    {
        id: 8,
        name: "ไอศกรีมวานิลลา",
        nameEn: "Vanilla Ice Cream",
        price: 35,
        category: "ของหวาน",
        emoji: "🍨",
        popular: false
    },
    {
        id: 9,
        name: "ชาไทย",
        nameEn: "Thai Milk Tea",
        price: 30,
        category: "เครื่องดื่ม",
        emoji: "🧋",
        popular: true
    }
];

const translations = {
    th: {
        home: "หน้าแรก",
        popular: "เมนูยอดนิยม",
        menu: "เมนูอาหาร",
        about: "เกี่ยวกับเรา",
        reviews: "รีวิว",
        login: "เข้าสู่ระบบ",
        cart: "ตะกร้า",
        heroLine1: "หิวเมื่อไหร่",
        heroLine2: "ก็แวะมา",
        shopName: "ตามสั่งจานเด็ด",
        heroDescription: "อร่อยทุกจาน สดใหม่ทุกวัน เลือกเมนูที่ชอบ แล้วให้เราทำความอร่อยถึงมือคุณ",
        chooseMenu: "เลือกเมนูอาหาร",
        freshFood: "อร่อย สดใหม่ ทุกจาน",
        popularTitle: "เมนูยอดนิยม",
        seeAll: "ดูเมนูทั้งหมด →",
        menuTitle: "เมนูอาหารทั้งหมด",
        searchPlaceholder: "ค้นหาเมนูอาหาร...",
        sortDefault: "เรียงตามปกติ",
        sortLow: "ราคาน้อยไปมาก",
        sortHigh: "ราคามากไปน้อย",
        all: "ทั้งหมด",
        singleDish: "อาหารจานเดียว",
        noodles: "เมนูเส้น",
        sideDish: "กับข้าว",
        dessert: "ของหวาน",
        drinks: "เครื่องดื่ม",
        aboutTitle: "เรื่องราวของร้านตามสั่งจานเด็ด",
        aboutDescription: "เราอยากให้ทุกมื้ออาหารเป็นมื้อที่พิเศษ ด้วยวัตถุดิบสดใหม่ ปรุงอาหารอย่างใส่ใจ และมีเมนูหลากหลายให้เลือกในราคาที่เข้าถึงง่าย",
        openingHours: "เวลาเปิดให้บริการ",
        weekdays: "วันจันทร์ - วันศุกร์",
        weekends: "วันเสาร์ - วันอาทิตย์",
        reviewTitle: "เสียงจากลูกค้า",
        writeReview: "เขียนรีวิวของคุณ",
        yourName: "ชื่อของคุณ",
        reviewPlaceholder: "เขียนความคิดเห็น...",
        submitReview: "ส่งรีวิว",
        footerSlogan: "อร่อยทุกจาน ถูกใจทุกมื้อ",
        contactUs: "ติดต่อเรา",
        cartTitle: "ตะกร้าสินค้า",
        subtotal: "รวมสินค้า",
        shipping: "ค่าจัดส่ง",
        total: "ยอดรวม",
        checkout: "สั่งซื้อสินค้า",
        confirmOrder: "ยืนยันคำสั่งซื้อ",
        paymentTotal: "ยอดชำระทั้งหมด",
        recipientName: "ชื่อผู้รับสินค้า",
        phoneNumber: "เบอร์โทรศัพท์",
        deliveryAddress: "ที่อยู่จัดส่ง",
        confirmOrderButton: "ยืนยันการสั่งซื้อ",
        addToCart: "เพิ่มลงตะกร้า",
        emptyMenu: "ไม่พบเมนูอาหาร",
        emptyCart: "ยังไม่มีสินค้าในตะกร้า",
        emptyReviews: "ยังไม่มีรีวิว เป็นคนแรกที่รีวิวร้านของเรา!",
        reviewCount: "รีวิว",
        reviewSuccess: "ขอบคุณสำหรับรีวิวของคุณ!",
        emptyCartAlert: "กรุณาเลือกสินค้าใส่ตะกร้าก่อน",
        orderSuccess: "สั่งซื้อสำเร็จ! ขอบคุณที่ใช้บริการ",
        loginMessage: "ระบบเข้าสู่ระบบกำลังพัฒนา",
        currency: "บาท",
        category: {
            "อาหารจานเดียว": "อาหารจานเดียว",
            "เมนูเส้น": "เมนูเส้น",
            "กับข้าว": "กับข้าว",
            "ของหวาน": "ของหวาน",
            "เครื่องดื่ม": "เครื่องดื่ม"
        }
    },

    en: {
        home: "Home",
        popular: "Popular",
        menu: "Menu",
        about: "About Us",
        reviews: "Reviews",
        login: "Login",
        cart: "Cart",
        heroLine1: "Feeling Hungry?",
        heroLine2: "Come and Enjoy",
        shopName: "Our Delicious Food",
        heroDescription: "Fresh and delicious food every day. Choose your favorite dishes and enjoy every meal.",
        chooseMenu: "Explore Menu",
        freshFood: "Fresh and Delicious",
        popularTitle: "Popular Dishes",
        seeAll: "See All Menu →",
        menuTitle: "Our Menu",
        searchPlaceholder: "Search for food...",
        sortDefault: "Default Order",
        sortLow: "Price: Low to High",
        sortHigh: "Price: High to Low",
        all: "All",
        singleDish: "Rice Dishes",
        noodles: "Noodles",
        sideDish: "Side Dishes",
        dessert: "Desserts",
        drinks: "Drinks",
        aboutTitle: "About Tam Sang Jarn Ded",
        aboutDescription: "We want every meal to be special with fresh ingredients, carefully prepared food, and a variety of delicious dishes at affordable prices.",
        openingHours: "Opening Hours",
        weekdays: "Monday - Friday",
        weekends: "Saturday - Sunday",
        reviewTitle: "Customer Reviews",
        writeReview: "Write Your Review",
        yourName: "Your Name",
        reviewPlaceholder: "Write your comment...",
        submitReview: "Submit Review",
        footerSlogan: "Delicious Food for Every Meal",
        contactUs: "Contact Us",
        cartTitle: "Shopping Cart",
        subtotal: "Subtotal",
        shipping: "Delivery Fee",
        total: "Total",
        checkout: "Checkout",
        confirmOrder: "Confirm Your Order",
        paymentTotal: "Total Payment",
        recipientName: "Recipient Name",
        phoneNumber: "Phone Number",
        deliveryAddress: "Delivery Address",
        confirmOrderButton: "Confirm Order",
        addToCart: "Add to Cart",
        emptyMenu: "No food found",
        emptyCart: "Your cart is empty",
        emptyReviews: "No reviews yet. Be the first to review!",
        reviewCount: "reviews",
        reviewSuccess: "Thank you for your review!",
        emptyCartAlert: "Please add items to your cart first.",
        orderSuccess: "Order successful! Thank you for choosing us.",
        loginMessage: "Login system is under development.",
        currency: "THB",
        category: {
            "อาหารจานเดียว": "Rice Dishes",
            "เมนูเส้น": "Noodles",
            "กับข้าว": "Side Dishes",
            "ของหวาน": "Desserts",
            "เครื่องดื่ม": "Drinks"
        }
    }
};

let cart = JSON.parse(localStorage.getItem("tamSangCart")) || [];
let reviews = JSON.parse(localStorage.getItem("tamSangReviews")) || [];
let currentLanguage = localStorage.getItem("tamSangLanguage") || "th";
let selectedCategory = "ทั้งหมด";

const SHIPPING_FEE = 20;

function t(key) {
    return translations[currentLanguage][key] || key;
}

function saveCart() {
    localStorage.setItem("tamSangCart", JSON.stringify(cart));
}

function saveReviews() {
    localStorage.setItem("tamSangReviews", JSON.stringify(reviews));
}

function formatPrice(price) {
    return `${price} ${t("currency")}`;
}

function getFoodName(food) {
    return currentLanguage === "en" ? food.nameEn : food.name;
}

function getCategoryName(category) {
    return translations[currentLanguage].category[category] || category;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[char];
    });
}

function changeLanguage(language) {
    currentLanguage = language;
    localStorage.setItem("tamSangLanguage", language);

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (translations[language][key]) {
            element.textContent = translations[language][key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.dataset.i18nPlaceholder;
        element.placeholder = translations[language][key];
    });

    renderFoods();
    renderPopular();
    renderCart();
    renderReviews();
}

function renderFoods() {
    const menuGrid = document.getElementById("menuGrid");
    const searchText = document.getElementById("searchInput").value.toLowerCase();
    const sortType = document.getElementById("sortSelect").value;

    let filteredFoods = foods.filter(food => {
        const matchesCategory =
            selectedCategory === "ทั้งหมด" ||
            food.category === selectedCategory;

        const matchesSearch =
            food.name.toLowerCase().includes(searchText) ||
            food.nameEn.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    if (sortType === "low") {
        filteredFoods.sort((a, b) => a.price - b.price);
    } else if (sortType === "high") {
        filteredFoods.sort((a, b) => b.price - a.price);
    }

    if (filteredFoods.length === 0) {
        menuGrid.innerHTML = `<p class="empty-message">${t("emptyMenu")}</p>`;
        return;
    }

    menuGrid.innerHTML = filteredFoods.map(food => `
        <div class="food-card">
            <div class="food-image">${food.emoji}</div>
            <div class="food-info">
                <h3>${escapeHTML(getFoodName(food))}</h3>
                <p>${escapeHTML(getCategoryName(food.category))}</p>
                <div class="food-bottom">
                    <span class="food-price">${formatPrice(food.price)}</span>
                    <button class="add-button" data-add="${food.id}">
                        ${t("addToCart")}
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

function renderPopular() {
    const popularGrid = document.getElementById("popularGrid");

    const popularFoods = foods.filter(food => food.popular);

    popularGrid.innerHTML = popularFoods.map(food => `
        <div class="food-card">
            <div class="food-image">${food.emoji}</div>
            <div class="food-info">
                <h3>${escapeHTML(getFoodName(food))}</h3>
                <p>${escapeHTML(getCategoryName(food.category))}</p>
                <div class="food-bottom">
                    <span class="food-price">${formatPrice(food.price)}</span>
                    <button class="add-button" data-add="${food.id}">
                        ${t("addToCart")}
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

function addToCart(id) {
    const food = foods.find(item => item.id === Number(id));

    if (!food) return;

    const existingItem = cart.find(item => item.id === food.id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: food.id,
            quantity: 1
        });
    }

    saveCart();
    renderCart();
}

function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === Number(id));

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== Number(id));
    }

    saveCart();
    renderCart();
}

function getCartTotal() {
    return cart.reduce((total, item) => {
        const food = foods.find(product => product.id === item.id);
        return total + (food ? food.price * item.quantity : 0);
    }, 0);
}

function renderCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");

    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const subtotal = getCartTotal();
    const shipping = count > 0 ? SHIPPING_FEE : 0;
    const total = subtotal + shipping;

    cartCount.textContent = count;

    if (cart.length === 0) {
        cartItems.innerHTML = `<p class="empty-message">${t("emptyCart")}</p>`;
    } else {
        cartItems.innerHTML = cart.map(item => {
            const food = foods.find(product => product.id === item.id);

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
    }

    document.getElementById("cartSubtotal").textContent = formatPrice(subtotal);
    document.getElementById("shippingPrice").textContent = formatPrice(shipping);
    document.getElementById("cartTotal").textContent = formatPrice(total);
    document.getElementById("checkoutTotal").textContent = formatPrice(total);
}

function renderReviews() {
    const reviewList = document.getElementById("reviewList");
    const averageRating = document.getElementById("averageRating");
    const reviewCount = document.getElementById("reviewCount");

    if (reviews.length === 0) {
        averageRating.textContent = "0.0";
        reviewCount.textContent = `0 ${t("reviewCount")}`;
        reviewList.innerHTML = `<p class="empty-message">${t("emptyReviews")}</p>`;
        return;
    }

    const totalRating = reviews.reduce((total, review) => total + review.rating, 0);
    const average = totalRating / reviews.length;

    averageRating.textContent = average.toFixed(1);
    reviewCount.textContent = `${reviews.length} ${t("reviewCount")}`;

    reviewList.innerHTML = reviews.map(review => `
        <div class="review-card">
            <h4>${escapeHTML(review.name)}</h4>
            <div class="review-stars">${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}</div>
            <p>${escapeHTML(review.message)}</p>
        </div>
    `).join("");
}

document.getElementById("languageSelect").addEventListener("change", event => {
    changeLanguage(event.target.value);
});

document.getElementById("searchInput").addEventListener("input", renderFoods);

document.getElementById("sortSelect").addEventListener("change", renderFoods);

document.querySelectorAll(".category-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelector(".category-btn.active")?.classList.remove("active");

        button.classList.add("active");
        selectedCategory = button.dataset.category;

        renderFoods();
    });
});

document.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add]");

    if (addButton) {
        addToCart(addButton.dataset.add);
    }

    const quantityButton = event.target.closest("[data-quantity]");

    if (quantityButton) {
        changeQuantity(
            quantityButton.dataset.quantity,
            Number(quantityButton.dataset.amount)
        );
    }
});

document.getElementById("cartButton").addEventListener("click", () => {
    if (cart.length === 0) {
        alert(t("emptyCartAlert"));
        return;
    }

    window.location.href = "order.html";
});

document.getElementById("closeCart").addEventListener("click", () => {
    document.getElementById("cartOverlay").classList.remove("show");
});

document.getElementById("cartOverlay").addEventListener("click", event => {
    if (event.target.id === "cartOverlay") {
        event.currentTarget.classList.remove("show");
    }
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert(t("emptyCartAlert"));
        return;
    }

    window.location.href = "order.html";
});

document.getElementById("closeCheckout").addEventListener("click", () => {
    document.getElementById("checkoutModal").classList.remove("show");
});

document.getElementById("checkoutModal").addEventListener("click", event => {
    if (event.target.id === "checkoutModal") {
        event.currentTarget.classList.remove("show");
    }
});

document.getElementById("checkoutForm").addEventListener("submit", event => {
    event.preventDefault();

    if (cart.length === 0) return;

    alert(t("orderSuccess"));

    cart = [];
    saveCart();
    renderCart();

    event.target.reset();
    document.getElementById("checkoutModal").classList.remove("show");
});

document.getElementById("reviewForm").addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("reviewName").value.trim();
    const rating = Number(document.getElementById("reviewRating").value);
    const message = document.getElementById("reviewMessage").value.trim();

    if (!name || !message || rating < 1 || rating > 5) return;

    reviews.unshift({
        name,
        rating,
        message
    });

    saveReviews();
    renderReviews();

    event.target.reset();
    alert(t("reviewSuccess"));
});

document.getElementById("accountBtn").addEventListener("click", () => {
    alert(t("loginMessage"));
});

document.getElementById("mobileMenu").addEventListener("click", () => {
    document.getElementById("mainNav").classList.toggle("show");
});

document.querySelectorAll("#mainNav a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("mainNav").classList.remove("show");
    });
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        document.getElementById("cartOverlay").classList.remove("show");
        document.getElementById("checkoutModal").classList.remove("show");
        document.getElementById("mainNav").classList.remove("show");
    }
});

document.getElementById("languageSelect").value = currentLanguage;

changeLanguage(currentLanguage);