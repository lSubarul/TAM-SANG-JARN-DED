const foods = [
    {
        id: 1,
        name: "ข้าวกะเพราหมูสับ",
        price: 55,
        emoji: "🍛"
    },
    {
        id: 2,
        name: "ข้าวไข่เจียวหมูสับ",
        price: 45,
        emoji: "🍳"
    },
    {
        id: 3,
        name: "ข้าวผัดกุ้ง",
        price: 65,
        emoji: "🍤"
    },
    {
        id: 4,
        name: "ผัดซีอิ๊วหมู",
        price: 55,
        emoji: "🍜"
    },
    {
        id: 5,
        name: "ราดหน้าหมู",
        price: 55,
        emoji: "🥘"
    },
    {
        id: 6,
        name: "ต้มยำกุ้ง",
        price: 85,
        emoji: "🍲"
    },
    {
        id: 7,
        name: "ผัดผักรวม",
        price: 50,
        emoji: "🥦"
    },
    {
        id: 8,
        name: "ไอศกรีมวานิลลา",
        price: 35,
        emoji: "🍨"
    },
    {
        id: 9,
        name: "ชาไทย",
        price: 30,
        emoji: "🧋"
    }
];

const SHIPPING_FEE = 20;

let cart = JSON.parse(localStorage.getItem("tamSangCart")) || [];

function formatPrice(price) {
    return `${price.toLocaleString("th-TH")} บาท`;
}

function getFood(id) {
    return foods.find(food => food.id === Number(id));
}

function getSubtotal() {
    return cart.reduce((total, item) => {
        const food = getFood(item.id);

        if (!food) return total;

        return total + food.price * item.quantity;
    }, 0);
}

function getItemCount() {
    return cart.reduce((total, item) => total + item.quantity, 0);
}

function renderOrder() {
    const orderItems = document.getElementById("orderItems");
    const priceDetails = document.getElementById("priceDetails");

    cart = cart.filter(item => {
        return getFood(item.id) && Number(item.quantity) > 0;
    });

    localStorage.setItem("tamSangCart", JSON.stringify(cart));

    if (cart.length === 0) {
        alert("ไม่มีสินค้าในตะกร้า กรุณาเลือกอาหารก่อน");
        window.location.href = "index.html";
        return;
    }

    const subtotal = getSubtotal();
    const shipping = getItemCount() > 0 ? SHIPPING_FEE : 0;
    const total = subtotal + shipping;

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
                    <p>จำนวน ${item.quantity} รายการ</p>
                </div>

                <div class="order-product-price">
                    ${formatPrice(itemTotal)}
                </div>
            </div>
        `;
    }).join("");

    priceDetails.innerHTML = cart.map(item => {
        const food = getFood(item.id);
        const itemTotal = food.price * item.quantity;

        return `
            <div class="price-detail">
                <span>${food.name} x ${item.quantity}</span>
                <strong>${formatPrice(itemTotal)}</strong>
            </div>
        `;
    }).join("");

    document.getElementById("orderSubtotal").textContent =
        formatPrice(subtotal);

    document.getElementById("orderShipping").textContent =
        formatPrice(shipping);

    document.getElementById("orderTotal").textContent =
        formatPrice(total);
}

document.getElementById("showCustomerForm").addEventListener("click", () => {
    if (cart.length === 0) return;

    const formBox = document.getElementById("customerFormBox");

    formBox.classList.add("show");

    formBox.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

document.getElementById("customerForm").addEventListener("submit", event => {
    event.preventDefault();

    if (cart.length === 0) {
        alert("ไม่พบสินค้าในคำสั่งซื้อ");
        return;
    }

    const customerName = document.getElementById("customerName").value.trim();
    const customerPhone = document.getElementById("customerPhone").value.trim();
    const customerAddress = document.getElementById("customerAddress").value.trim();
    const paymentMethod = document.getElementById("paymentMethod").value;

    if (!customerName || !customerPhone || !customerAddress || !paymentMethod) {
        alert("กรุณากรอกข้อมูลให้ครบถ้วน");
        return;
    }

    if (!/^[0-9]{9,10}$/.test(customerPhone)) {
        alert("กรุณากรอกเบอร์โทรศัพท์ 9-10 หลัก");
        return;
    }

    const subtotal = getSubtotal();
    const shipping = SHIPPING_FEE;
    const total = subtotal + shipping;

    const order = {
        orderId: "TS" + Date.now(),
        date: new Date().toLocaleString("th-TH"),

        customer: {
            name: customerName,
            phone: customerPhone,
            address: customerAddress
        },

        paymentMethod: paymentMethod,

        items: cart.map(item => {
            const food = getFood(item.id);

            return {
                id: food.id,
                name: food.name,
                price: food.price,
                quantity: item.quantity,
                emoji: food.emoji
            };
        }),

        subtotal: subtotal,
        shipping: shipping,
        total: total
    };

    localStorage.setItem("tamSangLastOrder", JSON.stringify(order));

    cart = [];

    localStorage.setItem("tamSangCart", JSON.stringify(cart));

    alert(
        "สั่งซื้อสำเร็จ!\n" +
        "หมายเลขคำสั่งซื้อ: " + order.orderId + "\n" +
        "ยอดชำระทั้งหมด: " + formatPrice(total) + "\n\n" +
        "ขอบคุณที่ใช้บริการร้านตามสั่งจานเด็ด"
    );

    window.location.href = "index.html";
});

renderOrder();