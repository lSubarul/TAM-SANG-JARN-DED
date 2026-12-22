require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const User = require("./models/User");
const Category = require("./models/Category");
const Food = require("./models/Food");
const Review = require("./models/Review");
const Order = require("./models/Order");
const { hashPassword, verifyPassword, signToken, optionalAuth, requireAuth, requireAdmin } = require("./middleware/auth");

const app = express();
app.set("trust proxy", 1);
const PORT = process.env.PORT || 3000;

const allowedOrigins = (process.env.ALLOWED_ORIGINS || (process.env.NODE_ENV === "production"
    ? ""
    : "http://127.0.0.1:5500,http://localhost:5500,http://127.0.0.1:3000,http://localhost:3000"))
    .split(",")
    .map(origin => origin.trim().replace(/\/$/, "").toLowerCase())
    .filter(Boolean);

app.use(
    cors({
        origin(origin, callback) {
            const normalized = (origin || "").replace(/\/$/, "").toLowerCase();
            if (!origin || allowedOrigins.includes(normalized)) {
                return callback(null, true);
            }
            return callback(new Error("Not allowed by CORS"));
        }
    })
);
app.use(express.json({ limit: "3mb" }));

// Lightweight per-process throttling for public write endpoints.
// For multi-instance production deployments, use a shared rate-limit store.
const requestBuckets = new Map();
function rateLimit({ windowMs = 60_000, max = 30, message = "มีคำขอมากเกินไป กรุณารอสักครู่แล้วลองใหม่" } = {}) {
    return (req, res, next) => {
        const key = `${req.ip}:${req.path}`;
        const now = Date.now();
        let bucket = requestBuckets.get(key);
        if (!bucket || now - bucket.startedAt >= windowMs) {
            bucket = { startedAt: now, count: 0 };
        }
        bucket.count += 1;
        requestBuckets.set(key, bucket);
        if (requestBuckets.size > 10_000) {
            for (const [bucketKey, value] of requestBuckets) {
                if (now - value.startedAt >= windowMs) requestBuckets.delete(bucketKey);
            }
        }
        if (bucket.count > max) {
            res.set("Retry-After", String(Math.ceil((windowMs - (now - bucket.startedAt)) / 1000)));
            return res.status(429).json({ message });
        }
        next();
    };
}

function normalizeOptions(rawOptions) {
    if (rawOptions === undefined) return [];
    if (!Array.isArray(rawOptions) || rawOptions.length > 30) {
        throw new Error("ตัวเลือกสินค้าไม่ถูกต้อง");
    }
    const seen = new Set();
    return rawOptions.map(option => {
        const label = String(option?.label || "").trim();
        const price = Number(option?.price ?? 0);
        if (!label || label.length > 80 || !Number.isFinite(price) || price < 0 || price > 100000 || seen.has(label)) {
            throw new Error("ตัวเลือกสินค้าต้องมีชื่อไม่ซ้ำและราคา 0–100000 บาท");
        }
        seen.add(label);
        return { label, price };
    });
}

function validateFoodPayload(body) {
    const name = String(body?.name || "").trim();
    const price = Number(body?.price);
    const category = String(body?.category || "").trim();
    if (!name || name.length > 120 || !Number.isFinite(price) || price < 0 || price > 100000 ||
        !category || category.length > 80) {
        return "กรุณาตรวจสอบชื่อเมนู ราคา และหมวดหมู่";
    }
    if (String(body?.nameEn || "").length > 120 || String(body?.emoji || "").length > 20) {
        return "ชื่อภาษาอังกฤษหรืออีโมจิยาวเกินกำหนด";
    }
    const image = String(body?.image || "");
    if (image.length > 2_500_000 || (image && !/^(https:\/\/|data:image\/(png|jpeg|webp);base64,)/i.test(image))) {
        return "รูปภาพไม่ถูกต้องหรือมีขนาดใหญ่เกินไป";
    }
    try { normalizeOptions(body?.options); }
    catch (error) { return error.message; }
    return "";
}

const DEFAULT_CATEGORIES = [
    { name: "อาหารจานเดียว", nameEn: "Rice Dishes", emoji: "🍛" },
    { name: "เมนูเส้น", nameEn: "Noodles", emoji: "🍜" },
    { name: "กับข้าว", nameEn: "Side Dishes", emoji: "🍲" },
    { name: "ของหวาน", nameEn: "Desserts", emoji: "🍨" },
    { name: "เครื่องดื่ม", nameEn: "Drinks", emoji: "🧋" }
];

