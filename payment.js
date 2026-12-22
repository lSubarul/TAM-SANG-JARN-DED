
const paymentOptions = document.querySelectorAll(
    'input[name="paymentMethod"]'
);

const savedPayment = localStorage.getItem("tamSangPayment");

if (savedPayment) {
    const selectedOption = document.querySelector(
        `input[name="paymentMethod"][value="${savedPayment}"]`
    );

    if (selectedOption) {
        selectedOption.checked = true;
    }
}

document.getElementById("savePayment").addEventListener("click", () => {
    const selected = document.querySelector(
        'input[name="paymentMethod"]:checked'
    );

    if (!selected) {
        alert("กรุณาเลือกวิธีชำระเงิน");
        return;
    }

    localStorage.setItem("tamSangPayment", selected.value);

    alert("บันทึกวิธีชำระเงินเรียบร้อยแล้ว");

    window.location.href = "order.html";
});

document.getElementById("backPayment").addEventListener("click", () => {
    window.location.href = "order.html";
});

document.getElementById("mobileMenu").addEventListener("click", () => {
    document.getElementById("mainNav").classList.toggle("show");
});

document.getElementById("accountBtn").addEventListener("click", () => {
    alert("ระบบเข้าสู่ระบบกำลังพัฒนา");
});

document.getElementById("languageSelect").value =
    localStorage.getItem("tamSangLanguage") || "th";

document.getElementById("languageSelect").addEventListener("change", event => {
    localStorage.setItem("tamSangLanguage", event.target.value);
});

const cart = JSON.parse(localStorage.getItem("tamSangCart")) || [];

document.getElementById("cartCount").textContent =
    cart.reduce((total, item) => total + item.quantity, 0);
