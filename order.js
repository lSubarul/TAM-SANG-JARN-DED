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

const ORDER_TRANSLATIONS = {
 th:{home:"หน้าแรก",popular:"เมนูยอดนิยม",menu:"เมนูอาหาร",about:"เกี่ยวกับเรา",reviews:"รีวิว",login:"เข้าสู่ระบบ",logout:"ออกจากระบบ",cart:"ตะกร้า",orderTitle:"รายการอาหารที่สั่ง",addMore:"+ สั่งอาหารเพิ่ม",deliveryAddress:"ที่อยู่จัดส่ง",edit:"แก้ไข",summary:"สรุปคำสั่งซื้อ",foodSubtotal:"ยอดรวมอาหาร",shipping:"ค่าจัดส่ง",discount:"ส่วนลด",grandTotal:"ยอดชำระสุทธิ",paymentMethod:"วิธีชำระเงิน",choosePayment:"เลือกวิธีชำระเงิน →",payWith:"ชำระโดย",confirmOrder:"ยืนยันคำสั่งซื้อ",recipient:"ชื่อผู้รับ",phone:"เบอร์โทรศัพท์",address:"ที่อยู่จัดส่ง",saveAddress:"บันทึกที่อยู่",currency:"บาท",items:"รายการ",perPlate:"/ จาน",options:"ตัวเลือก",note:"หมายเหตุ",editNote:"แก้ไขรายการ",add:"+ เพิ่ม",noAddress:"กรุณาเพิ่มที่อยู่จัดส่ง",notSelected:"ยังไม่ได้เลือก",editTitle:"แก้ไข",basePrice:"ราคาเริ่มต้น",noOptions:"เมนูนี้ไม่มีตัวเลือกเสริม",saveChanges:"บันทึกการเปลี่ยนแปลง",cancel:"ยกเลิก"},
 en:{home:"Home",popular:"Popular",menu:"Menu",about:"About Us",reviews:"Reviews",login:"Login",logout:"Logout",cart:"Cart",orderTitle:"Your Order",addMore:"+ Add More Items",deliveryAddress:"Delivery Address",edit:"Edit",summary:"Order Summary",foodSubtotal:"Food Subtotal",shipping:"Delivery Fee",discount:"Discount",grandTotal:"Grand Total",paymentMethod:"Payment Method",choosePayment:"Choose Payment →",payWith:"Pay with",confirmOrder:"Place Order",recipient:"Recipient name",phone:"Phone number",address:"Delivery address",saveAddress:"Save Address",currency:"THB",items:"items",perPlate:"/ plate",options:"Options",note:"Note",editNote:"Edit Item",add:"+ Add",noAddress:"Please add a delivery address",notSelected:"Not selected",editTitle:"Edit",basePrice:"Base price",noOptions:"No extra options for this item",saveChanges:"Save Changes",cancel:"Cancel"}
};
let orderLanguage = ["th","en"].includes(localStorage.getItem("tamSangLanguage")) ? localStorage.getItem("tamSangLanguage") : "th";
function ot(key) {
    return ORDER_TRANSLATIONS[orderLanguage]?.[key] || ORDER_TRANSLATIONS.th[key] || key;
}
function changeOrderLanguage(language) {
 orderLanguage = ORDER_TRANSLATIONS[language] ? language : "th";
 localStorage.setItem("tamSangLanguage", orderLanguage); document.documentElement.lang = orderLanguage;
 document.querySelectorAll("[data-i18n]").forEach(el => { const value=ot(el.dataset.i18n); if(value) el.textContent=value; });
 document.querySelectorAll("[data-i18n-placeholder]").forEach(el => { el.placeholder=ot(el.dataset.i18nPlaceholder); });
 const select=document.getElementById("languageSelect"); if(select) select.value=orderLanguage;
 renderOrder(); renderAddress(); renderPayment();
}


function readStoredJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
        console.warn(`Ignoring invalid local data: ${key}`, error);
        localStorage.removeItem(key);
        return fallback;
    }
}
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
}