const DEFAULT_FOODS = [
    { id: 1, name: "ข้าวกะเพราหมูสับ", nameEn: "Minced Pork Basil Rice", price: 55, category: "อาหารจานเดียว", emoji: "🍛", image: "", popular: true, options: [{ label: "เพิ่มข้าว", price: 10 }, { label: "เพิ่มหมูสับ", price: 15 }, { label: "ไข่ดาว", price: 10 }] },
    { id: 2, name: "ข้าวไข่เจียวหมูสับ", nameEn: "Minced Pork Omelette Rice", price: 45, category: "อาหารจานเดียว", emoji: "🍳", image: "", popular: true, options: [{ label: "เพิ่มข้าว", price: 10 }, { label: "เพิ่มหมูสับ", price: 15 }, { label: "เพิ่มไข่", price: 10 }] },
    { id: 3, name: "ข้าวผัดกุ้ง", nameEn: "Shrimp Fried Rice", price: 65, category: "อาหารจานเดียว", emoji: "🍤", image: "", popular: true, options: [{ label: "เพิ่มข้าว", price: 10 }, { label: "เพิ่มกุ้ง", price: 20 }, { label: "ไข่ดาว", price: 10 }] },
    { id: 4, name: "ผัดซีอิ๊วหมู", nameEn: "Pork Pad See Ew", price: 55, category: "เมนูเส้น", emoji: "🍜", image: "", popular: false, options: [{ label: "เพิ่มเส้น", price: 10 }, { label: "เพิ่มหมู", price: 15 }, { label: "เพิ่มผัก", price: 5 }] },
    { id: 5, name: "ราดหน้าหมู", nameEn: "Pork Rad Na", price: 55, category: "เมนูเส้น", emoji: "🥘", image: "", popular: false, options: [{ label: "เพิ่มเส้น", price: 10 }, { label: "เพิ่มหมู", price: 15 }, { label: "เพิ่มผัก", price: 5 }] },
    { id: 6, name: "ต้มยำกุ้ง", nameEn: "Tom Yum Shrimp", price: 85, category: "กับข้าว", emoji: "🍲", image: "", popular: true, options: [{ label: "เพิ่มกุ้ง", price: 25 }, { label: "เพิ่มเห็ด", price: 15 }] },
    { id: 7, name: "ผัดผักรวม", nameEn: "Stir-fried Mixed Vegetables", price: 50, category: "กับข้าว", emoji: "🥦", image: "", popular: false, options: [{ label: "เพิ่มผัก", price: 10 }, { label: "เพิ่มหมู", price: 15 }] },
    { id: 8, name: "ไอศกรีมวานิลลา", nameEn: "Vanilla Ice Cream", price: 35, category: "ของหวาน", emoji: "🍨", image: "", popular: false, options: [{ label: "เพิ่มท็อปปิ้ง", price: 10 }] },
    { id: 9, name: "ชาไทย", nameEn: "Thai Milk Tea", price: 30, category: "เครื่องดื่ม", emoji: "🧋", image: "", popular: true, options: [{ label: "เพิ่มไข่มุก", price: 10 }, { label: "หวานน้อย", price: 0 }] }
];

function findFoodFilter(idParam) {
    return /^[a-f\\d]{24}$/i.test(String(idParam))
        ? { _id: String(idParam) }
        : { id: Number(idParam) };
}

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

