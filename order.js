
const foods = [
    { id: 1, name: "ข้าวกะเพราหมูสับ", price: 55, emoji: "🍛", popular: true },
    { id: 2, name: "ข้าวไข่เจียวหมูสับ", price: 45, emoji: "🍳", popular: true },
    { id: 3, name: "ข้าวผัดกุ้ง", price: 65, emoji: "🍤", popular: true },
    { id: 4, name: "ผัดซีอิ๊วหมู", price: 55, emoji: "🍜", popular: false },
    { id: 5, name: "ราดหน้าหมู", price: 55, emoji: "🥘", popular: false },
    { id: 6, name: "ต้มยำกุ้ง", price: 85, emoji: "🍲", popular: true },
    { id: 7, name: "ผัดผักรวม", price: 50, emoji: "🥦", popular: false },
    { id: 8, name: "ไอศกรีมวานิลลา", price: 35, emoji: "🍨", popular: false },
    { id: 9, name: "ชาไทย", price: 30, emoji: "🧋", popular: true }
];

const SHIPPING_FEE = 20;

let cart = JSON.parse(localStorage.getItem("tamSangCart")) || [];
let address = JSON.parse(localStorage.getItem("tamSangAddress")) || {};
let selectedPayment = localStorage.getItem("tamSangPayment") || "";

function saveCart() {
    localStorage.setItem("tamSangCart", JSON.stringify(cart));
}

function formatPrice(price) {
    return price.toLocaleString("th-TH") + " บาท";
}

function getFood(id) {
    return foods.find(food => food.id === Number(id));
}

function getSubtotal() {
    return cart.reduce((total, item) => {
        const food = getFood(item.id);
        return total + (food ? food.price * item.quantity : 0);
    }, 0);
}

function getItemCount() {
    return cart.reduce((total, item) => total + item.quantity, 0);
}

function renderOrder() {
    const orderItems = document.getElementById("orderItems");

    cart = cart.filter(item => getFood(item.id) && item.quantity > 0);
    saveCart();

    if (cart.length === 0) {
        alert("ไม่มีสินค้าในตะกร้า กรุณาเลือกอาหารก่อน");
        window.location.href = "index.html";
        return;
    }

    orderItems.innerHTML = cart.map(item => {
        const food = getFood(item.id);
        const itemTotal = food.price * item.quantity;

        return `
            <div class="order-product">
                <div class="order-product-image">
                    ${food.emoji}
                </div>

                <div class="order-product-info">
                    <h3>${food.name}</h3>
                    <p>${formatPrice(food.price)} / จาน</p>

                    ${item.note ? `<p>หมายเหตุ: ${item.note}</p>` : ""}

                    <div class="order-product-actions">
                        <button class="edit-product-button" data-edit="${food.id}">
                            แก้ไข
                        </button>

                        <div class="quantity-control">
                            <button data-quantity="${food.id}" data-amount="-1">-</button>
                            <span>${item.quantity}</span>
                            <button data-quantity="${food.id}" data-amount="1">+</button>
                        </div>
                    </div>
                </div>

                <div class="order-product-price">
                    ${formatPrice(itemTotal)}
                </div>
            </div>
        `;
    }).join("");

    document.getElementById("orderItemCount").textContent =
        getItemCount() + " รายการ";

    renderPrice();
    renderPopularFoods();
    renderAddress();
    renderPayment();
    renderCartCount();
}

function renderPrice() {
    const subtotal = getSubtotal();
    const shipping = cart.length > 0 ? SHIPPING_FEE : 0;
    const discount = 0;
    const total = subtotal + shipping - discount;

    document.getElementById("orderSubtotal").textContent = formatPrice(subtotal);
    document.getElementById("orderShipping").textContent = formatPrice(shipping);
    document.getElementById("orderDiscount").textContent = formatPrice(discount);
    document.getElementById("orderTotal").textContent = formatPrice(total);
}

function renderPopularFoods() {
    const popularGrid = document.getElementById("popularOrderGrid");

    const popularFoods = foods.filter(food => food.popular);

    popularGrid.innerHTML = popularFoods.map(food => `
        <div class="popular-order-item">
            <div class="food-emoji">${food.emoji}</div>
            <h4>${food.name}</h4>
            <p>${formatPrice(food.price)}</p>
            <button data-add="${food.id}">+ เพิ่ม</button>
        </div>
    `).join("");
}

