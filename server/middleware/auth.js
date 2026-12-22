const crypto = require("crypto");

const SECRET = process.env.AUTH_SECRET || (process.env.NODE_ENV === "production" ? "" : "tam-sang-local-development-only");
if (!SECRET) throw new Error("AUTH_SECRET must be configured in production.");

function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString("hex");
    const derived = crypto.scryptSync(password, salt, 64).toString("hex");
    return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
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

function requireAuth(req, res, next) {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
    const user = verifyToken(token);
    if (!user) return res.status(401).json({ message: "กรุณาเข้าสู่ระบบก่อน" });
    req.user = user;
    next();
}

function requireAdmin(req, res, next) {
    if (req.user?.role !== "admin") {
        return res.status(403).json({ message: "เฉพาะผู้ดูแลระบบ (Admin) เท่านั้น" });
    }
    next();
}

module.exports = { hashPassword, verifyPassword, signToken, requireAuth, requireAdmin };