require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const User = require("./models/User");
const Category = require("./models/Category");
const Food = require("./models/Food");
const Review = require("./models/Review");
const Order = require("./models/Order");
const { hashPassword, verifyPassword, signToken, requireAuth, requireAdmin } = require("./middleware/auth");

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
app.use(express.json({ limit: "3mb" }));

const DEFAULT_CATEGORIES = [
    { name: "อาหารจานเดียว", nameEn: "Rice Dishes", emoji: "🍛" },
    { name: "เมนูเส้น", nameEn: "Noodles", emoji: "🍜" },
    { name: "กับข้าว", nameEn: "Side Dishes", emoji: "🍲" },
    { name: "ของหวาน", nameEn: "Desserts", emoji: "🍨" },
    { name: "เครื่องดื่ม", nameEn: "Drinks", emoji: "🧋" }
];

const DEFAULT_FOODS = [
    { id: 1, name: "ข้าวกะเพราหมูสับ", nameEn: "Minced Pork Basil Rice", price: 55, category: "อาหารจานเดียว", emoji: "🍛", image: "", popular: true },
    { id: 2, name: "ข้าวไข่เจียวหมูสับ", nameEn: "Minced Pork Omelette Rice", price: 45, category: "อาหารจานเดียว", emoji: "🍳", image: "", popular: true },
    { id: 3, name: "ข้าวผัดกุ้ง", nameEn: "Shrimp Fried Rice", price: 65, category: "อาหารจานเดียว", emoji: "🍤", image: "", popular: true },
    { id: 4, name: "ผัดซีอิ๊วหมู", nameEn: "Pork Pad See Ew", price: 55, category: "เมนูเส้น", emoji: "🍜", image: "", popular: false },
    { id: 5, name: "ราดหน้าหมู", nameEn: "Pork Rad Na", price: 55, category: "เมนูเส้น", emoji: "🥘", image: "", popular: false },
    { id: 6, name: "ต้มยำกุ้ง", nameEn: "Tom Yum Shrimp", price: 85, category: "กับข้าว", emoji: "🍲", image: "", popular: true },
    { id: 7, name: "ผัดผักรวม", nameEn: "Stir-fried Mixed Vegetables", price: 50, category: "กับข้าว", emoji: "🥦", image: "", popular: false },
    { id: 8, name: "ไอศกรีมวานิลลา", nameEn: "Vanilla Ice Cream", price: 35, category: "ของหวาน", emoji: "🍨", image: "", popular: false },
    { id: 9, name: "ชาไทย", nameEn: "Thai Milk Tea", price: 30, category: "เครื่องดื่ม", emoji: "🧋", image: "", popular: true }
];

async function seedDefaults() {
    if ((await Category.countDocuments()) === 0) {
        await Category.insertMany(DEFAULT_CATEGORIES);
    }
    if ((await Food.countDocuments()) === 0) {
        await Food.insertMany(DEFAULT_FOODS);
    }
    const adminUsername = (process.env.ADMIN_USERNAME || "").trim().toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || "";
    if (adminUsername && adminPassword) {
        const exists = await User.findOne({ username: adminUsername });
        if (!exists) {
            await User.create({
                username: adminUsername,
                name: process.env.ADMIN_USERNAME.trim(),
                passwordHash: hashPassword(adminPassword),
                role: "admin"
            });
            console.log("Seeded default admin user:", adminUsername);
        }
    }
}

app.get("/api/health", (req, res) => {
    res.json({ ok: true, dbState: mongoose.connection.readyState });
});

// Auth (Username)
app.post("/api/auth/register", async (req, res) => {
    try {
        const username = String(req.body.username || "").trim().toLowerCase();
        const name = String(req.body.name || username).trim();
        const password = String(req.body.password || "");
        if (!username || username.length < 3 || password.length < 6) {
            return res.status(400).json({ message: "กรอกชื่อผู้ใช้ (อย่างน้อย 3 ตัว) และรหัสผ่าน (อย่างน้อย 6 ตัว)" });
        }
        if (await User.findOne({ username })) {
            return res.status(409).json({ message: "ชื่อผู้ใช้นี้ถูกใช้งานแล้ว" });
        }
        const user = await User.create({ username, name, passwordHash: hashPassword(password), role: "user" });
        const token = signToken({ id: user._id, username: user.username, name: user.name, role: user.role });
        res.status(201).json({ token, user: { id: user._id, username: user.username, name: user.name, role: user.role } });
    } catch (err) {
        res.status(500).json({ message: "สมัครสมาชิกไม่สำเร็จ" });
    }
});

