require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const Food = require("./models/Food");
const Review = require("./models/Review");
const Order = require("./models/Order");

const app = express();
const PORT = process.env.PORT || 3000;

const allowedOrigins = (process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map(origin => origin.trim())
    .filter(Boolean);

app.use(
    cors({
        origin(origin, callback) {
            if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }
            return callback(new Error("Not allowed by CORS"));
        }
    })
);
app.use(express.json());

const DEFAULT_FOODS = [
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

async function seedFoodsIfEmpty() {
    const count = await Food.countDocuments();
    if (count === 0) {
        await Food.insertMany(DEFAULT_FOODS);
        console.log("Seeded default foods into MongoDB");
    }
}

app.get("/api/health", (req, res) => {
    res.json({ ok: true, dbState: mongoose.connection.readyState });
});

app.get("/api/foods", async (req, res) => {
    try {
        const foods = await Food.find().sort({ id: 1 });
        res.json(foods);
    } catch (err) {
        res.status(500).json({ message: "โหลดรายการอาหารไม่สำเร็จ" });
    }
});

app.get("/api/reviews", async (req, res) => {
    try {
        const reviews = await Review.find().sort({ createdAt: -1 });
        res.json(reviews);
    } catch (err) {
        res.status(500).json({ message: "โหลดรีวิวไม่สำเร็จ" });
    }
});

app.post("/api/reviews", async (req, res) => {
    try {
        const { name, rating, message } = req.body;
        if (!name || !message || Number(rating) < 1 || Number(rating) > 5) {
            return res.status(400).json({ message: "ข้อมูลรีวิวไม่ครบถ้วน" });
        }
        const created = await Review.create({
            name: String(name).trim(),
            rating: Number(rating),
            message: String(message).trim()
        });
        res.status(201).json(created);
    } catch (err) {
        res.status(500).json({ message: "บันทึกรีวิวไม่สำเร็จ" });
    }
});

app.post("/api/orders", async (req, res) => {
    try {
        const { orderId, customer, paymentMethod, items, subtotal, shipping, total } = req.body;
        if (!customer?.name || !customer?.phone || !customer?.address || !paymentMethod || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ message: "ข้อมูลคำสั่งซื้อไม่ครบถ้วน" });
        }
        const created = await Order.create({
            orderId: orderId || `TS${Date.now()}`,
            customer,
            paymentMethod,
            items,
            subtotal,
            shipping,
            total
        });
        res.status(201).json(created);
    } catch (err) {
        res.status(500).json({ message: "บันทึกคำสั่งซื้อไม่สำเร็จ" });
    }
});

mongoose
    .connect(process.env.MONGODB_URI)
    .then(async () => {
        console.log("Connected to MongoDB");
        await seedFoodsIfEmpty();
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch(err => {
        console.error("MongoDB connection error:", err.message);
        process.exit(1);
    });