let foods = [...FALLBACK_FOODS];
let cart = readStoredJSON("tamSangCart", []);
let address = readStoredJSON("tamSangAddress", {});
if (!address || typeof address !== "object" || Array.isArray(address)) address = {};
let selectedPayment = localStorage.getItem("tamSangPayment") || "";
let editingOrderItemIndex = null;
let orderAuthToken = localStorage.getItem("tamSangToken") || "";
let orderCurrentUser = null;
const orderAuthHeaders = () => ({ "Content-Type": "application/json", ...(orderAuthToken ? { Authorization: `Bearer ${orderAuthToken}` } : {}) });
cart = Array.isArray(cart) ? cart.filter(item => item && Number.isSafeInteger(Number(item.id)) && Number(item.id) > 0 && Number(item.quantity) > 0).map(item => ({ ...item, id: Number(item.id), quantity: Math.max(1, Math.min(99, Math.floor(Number(item.quantity)))) })) : [];

const saveCart = () => localStorage.setItem("tamSangCart", JSON.stringify(cart));
const formatPrice = price => price.toLocaleString(orderLanguage === "en" ? "en-US" : "th-TH") + " " + ot("currency");
const getFood = id => foods.find(food => food.id === Number(id));
const getFoodDisplayName = food => orderLanguage === "en" && food?.nameEn ? food.nameEn : (food?.name || "");
const getUnitPrice = (food, item) => Number(food.price || 0) + (item.selectedOptions || []).reduce((sum, selected) => {
    const trustedOption = (food.options || []).find(option => option.label === selected.label);
    return sum + (trustedOption ? Number(trustedOption.price) || 0 : 0);
}, 0);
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