// Auth (username-only; no email address is collected or stored)
app.post("/api/auth/register", rateLimit({ windowMs: 15 * 60_000, max: 10 }), async (req, res) => {
    try {
        const username = String(req.body.username || "").trim().toLowerCase();
        const password = String(req.body.password || "");
        const confirmPassword = String(req.body.confirmPassword || "");
        if (!/^[a-z0-9._-]{3,24}$/.test(username)) {
            return res.status(400).json({ message: "ชื่อผู้ใช้ต้องมี 3–24 ตัวอักษร ใช้ a-z, 0-9, จุด (.) ขีด (-) หรือขีดล่าง (_) ได้" });
        }
        if (password.length < 8 || password.length > 128) {
            return res.status(400).json({ message: "รหัสผ่านต้องมีความยาว 8–128 ตัวอักษร" });
        }
        if (password !== confirmPassword) {
            return res.status(400).json({ message: "รหัสผ่านและการยืนยันรหัสผ่านไม่ตรงกัน" });
        }
        if (await User.findOne({ username })) {
            return res.status(409).json({ message: "ชื่อผู้ใช้นี้ถูกใช้แล้ว กรุณาเลือกชื่ออื่น" });
        }
        const user = await User.create({ username, name: username, passwordHash: hashPassword(password), role: "user" });
        const safeUser = { id: user._id, username: user.username, name: user.name, role: user.role };
        const token = signToken({ id: user._id, username: user.username, name: user.name, role: user.role });
        res.status(201).json({ token, user: safeUser });
    } catch (err) {
        if (err.code === 11000) return res.status(409).json({ message: "ชื่อผู้ใช้นี้ถูกใช้แล้ว กรุณาเลือกชื่ออื่น" });
        console.error("Registration error:", err);
        res.status(500).json({ message: "สมัครสมาชิกไม่สำเร็จ กรุณาลองใหม่" });
    }
});

app.post("/api/auth/login", rateLimit({ windowMs: 15 * 60_000, max: 20 }), async (req, res) => {
    try {
        // Accept username only. Older accounts that used an email as their username
        // can still sign in with that same value as their username.
        const username = String(req.body.username || "").trim().toLowerCase();
        const password = String(req.body.password || "");
        if (!username || username.length > 254 || !password || password.length > 128) {
            return res.status(400).json({ message: "กรุณากรอกชื่อผู้ใช้และรหัสผ่าน" });
        }
        const user = await User.findOne({ username }).select("+passwordHash");
        if (!user || !verifyPassword(password, user.passwordHash)) {
            return res.status(401).json({ message: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง" });
        }
        const safeUser = { id: user._id, username: user.username, name: user.name, role: user.role };
        const token = signToken({ id: user._id, username: user.username, name: user.name, role: user.role });
        res.json({ token, user: safeUser });
    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ message: "เข้าสู่ระบบไม่สำเร็จ กรุณาลองใหม่" });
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
        const nameEn = String(req.body.nameEn || name).trim();
        const emoji = String(req.body.emoji || "🍽️").trim();
        if (!name || name.length > 80 || nameEn.length > 80 || emoji.length > 20) {
            return res.status(400).json({ message: "กรุณาระบุชื่อหมวดหมู่ไม่เกิน 80 ตัวอักษร" });
        }
        const created = await Category.create({ name, nameEn, emoji });
        res.status(201).json(created);
    } catch (err) {
        res.status(400).json({ message: "เพิ่มหมวดหมู่ไม่สำเร็จ (อาจมีชื่อซ้ำ)" });
    }
});

app.delete("/api/categories/:id", requireAuth, requireAdmin, async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);
        if (!category) return res.status(404).json({ message: "ไม่พบหมวดหมู่" });
        if (await Food.exists({ category: category.name })) {
            return res.status(409).json({ message: "ยังลบหมวดหมู่นี้ไม่ได้ เพราะมีเมนูใช้งานอยู่ กรุณาย้ายหรือลบเมนูก่อน" });
        }
        await category.deleteOne();
        res.json({ ok: true });
    } catch (err) {
        res.status(400).json({ message: "ไม่สามารถลบหมวดหมู่นี้ได้" });
    }
});

// Foods CRUD + Image + Options (MongoDB)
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
        const validationError = validateFoodPayload(req.body);
        if (validationError) return res.status(400).json({ message: validationError });
        if (!(await Category.exists({ name: String(req.body.category).trim() }))) {
            return res.status(400).json({ message: "ไม่พบหมวดหมู่ที่เลือก" });
        }
        const last = await Food.findOne().sort({ id: -1 });
        const nextId = (last?.id || 0) + 1;
        const created = await Food.create({
            id: nextId,
            name: String(req.body.name || "").trim(),
            nameEn: String(req.body.nameEn || req.body.name || "").trim(),
            price: Number(req.body.price || 0),
            category: String(req.body.category || "อาหารจานเดียว").trim(),
            emoji: String(req.body.emoji || "🍽️").trim(),
            image: String(req.body.image || ""),
            popular: req.body.popular === true || req.body.popular === "true",
            options: normalizeOptions(req.body.options)
        });
        res.status(201).json(created);
    } catch (err) {
        res.status(400).json({ message: "เพิ่มสินค้าไม่สำเร็จ" });
    }
});

