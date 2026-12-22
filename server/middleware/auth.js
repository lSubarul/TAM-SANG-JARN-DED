const crypto = require("crypto");
const User = require("../models/User");

const SECRET = process.env.AUTH_SECRET || (process.env.NODE_ENV === "production" ? "" : "tam-sang-local-development-only");
if (!SECRET) throw new Error("AUTH_SECRET must be configured in production.");
if (process.env.NODE_ENV === "production" && Buffer.byteLength(SECRET, "utf8") < 32) {
    throw new Error("AUTH_SECRET must be at least 32 bytes in production.");
}

function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString("hex");
    const derived = crypto.scryptSync(password, salt, 64).toString("hex");
    return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
    if (typeof password !== "string" || password.length > 128) return false;
    const [salt, key] = String(storedHash || "").split(":");
    if (!salt || !key) return false;
    const derived = crypto.scryptSync(password, salt, 64);
    const keyBuf = Buffer.from(key, "hex");
    if (derived.length !== keyBuf.length) return false;
    return crypto.timingSafeEqual(derived, keyBuf);
}

function signToken(payload) {
    const exp = Date.now() + 7 * 24 * 60 * 60 * 1000;
    const data = Buffer.from(JSON.stringify({ ...payload, exp })).toString("base64url");
    const sig = crypto.createHmac("sha256", SECRET).update(data).digest("base64url");
    return `${data}.${sig}`;
}

function verifyToken(token) {
    if (!token) return null;
    const [data, sig] = String(token).split(".");
    if (!data || !sig) return null;
    const expected = crypto.createHmac("sha256", SECRET).update(data).digest("base64url");
    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expected);
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
    try {
        const parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
        if (!parsed.exp || Date.now() > parsed.exp) return null;
        return parsed;
    } catch (error) {
        return null;
    }
}

async function optionalAuth(req, res, next) {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
    const payload = verifyToken(token);
    if (!payload?.id) return next();
    try {
        const user = await User.findById(payload.id).select("_id username name role");
        if (user) req.user = { id: String(user._id), username: user.username, name: user.name, role: user.role };
        return next();
    } catch (error) {
        return res.status(503).json({ message: "ตรวจสอบบัญชีผู้ใช้ไม่ได้ กรุณาลองใหม่" });
    }
}

async function requireAuth(req, res, next) {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
    const payload = verifyToken(token);
    if (!payload?.id) return res.status(401).json({ message: "กรุณาเข้าสู่ระบบก่อน" });
    try {
        // Read the current account from MongoDB so deleted users or changed
        // roles do not keep access through an old, still-valid token.
        const user = await User.findById(payload.id).select("_id username name role");
        if (!user) return res.status(401).json({ message: "บัญชีนี้ไม่มีอยู่แล้ว กรุณาเข้าสู่ระบบใหม่" });
        req.user = { id: String(user._id), username: user.username, name: user.name, role: user.role };
        next();
    } catch (error) {
        res.status(503).json({ message: "ตรวจสอบบัญชีผู้ใช้ไม่ได้ กรุณาลองใหม่" });
    }
}

function requireAdmin(req, res, next) {
    if (req.user?.role !== "admin") {
        return res.status(403).json({ message: "เฉพาะผู้ดูแลระบบ (Admin) เท่านั้น" });
    }
    next();
}

module.exports = { hashPassword, verifyPassword, signToken, optionalAuth, requireAuth, requireAdmin };