function openOrderEdit(index) {
    const item = cart[index]; const food = item && getFood(item.id); if (!item || !food) return;
    editingOrderItemIndex = index;
    document.getElementById("orderEditTitle").textContent = `${ot("editTitle")} ${orderLanguage === "en" && food.nameEn ? food.nameEn : food.name}`;
    document.getElementById("orderEditBasePrice").textContent = `${ot("basePrice")} ${formatPrice(Number(food.price) || 0)}`;
    document.getElementById("orderEditNote").value = item.note || "";
    const selected = new Set((item.selectedOptions || []).map(option => option.label));
    const options = Array.isArray(food.options) ? food.options : [];
    document.getElementById("orderEditOptions").innerHTML = options.length ? options.map(option => `
      <label class="order-edit-option"><input type="checkbox" class="order-edit-option-check" value="${escapeHTML(option.label)}" ${selected.has(option.label) ? "checked" : ""}><span>${escapeHTML(option.label)}</span><strong>+${formatPrice(Number(option.price) || 0)}</strong></label>
    `).join("") : `<p class="order-edit-no-options">${ot("noOptions")}</p>`;
    const modal = document.getElementById("orderEditModal"); modal.classList.add("show"); modal.setAttribute("aria-hidden", "false");
}
function closeOrderEdit() {
    const modal = document.getElementById("orderEditModal"); modal.classList.remove("show"); modal.setAttribute("aria-hidden", "true"); editingOrderItemIndex = null;
}
document.getElementById("saveOrderEdit")?.addEventListener("click", () => {
    const item = cart[editingOrderItemIndex]; if (!item) return closeOrderEdit();
    const food = getFood(item.id); const selected = [...document.querySelectorAll(".order-edit-option-check:checked")].map(input => {
      const option = (food.options || []).find(candidate => candidate.label === input.value); return option ? { label: option.label, price: Number(option.price) || 0 } : null;
    }).filter(Boolean);
    item.selectedOptions = selected; item.note = document.getElementById("orderEditNote").value.trim().slice(0,300);
    saveCart(); closeOrderEdit(); renderOrder();
});
document.getElementById("closeOrderEdit")?.addEventListener("click", closeOrderEdit);
document.getElementById("cancelOrderEdit")?.addEventListener("click", closeOrderEdit);
document.getElementById("orderEditModal")?.addEventListener("click", event => { if (event.target.id === "orderEditModal") closeOrderEdit(); });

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
        const optText = (item.selectedOptions || []).map(o => `+${escapeHTML(o.label)} (${Number(o.price) || 0})`).join(", ");
        return `
            <div class="order-product">
                <div class="order-product-image">${food.image && /^(https?:\/\/|data:image\/(png|jpeg|webp);base64,)/i.test(food.image) ? `<img loading="lazy" src="${escapeHTML(food.image)}" alt="${escapeHTML(getFoodDisplayName(food))}" style="width:100%;height:100%;object-fit:cover;border-radius:5px;">` : escapeHTML(food.emoji || "🍽️")}</div>
                <div class="order-product-info">
                    <h3>${escapeHTML(getFoodDisplayName(food))}</h3>
                    <p>${formatPrice(unitPrice)} / จาน</p>
                    ${optText ? `<p>${ot("options")}: ${optText}</p>` : ""}
                    ${item.note ? `<p>${ot("note")}: ${escapeHTML(item.note)}</p>` : ""}
                    <div class="order-product-actions">
                        <button type="button" class="edit-product-button" data-edit-idx="${idx}">${ot("editNote")}</button>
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

    document.getElementById("orderItemCount").textContent = `${getItemCount()} ${ot("items")}`;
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
    const grid = document.getElementById("popularOrderGrid");
    if (!grid) return;

    grid.innerHTML = foods.filter(food => food.popular).map(food => {
        const hasImage = typeof food.image === "string" && /^(https?:\/\/|data:image\/(png|jpeg|webp);base64,)/i.test(food.image);
        const media = hasImage
            ? `<img loading="lazy" src="${escapeHTML(food.image)}" alt="${escapeHTML(getFoodDisplayName(food))}" class="popular-order-photo">`
            : `<span class="popular-order-emoji">${escapeHTML(food.emoji || "🍽️")}</span>`;

        return `
            <div class="popular-order-item">
                <div class="popular-order-media">${media}</div>
                <h4>${escapeHTML(getFoodDisplayName(food))}</h4>
                <p>${formatPrice(Number(food.price) || 0)}</p>
                <button type="button" data-add="${food.id}">${ot("add")}</button>
            </div>
        `;
    }).join("");
}

function renderAddress() {
    const display = document.getElementById("addressDisplay");
    display.innerHTML = (address.name && address.phone && address.address)
        ? `<strong>${escapeHTML(address.name)}</strong><p>${escapeHTML(address.phone)}</p><p>${escapeHTML(address.address)}</p>`
        : `<p>${ot("noAddress")}</p>`;
    document.getElementById("customerName").value = address.name || "";
    document.getElementById("customerPhone").value = address.phone || "";
    document.getElementById("customerAddress").value = address.address || "";
}

function renderPayment() {
    document.getElementById("selectedPayment").textContent = selectedPayment || ot("notSelected");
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
        const delta = Number(qtyBtn.dataset.amount);
        if (delta > 0 && item.quantity >= 99) return alert("สั่งเมนูนี้ได้สูงสุด 99 จานต่อรายการ");
        item.quantity += delta;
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
        openOrderEdit(idx);
    }
});


document.getElementById("languageSelect")?.addEventListener("change", e => changeOrderLanguage(e.target.value));

document.getElementById("mobileMenu")?.addEventListener("click", () => {
    document.getElementById("mainNav")?.classList.toggle("show");
});
async function syncOrderAccount() {
    const button = document.getElementById("accountBtn");
    const logout = document.getElementById("orderLogoutBtn");
    if (!button) return;
    orderCurrentUser = readStoredJSON("tamSangUser", null);
    if (orderAuthToken && API_BASE) {
        try {
            const response = await fetch(`${API_BASE}/api/auth/me`, { headers: orderAuthHeaders() });
            if (response.ok) {
                const data = await response.json();
                orderCurrentUser = data.user;
                localStorage.setItem("tamSangUser", JSON.stringify(orderCurrentUser));
            } else if (response.status === 401) {
                orderAuthToken = ""; orderCurrentUser = null;
                localStorage.removeItem("tamSangToken"); localStorage.removeItem("tamSangUser");
            }
        } catch (error) { console.warn("Session verification deferred:", error.message); }
    }
    if (orderCurrentUser && orderAuthToken) {
        button.textContent = orderCurrentUser.role === "admin" ? `Admin · ${orderCurrentUser.name}` : `บัญชี · ${orderCurrentUser.name}`;
        if (logout) logout.hidden = false;
        loadMyOrders();
    } else {
        button.textContent = "เข้าสู่ระบบ";
        if (logout) logout.hidden = true;
    }
}

async function loadMyOrders() {
    const section = document.getElementById("myOrdersSection");
    const list = document.getElementById("myOrdersList");
    if (!section || !list || !orderAuthToken || !API_BASE) return;
    section.hidden = false;
    list.innerHTML = '<p class="account-orders-muted">กำลังโหลดประวัติคำสั่งซื้อ...</p>';
    try {
        const response = await fetch(`${API_BASE}/api/orders/mine`, { headers: orderAuthHeaders() });
        if (!response.ok) throw new Error(response.status === 401 ? "เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่" : "โหลดประวัติไม่สำเร็จ");
        const orders = await response.json();
        list.innerHTML = orders.length ? orders.map(order => `<article class="account-order-card"><div><strong>${escapeHTML(order.orderId)}</strong><small>${new Date(order.createdAt).toLocaleString("th-TH")}</small></div><span class="account-order-status">${escapeHTML(order.status || "pending")}</span><p>${(order.items || []).map(item => `${escapeHTML(item.name)} × ${Number(item.quantity) || 0}`).join(" · ")}</p><b>${formatPrice(Number(order.total) || 0)}</b></article>`).join("") : '<p class="account-orders-muted">ยังไม่มีประวัติคำสั่งซื้อจากบัญชีนี้</p>';
    } catch (error) { list.innerHTML = `<p class="account-orders-muted">${escapeHTML(error.message)}</p>`; }
}

document.getElementById("accountBtn")?.addEventListener("click", () => {
    if (orderCurrentUser && orderAuthToken) {
        document.getElementById("myOrdersSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
        loadMyOrders();
    } else window.location.href = "index.html#login";
});
document.getElementById("orderLogoutBtn")?.addEventListener("click", () => {
    localStorage.removeItem("tamSangToken"); localStorage.removeItem("tamSangUser");
    orderAuthToken = ""; orderCurrentUser = null; syncOrderAccount();
});
window.addEventListener("storage", event => {
    if (["tamSangToken", "tamSangUser"].includes(event.key)) {
        orderAuthToken = localStorage.getItem("tamSangToken") || "";
        syncOrderAccount();
    }
});

document.getElementById("editAddress").addEventListener("click", () => document.getElementById("addressForm").classList.toggle("show"));
document.getElementById("saveAddress").addEventListener("click", () => {
    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const addr = document.getElementById("customerAddress").value.trim();
    if (!name || !phone || !addr) return alert("กรุณากรอกข้อมูลที่อยู่ให้ครบถ้วน");
    if (name.length > 100 || addr.length > 500) return alert("ชื่อหรือที่อยู่ยาวเกินกำหนด");
    if (!/^(0[0-9]{8,9})$/.test(phone)) return alert("กรุณากรอกเบอร์โทรศัพท์ 9-10 หลัก");
    address = { name, phone, address: addr };
    localStorage.setItem("tamSangAddress", JSON.stringify(address));
    document.getElementById("addressForm").classList.remove("show");
    renderAddress();
    alert("บันทึกที่อยู่เรียบร้อยแล้ว");
});

document.getElementById("confirmOrder").addEventListener("click", async () => {
    const confirmButton = document.getElementById("confirmOrder");
    if (confirmButton.disabled) return;
    if (!API_BASE) return alert("ระบบสั่งซื้อยังไม่ได้เชื่อมต่อ Server กรุณาติดต่อผู้ดูแลร้าน");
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

    confirmButton.disabled = true;
    confirmButton.textContent = "กำลังบันทึกคำสั่งซื้อ...";
    try {
        const res = await fetch(`${API_BASE}/api/orders`, {
            method: "POST",
            headers: orderAuthHeaders(),
            body: JSON.stringify(order)
        });
        const result = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(result.message || "บันทึกคำสั่งซื้อไม่สำเร็จ");
        order.orderId = result.orderId || order.orderId;
        order.subtotal = Number(result.subtotal ?? order.subtotal);
        order.shipping = Number(result.shipping ?? order.shipping);
        order.total = Number(result.total ?? order.total);
        order.items = result.order?.items || order.items;
        localStorage.setItem("tamSangLastOrder", JSON.stringify(order));
        cart = [];
        saveCart();
        localStorage.removeItem("tamSangPayment");
        alert(`สั่งซื้อสำเร็จ!\nหมายเลขคำสั่งซื้อ: ${order.orderId}\nยอดชำระทั้งหมด: ${formatPrice(order.total)}`);
        window.location.href = "index.html";
    } catch (err) {
        alert("ส่งคำสั่งซื้อไม่สำเร็จ: " + err.message);
    } finally {
        confirmButton.disabled = false;
        confirmButton.textContent = "ยืนยันคำสั่งซื้อ";
    }
});

changeOrderLanguage(orderLanguage);
loadFoodsFromAPI().then(() => { renderOrder(); return syncOrderAccount(); }).catch(error => { console.error(error); renderOrder(); syncOrderAccount(); });