app.post("/api/auth/login", async (req, res) => {
    try {
        const username = String(req.body.username || "").trim().toLowerCase();
        const password = String(req.body.password || "");
        const user = await User.findOne({ username });
        if (!user || !verifyPassword(password, user.passwordHash)) {
            return res.status(401).json({ message: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง" });
        }
        const token = signToken({ id: user._id, username: user.username, name: user.name, role: user.role });
        res.json({ token, user: { id: user._id, username: user.username, name: user.name, role: user.role } });
    } catch (err) {
        res.status(500).json({ message: "เข้าสู่ระบบไม่สำเร็จ" });
    }
});

app.get("/api/auth/me", requireAuth, (req, res) => {
    res.json({ user: req.user });
});

// Categories
app.get("/api/categories", async (req, res) => {
    try {
        const list = await Category.find().sort({ createdAt: 1 });
        res.json(list);
    } catch (err) {
        res.status(500).json({ message: "โหลดหมวดหมู่ไม่สำเร็จ" });
    }
});

app.post("/api/categories", requireAuth, requireAdmin, async (req, res) => {
    try {
        const name = String(req.body.name || "").trim();
        if (!name) return res.status(400).json({ message: "กรุณาระบุชื่อหมวดหมู่" });
        const created = await Category.create({
            name,
            nameEn: String(req.body.nameEn || name).trim(),
            emoji: String(req.body.emoji || "🍽️").trim()
        });
        res.status(201).json(created);
    } catch (err) {
        res.status(400).json({ message: "เพิ่มหมวดหมู่ไม่สำเร็จ (อาจมีชื่อซ้ำ)" });
    }
});

app.delete("/api/categories/:id", requireAuth, requireAdmin, async (req, res) => {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
});

// Foods CRUD + Image (Data URL)
app.get("/api/foods", async (req, res) => {
    try {
        const foods = await Food.find().sort({ id: 1 });
        res.json(foods);
    } catch (err) {
        res.status(500).json({ message: "โหลดรายการอาหารไม่สำเร็จ" });
    }
});

app.post("/api/foods", requireAuth, requireAdmin, async (req, res) => {
    try {
        const last = await Food.findOne().sort({ id: -1 });
        const nextId = (last?.id || 0) + 1;
        const created = await Food.create({
            id: Number(req.body.id) || nextId,
            name: String(req.body.name || "").trim(),
            nameEn: String(req.body.nameEn || req.body.name || "").trim(),
            price: Number(req.body.price || 0),
            category: String(req.body.category || "อาหารจานเดียว").trim(),
            emoji: String(req.body.emoji || "🍽️").trim(),
            image: String(req.body.image || ""),
            popular: Boolean(req.body.popular)
        });
        res.status(201).json(created);
    } catch (err) {
        res.status(400).json({ message: "เพิ่มสินค้าไม่สำเร็จ" });
    }
});

app.put("/api/foods/:id", requireAuth, requireAdmin, async (req, res) => {
    const filter = mongoose.Types.ObjectId.isValid(req.params.id)
        ? { _id: req.params.id }
        : { id: Number(req.params.id) };
    const updated = await Food.findOneAndUpdate(
        filter,
        {
            $set: {
                name: String(req.body.name || "").trim(),
                nameEn: String(req.body.nameEn || req.body.name || "").trim(),
                price: Number(req.body.price || 0),
                category: String(req.body.category || "อาหารจานเดียว").trim(),
                emoji: String(req.body.emoji || "🍽️").trim(),
                ...(req.body.image !== undefined ? { image: String(req.body.image) } : {}),
                popular: Boolean(req.body.popular)
            }
        },
        { new: true }
    );
    if (!updated) return res.status(404).json({ message: "ไม่พบสินค้า" });
    res.json(updated);
});

app.delete("/api/foods/:id", requireAuth, requireAdmin, async (req, res) => {
    const filter = mongoose.Types.ObjectId.isValid(req.params.id)
        ? { _id: req.params.id }
        : { id: Number(req.params.id) };
    await Food.findOneAndDelete(filter);
    res.json({ ok: true });
});

// Reviews
app.get("/api/reviews", async (req, res) => {
    try {
        const reviews = await Review.find().sort({ createdAt: -1 });
        res.json(reviews);
    } catch (err) {
        res.status(500).json({ message: "โหลดรีวิวไม่สำเร็จ" });
    }
});

app.post("/api/reviews", async (req, res) => {
    const { name, rating, message } = req.body;
    if (!name || !message || Number(rating) < 1 || Number(rating) > 5) {
        return res.status(400).json({ message: "ข้อมูลรีวิวไม่ครบถ้วน" });
    }
    const created = await Review.create({ name: String(name).trim(), rating: Number(rating), message: String(message).trim() });
    res.status(201).json(created);
});

// Orders
app.post("/api/orders", async (req, res) => {
    const { orderId, customer, paymentMethod, items, subtotal, shipping, total } = req.body;
    if (!customer?.name || !customer?.phone || !customer?.address || !paymentMethod || !Array.isArray(items) || !items.length) {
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
});

app.get("/api/orders", requireAuth, requireAdmin, async (req, res) => {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
});

mongoose
    .connect(process.env.MONGODB_URI)
    .then(async () => {
        console.log("Connected to MongoDB");
        await seedDefaults();
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch(err => {
        console.error("MongoDB connection error:", err.message);
        process.exit(1);
    });