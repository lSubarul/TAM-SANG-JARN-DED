
const foods = [
    {
        id: 1,
        name: "ข้าวกะเพราหมูสับ",
        price: 55,
        category: "อาหารจานเดียว",
        image: "🍛",
        popular: true
    },
    {
        id: 2,
        name: "ข้าวไข่เจียวหมูสับ",
        price: 45,
        category: "อาหารจานเดียว",
        image: "🍳",
        popular: true
    },
    {
        id: 3,
        name: "ข้าวผัดกุ้ง",
        price: 65,
        category: "อาหารจานเดียว",
        image: "🍤",
        popular: true
    },
    {
        id: 4,
        name: "ผัดซีอิ๊วหมู",
        price: 55,
        category: "เมนูเส้น",
        image: "🍜",
        popular: false
    },
    {
        id: 5,
        name: "ราดหน้าหมู",
        price: 55,
        category: "เมนูเส้น",
        image: "🥘",
        popular: false
    },
    {
        id: 6,
        name: "ต้มยำกุ้ง",
        price: 85,
        category: "กับข้าว",
        image: "🍲",
        popular: true
    },
    {
        id: 7,
        name: "ผัดผักรวม",
        price: 50,
        category: "กับข้าว",
        image: "🥦",
        popular: false
    },
    {
        id: 8,
        name: "ไอศกรีมวานิลลา",
        price: 35,
        category: "ของหวาน",
        image: "🍨",
        popular: false
    },
    {
        id: 9,
        name: "ชาไทย",
        price: 30,
        category: "เครื่องดื่ม",
        image: "🧋",
        popular: true
    }
];

let cart = [];
let selectedCategory = "ทั้งหมด";
let reviews = [];

const menuGrid = document.getElementById("menuGrid");
const popularGrid = document.getElementById("popularGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

function renderFoods() {
    let result = [...foods];

    if (selectedCategory !== "ทั้งหมด") {
        result = result.filter(food => food.category === selectedCategory);
    }

    const keyword = searchInput.value.trim().toLowerCase();

    if (keyword) {
        result = result.filter(food => food.name.toLowerCase().includes(keyword));
    }

    if (sortSelect.value === "low") {
        result.sort((a, b) => a.price - b.price);
    } else if (sortSelect.value === "high") {
        result.sort((a, b) => b.price - a.price);
    }

    menuGrid.innerHTML = "";

    if (result.length === 0) {
        menuGrid.innerHTML = "<p>ไม่พบเมนูอาหาร</p>";
        return;
    }

    result.forEach(food => {
        menuGrid.innerHTML += `
            <div class="food-card">
                <div class="food-image">${food.image}</div>
                <div class="food-info">
                    <h3>${food.name}</h3>
                    <p>${food.category}</p>
                    <div class="food-bottom">
                        <span class="food-price">${food.price} บาท</span>
                        <button class="add-button" onclick="addToCart(${food.id})">+ เพิ่ม</button>
                    </div>
                </div>
            </div>
        `;
    });
}

function renderPopular() {
    popularGrid.innerHTML = "";

    foods.filter(food => food.popular).forEach(food => {
        popularGrid.innerHTML += `
            <div class="food-card">
                <div class="food-image">${food.image}</div>
                <div class="food-info">
                    <h3>${food.name}</h3>
                    <p>${food.category}</p>
                    <div class="food-bottom">
                        <span class="food-price">${food.price} บาท</span>
                        <button class="add-button" onclick="addToCart(${food.id})">+ เพิ่ม</button>
                    </div>
                </div>
            </div>
        `;
    });
}

function addToCart(id) {
    const food = foods.find(item => item.id === id);
    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    renderCart();
}

function changeQuantity(id, amount) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    renderCart();
}

function renderCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartSubtotal = document.getElementById("cartSubtotal");
    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>ยังไม่มีสินค้าในตะกร้า</p>";
    }

    cart.forEach(item => {
        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>
                    <p>${item.price} บาท</p>
                </div>
                <div class="quantity-control">
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
        `;
    });

    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = cart.length > 0 ? 20 : 0;

    cartCount.textContent = count;
    cartSubtotal.textContent = subtotal + " บาท";
    cartTotal.textContent = subtotal + shipping + " บาท";
    document.getElementById("checkoutTotal").textContent = subtotal + shipping + " บาท";
}

document.querySelectorAll(".category-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".category-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        selectedCategory = button.dataset.category;
        renderFoods();
    });
});

searchInput.addEventListener("input", renderFoods);
sortSelect.addEventListener("change", renderFoods);

document.getElementById("cartButton").addEventListener("click", () => {
    document.getElementById("cartOverlay").classList.add("show");
});

document.getElementById("closeCart").addEventListener("click", () => {
    document.getElementById("cartOverlay").classList.remove("show");
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("กรุณาเลือกสินค้า");
        return;
    }

    document.getElementById("cartOverlay").classList.remove("show");
    document.getElementById("checkoutModal").classList.add("show");
});

document.getElementById("closeCheckout").addEventListener("click", () => {
    document.getElementById("checkoutModal").classList.remove("show");
});

document.getElementById("checkoutForm").addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("customerName").value;
    const phone = document.getElementById("customerPhone").value;
    const address = document.getElementById("customerAddress").value;

    alert(
        "สั่งซื้อสำเร็จ!\n" +
        "ชื่อ: " + name + "\n" +
        "เบอร์โทร: " + phone + "\n" +
        "ที่อยู่: " + address
    );

    cart = [];
    renderCart();

    event.target.reset();
    document.getElementById("checkoutModal").classList.remove("show");
});

document.getElementById("reviewForm").addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("reviewName").value;
    const rating = Number(document.getElementById("reviewRating").value);
    const message = document.getElementById("reviewMessage").value;

    reviews.unshift({
        name,
        rating,
        message
    });

    renderReviews();
    event.target.reset();
});

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function renderReviews() {
    const reviewList = document.getElementById("reviewList");
    const reviewCount = document.getElementById("reviewCount");
    const averageRating = document.getElementById("averageRating");

    reviewList.innerHTML = "";

    if (reviews.length === 0) {
        reviewList.innerHTML = "<p>ยังไม่มีรีวิว</p>";
    }

    reviews.forEach(review => {
        reviewList.innerHTML += `
            <div class="review-card">
                <h4>${escapeHTML(review.name)}</h4>
                <div class="review-stars">${"★".repeat(review.rating)}</div>
                <p>${escapeHTML(review.message)}</p>
            </div>
        `;
    });

    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    const average = reviews.length > 0 ? (total / reviews.length).toFixed(1) : "5.0";

    averageRating.textContent = average;
    reviewCount.textContent = reviews.length + " รีวิว";
}

document.getElementById("mobileMenu").addEventListener("click", () => {
    document.getElementById("mainNav").classList.toggle("show");
});

document.querySelectorAll("#mainNav a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("mainNav").classList.remove("show");
    });
});

document.getElementById("accountBtn").addEventListener("click", () => {
    alert("ระบบเข้าสู่ระบบกำลังพัฒนา");
});

renderFoods();
renderPopular();
renderCart();
renderReviews();
