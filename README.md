# TAM SANG JARN DED — ตามสั่งจานเด็ด

เว็บไซต์สั่งอาหารภาษาไทย/อังกฤษ ประกอบด้วย Frontend แบบ HTML/CSS/JavaScript และ REST API ที่ใช้ Node.js, Express และ MongoDB

## โครงสร้างโปรเจกต์

```text
.
├── index.html              # หน้าแรก เมนู รีวิว และตะกร้า
├── style.css               # ระบบดีไซน์หลัก
├── script.js               # การทำงานหน้าแรก
├── order.html              # สรุปคำสั่งซื้อ
├── order.css
├── order.js
├── payment.html            # เลือกวิธีชำระเงิน
├── payment.css
├── payment.js
├── config.js               # URL ของ API
└── server/
    ├── server.js           # Express API
    ├── middleware/auth.js  # ตรวจสอบ token และสิทธิ์
    ├── models/             # Mongoose models
    └── .env.example        # ตัวอย่าง environment variables
```

## เริ่มต้น Backend ในเครื่อง

1. ติดตั้ง Node.js รุ่น LTS และ MongoDB หรือเตรียม MongoDB Atlas
2. เข้าโฟลเดอร์ `server`
3. ติดตั้ง dependencies:

   ```bash
   npm install
   ```

4. คัดลอก `.env.example` เป็น `.env` แล้วกำหนดค่าให้ครบ:

   ```env
   PORT=3000
   MONGODB_URI=mongodb_connection_string
   ALLOWED_ORIGINS=http://127.0.0.1:5500,http://localhost:5500
   AUTH_SECRET=ใส่ค่าสุ่มยาวและคาดเดาไม่ได้อย่างน้อย_32_ไบต์
   NODE_ENV=development
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=ตั้งรหัสผ่านผู้ดูแลที่แข็งแรง
   ```

5. เริ่ม API:

   ```bash
   npm start
   ```

6. เปิด Frontend ผ่าน Live Server หรือ static web server แล้วตั้ง `API_BASE_URL` ใน `config.js` ให้ชี้ไปยัง API

## Environment variables ที่ต้องตั้งบน Render

- `MONGODB_URI`: MongoDB connection string
- `AUTH_SECRET`: secret แบบสุ่มที่ยาวและไม่ซ้ำ ใช้ลงลายเซ็น token
- `ALLOWED_ORIGINS`: origin ของเว็บไซต์จริง เช่น `https://your-name.github.io`
- `NODE_ENV`: `production`
- `ADMIN_USERNAME` และ `ADMIN_PASSWORD`: ใช้สร้าง Admin ครั้งแรกเมื่อยังไม่มีบัญชีดังกล่าว

**สำคัญ:** อย่า commit ไฟล์ `.env` หรือส่งค่า secret / รหัสผ่านขึ้น GitHub และอย่าใช้ค่าตัวอย่างใน `.env.example` เป็นค่าจริง

## หมายเหตุด้านความปลอดภัยและคำสั่งซื้อ

- API คำนวณราคาจากข้อมูลเมนูใน MongoDB ใหม่ ไม่เชื่อยอดรวมที่ส่งมาจาก Browser
- API ตรวจสอบจำนวนสินค้า วิธีชำระเงิน และตัวเลือกเสริมกับข้อมูลจริงก่อนบันทึกคำสั่งซื้อ
- Token ที่ผิดรูปแบบหรือหมดอายุจะถูกปฏิเสธ
- Production ต้องกำหนด `AUTH_SECRET` เองก่อนเริ่ม Server
- ระบบ PromptPay/โอนเงินในเวอร์ชันนี้เป็นเพียงการเลือกวิธีชำระเงิน ยังไม่มี payment gateway หรือการตรวจสอบการชำระเงินจริง

## ตรวจสอบ Syntax

จาก root ของโปรเจกต์:

```bash
node --check script.js
node --check order.js
node --check payment.js
node --check server/server.js
node --check server/middleware/auth.js
```