app.put("/api/foods/:id", requireAuth, requireAdmin, async (req, res) => {
    const validationError = validateFoodPayload(req.body);
    if (validationError) return res.status(400).json({ message: validationError });
    try {
        const filter = findFoodFilter(req.params.id);
        if (!(await Category.exists({ name: String(req.body.category || "").trim() }))) {
            return res.status(400).json({ message: "ไม่พบหมวดหมู่ที่เลือก" });
        }
        const updateFields = {
        name: String(req.body.name || "").trim(),
        nameEn: String(req.body.nameEn || req.body.name || "").trim(),
        price: Number(req.body.price || 0),
        category: String(req.body.category || "อาหารจานเดียว").trim(),
        emoji: String(req.body.emoji || "🍽️").trim(),
        popular: req.body.popular === true || req.body.popular === "true",
        options: normalizeOptions(req.body.options)
    };
        if (req.body.image !== undefined) updateFields.image = String(req.body.image);

        if (!updateFields.name || updateFields.name.length > 120 || !Number.isFinite(updateFields.price) || updateFields.price < 0 || updateFields.price > 100000 || !updateFields.category) {
            return res.status(400).json({ message: "ข้อมูลสินค้าไม่ถูกต้อง" });
        }
        const updated = await Food.findOneAndUpdate(filter, { $set: updateFields }, { new: true, runValidators: true });
        if (!updated) return res.status(404).json({ message: "ไม่พบสินค้า" });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ message: "บันทึกสินค้าไม่สำเร็จ กรุณาตรวจสอบข้อมูลอีกครั้ง" });
    }
});

app.delete("/api/foods/:id", requireAuth, requireAdmin, async (req, res) => {
    try {
        const deleted = await Food.findOneAndDelete(findFoodFilter(req.params.id));
        if (!deleted) return res.status(404).json({ message: "ไม่พบสินค้า" });
        res.json({ ok: true });
    } catch (err) {
        res.status(400).json({ message: "รหัสสินค้าไม่ถูกต้อง" });
    }
});

// Reviews
app.get("/api/reviews", async (req, res) => {
    try {
        const reviews = await Review.find().sort({ createdAt: -1 }).limit(100);
        res.json(reviews);
    } catch (err) {
        res.status(500).json({ message: "โหลดรีวิวไม่สำเร็จ" });
    }
});

app.post("/api/reviews", rateLimit({ windowMs: 60_000, max: 5, message: "ส่งรีวิวบ่อยเกินไป กรุณารอสักครู่" }), async (req, res) => {
    try {
        const name = String(req.body?.name || "").trim();
        const message = String(req.body?.message || "").trim();
        const rating = Number(req.body?.rating);
        if (!name || name.length > 80 || !message || message.length > 1000 || !Number.isInteger(rating) || rating < 1 || rating > 5) {
            return res.status(400).json({ message: "ข้อมูลรีวิวไม่ถูกต้องหรือไม่ครบถ้วน" });
        }
        const created = await Review.create({ name, rating, message });
        res.status(201).json(created);
    } catch (err) {
        res.status(500).json({ message: "ส่งรีวิวไม่สำเร็จ" });
    }
});

