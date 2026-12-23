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

const paymentTranslations = {
 th:{home:"หน้าแรก",popular:"เมนูยอดนิยม",menu:"เมนูอาหาร",about:"เกี่ยวกับเรา",reviews:"รีวิว",cart:"ตะกร้า",title:"เลือกวิธีชำระเงิน",description:"กรุณาเลือกช่องทางการชำระเงินที่ต้องการ",cod:"เงินสดปลายทาง",codDesc:"ชำระเงินเมื่อได้รับอาหาร",bank:"โอนเงินผ่านธนาคาร",bankDesc:"ชำระเงินผ่านบัญชีธนาคาร",promptpay:"PromptPay",promptpayDesc:"ชำระเงินผ่าน QR Code",back:"ย้อนกลับ",save:"ยืนยันวิธีชำระเงิน",return:"← กลับหน้าสรุปคำสั่งซื้อ"},
 en:{home:"Home",popular:"Popular",menu:"Menu",about:"About Us",reviews:"Reviews",cart:"Cart",title:"Choose Payment Method",description:"Please select your preferred payment method.",cod:"Cash on Delivery",codDesc:"Pay when your food arrives",bank:"Bank Transfer",bankDesc:"Pay via bank account",promptpay:"PromptPay",promptpayDesc:"Pay using a QR code",back:"Back",save:"Confirm Payment Method",return:"← Back to Order Summary"}
};
const langSelect = document.getElementById("languageSelect");
function changePaymentLanguage(language) {
 const lang = paymentTranslations[language] ? language : "th";
 localStorage.setItem("tamSangLanguage", lang); document.documentElement.lang=lang; langSelect.value=lang;
 document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent=paymentTranslations[lang][el.dataset.i18n] || el.textContent; });
}
changePaymentLanguage(localStorage.getItem("tamSangLanguage") || "th");
langSelect.addEventListener("change", e => changePaymentLanguage(e.target.value));

const cart = cartItems;
document.getElementById("cartCount").textContent = cart.reduce((sum, item) => sum + (Number(item?.quantity) || 0), 0);