const FALLBACK_FOODS = [
    { id: 1, name: "ข้าวกะเพราหมูสับ", price: 55, emoji: "🍛", popular: true, options: [{ label: "เพิ่มข้าว", price: 10 }, { label: "เพิ่มหมูสับ", price: 15 }, { label: "ไข่ดาว", price: 10 }] },
    { id: 2, name: "ข้าวไข่เจียวหมูสับ", price: 45, emoji: "🍳", popular: true, options: [{ label: "เพิ่มข้าว", price: 10 }, { label: "เพิ่มหมูสับ", price: 15 }, { label: "เพิ่มไข่", price: 10 }] },
    { id: 3, name: "ข้าวผัดกุ้ง", price: 65, emoji: "🍤", popular: true, options: [{ label: "เพิ่มข้าว", price: 10 }, { label: "เพิ่มกุ้ง", price: 20 }, { label: "ไข่ดาว", price: 10 }] },
    { id: 4, name: "ผัดซีอิ๊วหมู", price: 55, emoji: "🍜", popular: false, options: [{ label: "เพิ่มเส้น", price: 10 }, { label: "เพิ่มหมู", price: 15 }, { label: "เพิ่มผัก", price: 5 }] },
    { id: 5, name: "ราดหน้าหมู", price: 55, emoji: "🥘", popular: false, options: [{ label: "เพิ่มเส้น", price: 10 }, { label: "เพิ่มหมู", price: 15 }, { label: "เพิ่มผัก", price: 5 }] },
    { id: 6, name: "ต้มยำกุ้ง", price: 85, emoji: "🍲", popular: true, options: [{ label: "เพิ่มกุ้ง", price: 25 }, { label: "เพิ่มเห็ด", price: 15 }] },
    { id: 7, name: "ผัดผักรวม", price: 50, emoji: "🥦", popular: false, options: [{ label: "เพิ่มผัก", price: 10 }, { label: "เพิ่มหมู", price: 15 }] },
    { id: 8, name: "ไอศกรีมวานิลลา", price: 35, emoji: "🍨", popular: false, options: [{ label: "เพิ่มท็อปปิ้ง", price: 10 }] },
    { id: 9, name: "ชาไทย", price: 30, emoji: "🧋", popular: true, options: [{ label: "เพิ่มไข่มุก", price: 10 }, { label: "หวานน้อย", price: 0 }] }
];

const API_BASE = (window.APP_CONFIG?.API_BASE_URL || "").replace(/\/$/, "");
const SHIPPING_FEE = 20;

let foods = [...FALLBACK_FOODS];
let cart = JSON.parse(localStorage.getItem("tamSangCart")) || [];
let address = JSON.parse(localStorage.getItem("tamSangAddress")) || {};
let selectedPayment = localStorage.getItem("tamSangPayment") || "";

const saveCart = () => localStorage.setItem("tamSangCart", JSON.stringify(cart));
const formatPrice = price => price.toLocaleString("th-TH") + " บาท";
const getFood = id => foods.find(food => food.id === Number(id));
const getUnitPrice = (food, item) => Number(food.price || 0) + (item.selectedOptions || []).reduce((s, o) => s + Number(o.price || 0), 0);
const getSubtotal = () => cart.reduce((sum, item) => {
    const food = getFood(item.id);
    return sum + (food ? getUnitPrice(food, item) * item.quantity : 0);
}, 0);
const getItemCount = () => cart.reduce((sum, item) => sum + item.quantity, 0);

async function loadFoodsFromAPI() {
    if (!API_BASE) return;
    try {
        const res = await fetch(`${API_BASE}/api/foods`);
        if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data) && data.length > 0) foods = data;
        }
    } catch (err) {
        console.warn("Using fallback foods:", err.message);
    }
}

function renderOrder() {
    const orderItems = document.getElementById("orderItems");
    cart = cart.filter(item => getFood(item.id) && item.quantity > 0);
    saveCart();

    if (!cart.length) {
        alert("ไม่มีสินค้าในตะกร้า กรุณาเลือกอาหารก่อน");
        window.location.href = "index.html";
        return;
    }

    orderItems.innerHTML = cart.map((item, idx) => {
        const food = getFood(item.id);
        const unitPrice = getUnitPrice(food, item);
        const optText = (item.selectedOptions || []).map(o => `+${o.label} (${o.price})`).join(", ");
        return `
            <div class="order-product">
                <div class="order-product-image">${food.image ? `<img src="${food.image}" alt="${food.name}" style="width:100%;height:100%;object-fit:cover;border-radius:5px;">` : (food.emoji || "🍽️")}</div>
                <div class="order-product-info">
                    <h3>${food.name}</h3>
                    <p>${formatPrice(unitPrice)} / จาน</p>
                    ${optText ? `<p>ตัวเลือก: ${optText}</p>` : ""}
                    ${item.note ? `<p>หมายเหตุ: ${item.note}</p>` : ""}
                    <div class="order-product-actions">
                        <button type="button" class="edit-product-button" data-edit-idx="${idx}">แก้ไขหมายเหตุ</button>
                        <div class="quantity-control">
                            <button type="button" data-quantity-idx="${idx}" data-amount="-1">-</button>
                            <span>${item.quantity}</span>
                            <button type="button" data-quantity-idx="${idx}" data-amount="1">+</button>
                        </div>
                    </div>
                </div>
                <div class="order-product-price">${formatPrice(unitPrice * item.quantity)}</div>
            </div>
        `;
    }).join("");

    document.getElementById("orderItemCount").textContent = `${getItemCount()} รายการ`;
    renderPrice();
    renderPopularFoods();
    renderAddress();
    renderPayment();
    renderCartCount();
}