function renderAddress() {
    const display = document.getElementById("addressDisplay");

    if (address.name && address.phone && address.address) {
        display.innerHTML = `
            <strong>${address.name}</strong>
            <p>${address.phone}</p>
            <p>${address.address}</p>
        `;
    } else {
        display.innerHTML = "<p>กรุณาเพิ่มที่อยู่จัดส่ง</p>";
    }

    document.getElementById("customerName").value = address.name || "";
    document.getElementById("customerPhone").value = address.phone || "";
    document.getElementById("customerAddress").value = address.address || "";
}

function renderPayment() {
    document.getElementById("selectedPayment").textContent =
        selectedPayment || "ยังไม่ได้เลือก";
}

function renderCartCount() {
    const count = document.getElementById("cartCount");
    if (count) count.textContent = getItemCount();
}

function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === Number(id));

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        if (confirm("ต้องการนำเมนูนี้ออกจากตะกร้าหรือไม่?")) {
            cart = cart.filter(product => product.id !== Number(id));
        } else {
            item.quantity = 1;
        }
    }

    saveCart();
    renderOrder();
}

function addToCart(id) {
    const food = getFood(id);
    if (!food) return;

    const item = cart.find(product => product.id === food.id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            id: food.id,
            quantity: 1
        });
    }

    saveCart();
    renderOrder();
}

function editProduct(id) {
    const item = cart.find(product => product.id === Number(id));
    if (!item) return;

    const note = prompt(
        "กรอกหมายเหตุสำหรับเมนูนี้ เช่น ไม่ใส่ผัก หรือไม่เผ็ด",
        item.note || ""
    );

    if (note === null) return;

    item.note = note.trim();
    saveCart();
    renderOrder();
}

document.addEventListener("click", event => {
    const quantityButton = event.target.closest("[data-quantity]");

    if (quantityButton) {
        changeQuantity(
            quantityButton.dataset.quantity,
            Number(quantityButton.dataset.amount)
        );
    }

    const addButton = event.target.closest("[data-add]");

    if (addButton) {
        addToCart(addButton.dataset.add);
    }

    const editButton = event.target.closest("[data-edit]");

    if (editButton) {
        editProduct(editButton.dataset.edit);
    }
});

document.getElementById("editAddress").addEventListener("click", () => {
    document.getElementById("addressForm").classList.toggle("show");
});

document.getElementById("saveAddress").addEventListener("click", () => {
    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const customerAddress = document.getElementById("customerAddress").value.trim();

    if (!name || !phone || !customerAddress) {
        alert("กรุณากรอกข้อมูลที่อยู่ให้ครบถ้วน");
        return;
    }

    if (!/^[0-9]{9,10}$/.test(phone)) {
        alert("กรุณากรอกเบอร์โทรศัพท์ 9-10 หลัก");
        return;
    }

    address = {
        name,
        phone,
        address: customerAddress
    };

    localStorage.setItem("tamSangAddress", JSON.stringify(address));

    document.getElementById("addressForm").classList.remove("show");

    renderAddress();
    alert("บันทึกที่อยู่เรียบร้อยแล้ว");
});

document.getElementById("confirmOrder").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("ไม่มีสินค้าในตะกร้า");
        return;
    }

    if (!address.name || !address.phone || !address.address) {
        alert("กรุณาเพิ่มที่อยู่จัดส่งก่อน");
        document.getElementById("addressForm").classList.add("show");
        return;
    }

    if (!selectedPayment) {
        alert("กรุณาเลือกวิธีชำระเงินก่อน");
        window.location.href = "payment.html";
        return;
    }

    const subtotal = getSubtotal();
    const shipping = SHIPPING_FEE;
    const total = subtotal + shipping;

    const order = {
        orderId: "TS" + Date.now(),
        date: new Date().toLocaleString("th-TH"),
        customer: address,
        paymentMethod: selectedPayment,
        items: cart.map(item => {
            const food = getFood(item.id);

            return {
                ...food,
                quantity: item.quantity,
                note: item.note || ""
            };
        }),
        subtotal,
        shipping,
        total
    };

    localStorage.setItem("tamSangLastOrder", JSON.stringify(order));

    cart = [];
    saveCart();

    localStorage.removeItem("tamSangPayment");

    alert(
        "สั่งซื้อสำเร็จ!\n" +
        "หมายเลขคำสั่งซื้อ: " + order.orderId + "\n" +
        "ยอดชำระทั้งหมด: " + formatPrice(total)
    );

    window.location.href = "index.html";
});

renderOrder();
