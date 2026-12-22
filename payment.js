function readStoredJSON(key, fallback) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
    catch (error) { localStorage.removeItem(key); return fallback; }
}
const savedPayment = localStorage.getItem("tamSangPayment");
const storedCart = readStoredJSON("tamSangCart", []);
const cartItems = Array.isArray(storedCart) ? storedCart : [];
if (cartItems.length === 0) {
    alert("ตะกร้าของคุณยังว่าง กรุณาเลือกอาหารก่อน");
    window.location.replace("index.html#menu");
}
if (savedPayment) {
    const selectedOption = [...document.querySelectorAll('input[name="paymentMethod"]')].find(input => input.value === savedPayment);
    if (selectedOption) selectedOption.checked = true;
}

document.getElementById("savePayment").addEventListener("click", () => {
    const selected = document.querySelector('input[name="paymentMethod"]:checked');
    if (!selected) return alert("กรุณาเลือกวิธีชำระเงิน");
    localStorage.setItem("tamSangPayment", selected.value);
    alert("บันทึกวิธีชำระเงินเรียบร้อยแล้ว");
    window.location.href = "order.html";
});

document.getElementById("backPayment").addEventListener("click", () => { window.location.href = "order.html"; });

const langSelect = document.getElementById("languageSelect");
langSelect.value = localStorage.getItem("tamSangLanguage") || "th";
langSelect.addEventListener("change", e => localStorage.setItem("tamSangLanguage", e.target.value));

const cart = cartItems;
document.getElementById("cartCount").textContent = cart.reduce((sum, item) => sum + (Number(item?.quantity) || 0), 0);