// Orders
app.post("/api/orders", optionalAuth, rateLimit({ windowMs: 60_000, max: 10, message: "ส่งคำสั่งซื้อบ่อยเกินไป กรุณารอสักครู่" }), async (req, res) => {
    try {
        const { customer, paymentMethod, items } = req.body || {};
        const name = String(customer?.name || "").trim();
        const phone = String(customer?.phone || "").trim();
        const address = String(customer?.address || "").trim();
        const allowedPayments = ["เงินสดปลายทาง", "โอนเงินผ่านธนาคาร", "PromptPay"];

        if (!name || name.length > 100 || !/^(0[0-9]{8,9})$/.test(phone) || !address || address.length > 500 ||
            !allowedPayments.includes(paymentMethod) || !Array.isArray(items) || items.length < 1 || items.length > 50) {
            return res.status(400).json({ message: "ข้อมูลคำสั่งซื้อไม่ถูกต้องหรือไม่ครบถ้วน" });
        }

        const totalQuantity = items.reduce((sum, item) => sum + (Number(item?.quantity) || 0), 0);
        if (totalQuantity > 200) return res.status(400).json({ message: "จำนวนสินค้ารวมต่อคำสั่งซื้อต้องไม่เกิน 200 ชิ้น" });
        const ids = [...new Set(items.map(item => Number(item?.id)))];
        if (ids.some(id => !Number.isSafeInteger(id) || id <= 0)) {
            return res.status(400).json({ message: "พบรายการอาหารที่ไม่ถูกต้อง" });
        }
        const foods = await Food.find({ id: { $in: ids } });
        const foodMap = new Map(foods.map(food => [food.id, food]));
        if (foodMap.size !== ids.length) return res.status(400).json({ message: "มีเมนูบางรายการที่ไม่มีอยู่แล้ว" });

        let subtotal = 0;
        const verifiedItems = [];
        for (const item of items) {
            const food = foodMap.get(Number(item.id));
            const quantity = Number(item.quantity);
            if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
                return res.status(400).json({ message: "จำนวนสินค้าไม่ถูกต้อง" });
            }
            if (item.selectedOptions !== undefined && !Array.isArray(item.selectedOptions)) {
                return res.status(400).json({ message: "รูปแบบตัวเลือกอาหารไม่ถูกต้อง" });
            }
            const requestedOptions = Array.isArray(item.selectedOptions) ? item.selectedOptions : [];
            if (requestedOptions.length > 20) return res.status(400).json({ message: "มีตัวเลือกอาหารมากเกินไป" });
            let optionsTotal = 0;
            const verifiedOptions = [];
            const seenOptions = new Set();
            for (const requested of requestedOptions) {
                const requestedLabel = String(requested?.label || "");
                if (seenOptions.has(requestedLabel)) return res.status(400).json({ message: "ไม่สามารถเลือกตัวเลือกเดิมซ้ำได้" });
                seenOptions.add(requestedLabel);
                const option = food.options.find(candidate => candidate.label === requestedLabel);
                if (!option) return res.status(400).json({ message: `ตัวเลือกของเมนู ${food.name} ไม่ถูกต้อง` });
                optionsTotal += option.price;
                verifiedOptions.push({ label: option.label, price: option.price });
            }
            const unitPrice = food.price + optionsTotal;
            subtotal += unitPrice * quantity;
            verifiedItems.push({
                id: food.id,
                name: food.name,
                price: unitPrice,
                quantity,
                selectedOptions: verifiedOptions,
                note: String(item.note || "").trim().slice(0, 300)
            });
        }

        const shipping = 20;
        const total = subtotal + shipping;
        const created = await Order.create({
            orderId: `TS${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
            userId: req.user?.id || null,
            customer: { name, phone, address },
            paymentMethod,
            items: verifiedItems,
            subtotal,
            shipping,
            total
        });
        res.status(201).json({ orderId: created.orderId, subtotal, shipping, total, order: created });
    } catch (err) {
        console.error("Create order failed:", err.message);
        res.status(500).json({ message: "ไม่สามารถบันทึกคำสั่งซื้อได้ในขณะนี้" });
    }
});

app.get("/api/orders/mine", requireAuth, async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 }).limit(50).select("orderId customer paymentMethod items subtotal shipping total status createdAt");
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: "โหลดประวัติคำสั่งซื้อไม่สำเร็จ" });
    }
});

app.get("/api/orders", requireAuth, requireAdmin, async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 }).limit(100);
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: "โหลดคำสั่งซื้อไม่สำเร็จ" });
    }
});

mongoose
    .connect(process.env.MONGODB_URI)
    .then(async () => {
        console.log("Connected to MongoDB");
        // Remove email data/indexes left by the previous email-based demo version.
        await User.updateMany({ email: { $exists: true } }, { $unset: { email: "" } });
        try { await User.collection.dropIndex("email_1"); } catch (error) {
            if (error.codeName !== "IndexNotFound" && error.code !== 27) console.warn("Could not drop legacy email index:", error.message);
        }
        await seedDefaults();
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch(err => {
        console.error("MongoDB connection error:", err.message);
        process.exit(1);
    });