function renderPrice() {
    const subtotal = getSubtotal();
    const shipping = cart.length ? SHIPPING_FEE : 0;
    document.getElementById("orderSubtotal").textContent = formatPrice(subtotal);
    document.getElementById("orderShipping").textContent = formatPrice(shipping);
    document.getElementById("orderDiscount").textContent = formatPrice(0);
    document.getElementById("orderTotal").textContent = formatPrice(subtotal + shipping);
}

function renderPopularFoods() {
    document.getElementById("popularOrderGrid").innerHTML = foods.filter(f => f.popular).map(food => `
        <div class="popular-order-item">
            <div class="food-emoji">${food.emoji || "🍽️"}</div>
            <h4>${food.name}</h4>
            <p>${formatPrice(food.price)}</p>
            <button type="button" data-add="${food.id}">+ เพิ่ม</button>
        </div>
    `).join("");
}

function renderAddress() {
    const display = document.getElementById("addressDisplay");
    display.innerHTML = (address.name && address.phone && address.address)
        ? `<strong>${address.name}</strong><p>${address.phone}</p><p>${address.address}</p>`
        : "<p>กรุณาเพิ่มที่อยู่จัดส่ง</p>";
    document.getElementById("customerName").value = address.name || "";
    document.getElementById("customerPhone").value = address.phone || "";
    document.getElementById("customerAddress").value = address.address || "";
}

function renderPayment() {
    document.getElementById("selectedPayment").textContent = selectedPayment || "ยังไม่ได้เลือก";
}

function renderCartCount() {
    const el = document.getElementById("cartCount");
    if (el) el.textContent = getItemCount();
}

document.addEventListener("click", e => {
    const qtyBtn = e.target.closest("[data-quantity-idx]");
    if (qtyBtn) {
        const idx = Number(qtyBtn.dataset.quantityIdx);
        const item = cart[idx];
        if (!item) return;
        item.quantity += Number(qtyBtn.dataset.amount);
        if (item.quantity <= 0) {
            if (confirm("ต้องการนำเมนูนี้ออกจากตะกร้าหรือไม่?")) cart.splice(idx, 1);
            else item.quantity = 1;
        }
        saveCart();
        renderOrder();
    }

    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
        const food = getFood(addBtn.dataset.add);
        if (!food) return;
        cart.push({ id: food.id, quantity: 1, selectedOptions: [], note: "" });
        saveCart();
        renderOrder();
    }

    const editBtn = e.target.closest("[data-edit-idx]");
    if (editBtn) {
        const idx = Number(editBtn.dataset.editIdx);
        const item = cart[idx];
        if (!item) return;
        const note = prompt("กรอกหมายเหตุสำหรับเมนูนี้", item.note || "");
        if (note === null) return;
        item.note = note.trim();
        saveCart();
        renderOrder();
    }
});

document.getElementById("editAddress").addEventListener("click", () => document.getElementById("addressForm").classList.toggle("show"));
document.getElementById("saveAddress").addEventListener("click", () => {
    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const addr = document.getElementById("customerAddress").value.trim();
    if (!name || !phone || !addr) return alert("กรุณากรอกข้อมูลที่อยู่ให้ครบถ้วน");
    if (!/^[0-9]{9,10}$/.test(phone)) return alert("กรุณากรอกเบอร์โทรศัพท์ 9-10 หลัก");
    address = { name, phone, address: addr };
    localStorage.setItem("tamSangAddress", JSON.stringify(address));
    document.getElementById("addressForm").classList.remove("show");
    renderAddress();
    alert("บันทึกที่อยู่เรียบร้อยแล้ว");
});

document.getElementById("confirmOrder").addEventListener("click", async () => {
    if (!cart.length) return alert("ไม่มีสินค้าในตะกร้า");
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
    const total = subtotal + SHIPPING_FEE;
    const order = {
        orderId: "TS" + Date.now(),
        date: new Date().toLocaleString("th-TH"),
        customer: address,
        paymentMethod: selectedPayment,
        items: cart.map(item => {
            const food = getFood(item.id);
            return {
                id: food.id,
                name: food.name,
                price: getUnitPrice(food, item),
                quantity: item.quantity,
                selectedOptions: item.selectedOptions || [],
                note: item.note || ""
            };
        }),
        subtotal,
        shipping: SHIPPING_FEE,
        total
    };

    try {
        if (API_BASE) {
            const res = await fetch(`${API_BASE}/api/orders`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(order)
            });
            if (!res.ok) throw new Error("บันทึกคำสั่งซื้อไม่สำเร็จ");
        }
        localStorage.setItem("tamSangLastOrder", JSON.stringify(order));
        cart = [];
        saveCart();
        localStorage.removeItem("tamSangPayment");
        alert(`สั่งซื้อสำเร็จ!\nหมายเลขคำสั่งซื้อ: ${order.orderId}\nยอดชำระทั้งหมด: ${formatPrice(total)}`);
        window.location.href = "index.html";
    } catch (err) {
        alert("ส่งคำสั่งซื้อไม่สำเร็จ: " + err.message);
    }
});

loadFoodsFromAPI().then(renderOrder);