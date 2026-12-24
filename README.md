# TAM-SANG-JARN-DED — ตามสั่งจานเด็ด

เว็บไซต์ตัวอย่างสำหรับร้านอาหาร รองรับภาษาไทย/อังกฤษ มีหน้าแสดงเมนูอาหาร ตะกร้า รายการสั่งซื้อ การชำระเงิน รีวิว และระบบจัดการข้อมูลสำหรับผู้ดูแล (Admin)

โปรเจกต์แบ่งเป็น 2 ส่วน:

- **Frontend:** HTML, CSS และ JavaScript แบบ Static Website
- **Backend:** Node.js, Express และ MongoDB ผ่าน Mongoose ให้บริการ REST API

> เอกสารนี้เขียนสำหรับผู้ที่ต้องการนำโปรเจกต์ไปติดตั้งและพัฒนาต่อ โดยต้องตั้งค่าฐานข้อมูลและค่าลับของตนเองก่อนใช้งานจริง

## 1. ความต้องการก่อนเริ่ม

ติดตั้งหรือเตรียมสิ่งต่อไปนี้:

- Git
- Node.js รุ่น LTS (แนะนำรุ่นที่ยังได้รับการสนับสนุน) และ npm
- MongoDB ในเครื่อง **หรือ** MongoDB Atlas
- Visual Studio Code (แนะนำ) และส่วนขยาย Live Server สำหรับเปิด Frontend ในเครื่อง
- บัญชี GitHub และ Render หากต้องการเผยแพร่เว็บไซต์/API ออนไลน์

ตรวจสอบ Node.js และ npm:

```bash
node --version
npm --version
```

## 2. ดาวน์โหลดโปรเจกต์

เลือกวิธีใดวิธีหนึ่ง

### วิธี A: Clone จาก GitHub

```bash
git clone <URL-ของ-Repository>
cd TAM-SANG-JARN-DED
```

หาก Repository ใช้ branch สำหรับพัฒนาโดยเฉพาะ ให้สลับไป branch นั้น เช่น:

```bash
git switch frontend+backend
```

### วิธี B: ดาวน์โหลด ZIP

ดาวน์โหลด ZIP จาก Repository แล้วแตกไฟล์ จากนั้นเปิดโฟลเดอร์ `TAM-SANG-JARN-DED` ใน VS Code

## 3. ตั้งค่า MongoDB

เลือกใช้ MongoDB Atlas หรือ MongoDB ที่ติดตั้งในเครื่อง

### MongoDB Atlas

1. สร้าง Cluster ใน MongoDB Atlas
2. สร้าง Database User พร้อมรหัสผ่าน
3. ตั้งค่า Network Access ให้เครื่องหรือบริการ Backend ที่จะใช้งานเชื่อมต่อได้ (หลีกเลี่ยงการเปิดกว้างเกินจำเป็น)
4. คัดลอก Connection String จากหน้า Connect → Drivers
5. แทนชื่อผู้ใช้ รหัสผ่าน และชื่อฐานข้อมูลให้ถูกต้อง

ตัวอย่างรูปแบบ URI (ห้ามนำค่านี้ไปใช้เป็นค่าจริง):

```text
mongodb+srv://<username>:<password>@<cluster-host>/<database-name>?retryWrites=true&w=majority
```

ถ้ารหัสผ่านมีอักขระพิเศษ ต้อง URL-encode ก่อนใส่ใน URI

## 4. ตั้งค่าและรัน Backend ในเครื่อง

เปิด Terminal ที่โฟลเดอร์ `server`:

```bash
cd server
npm install
```

สร้างไฟล์ชื่อ `.env` ภายใน `server/` (ไฟล์นี้ไม่ควร commit ขึ้น Git) แล้วใส่ค่าของตนเอง:

```env
PORT=3000
MONGODB_URI=mongodb_connection_string_ของคุณ
AUTH_SECRET=ใส่ค่าสุ่มที่คาดเดายากอย่างน้อย_32_ไบต์
ALLOWED_ORIGINS=http://127.0.0.1:5500,http://localhost:5500
NODE_ENV=development
ADMIN_USERNAME=admin
ADMIN_PASSWORD=ตั้งรหัสผ่านแอดมินที่แข็งแรง
```

สร้าง `AUTH_SECRET` แบบสุ่มได้ เช่น

**PowerShell (Windows):**

```powershell
[Convert]::ToHexString([Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

**macOS / Linux:**

```bash
openssl rand -hex 32
```

นำผลลัพธ์ไปใส่ใน `AUTH_SECRET` โดยไม่ต้องใส่เครื่องหมายคำพูด จากนั้นเริ่ม Backend:

```bash
npm start
```

เมื่อเชื่อมต่อ MongoDB สำเร็จ จะเห็นข้อความ `Connected to MongoDB` และ `Server running on port ...`

ตรวจสอบ API ด้วย Browser หรือ Postman:

```text
GET http://localhost:3000/api/health
GET http://localhost:3000/api/foods
```

`/api/health` ควรตอบ JSON ที่มี `ok: true` และ `dbState: 1` เมื่อเชื่อมต่อ MongoDB แล้ว

## 5. เปิด Frontend ในเครื่อง

Backend ต้องกำลังทำงานอยู่ก่อน

1. เปิดโฟลเดอร์หลักของโปรเจกต์ใน VS Code
2. คลิกขวา `index.html` แล้วเลือก **Open with Live Server** (ค่าเริ่มต้นมักเป็น `http://127.0.0.1:5500`)
3. เปิดหน้าเว็บผ่าน URL ที่ Live Server แสดง ไม่แนะนำให้เปิดไฟล์ HTML ด้วย `file://`
4. ตรวจสอบ `config.js` ว่าค่า `API_BASE_URL` ชี้ไปยัง Backend ที่กำลังใช้งาน

ตัวอย่างสำหรับ Backend ในเครื่อง:

```js
window.APP_CONFIG = {
    API_BASE_URL: "http://localhost:3000"
};
```

ตัวอย่างสำหรับ Backend บน Render:

```js
window.APP_CONFIG = {
    API_BASE_URL: "https://ชื่อบริการของคุณ.onrender.com"
};
```

อย่าใส่ `/` ต่อท้าย URL และอย่าใส่ path `/api` ใน `API_BASE_URL` เพราะหน้าเว็บจะเรียก path API ต่อจาก Base URL เอง

## 6. เผยแพร่ Backend บน Render

1. Push โค้ดโปรเจกต์ไปยัง GitHub Repository ของคุณ
2. ใน Render เลือกสร้าง **Web Service** และเชื่อม Repository
3. ตั้งค่า Root Directory เป็น `server`
4. Build Command: `npm install`
5. Start Command: `npm start`
6. เพิ่ม Environment Variables ต่อไปนี้ใน Render:

| Key | ค่า |
|---|---|
| `MONGODB_URI` | Connection String ของ MongoDB Atlas |
| `AUTH_SECRET` | ค่าสุ่มส่วนตัวที่มีความยาวอย่างน้อย 32 ไบต์ |
| `ALLOWED_ORIGINS` | Origin ของ Frontend ที่อนุญาต เช่น `https://ชื่อผู้ใช้.github.io` |
| `NODE_ENV` | `production` |
| `ADMIN_USERNAME` | ชื่อบัญชี Admin เริ่มต้น |
| `ADMIN_PASSWORD` | รหัสผ่าน Admin เริ่มต้นที่แข็งแรง |

`PORT` ไม่จำเป็นต้องกำหนดเองบน Render โดยปกติ Render จะกำหนดให้บริการ

หลัง Deploy สำเร็จ ให้ทดสอบ:

```text
https://ชื่อบริการของคุณ.onrender.com/api/health
https://ชื่อบริการของคุณ.onrender.com/api/foods
```

**หมายเหตุ:** API นี้ไม่มีหน้าเว็บไซต์ที่เส้นทาง `/` ดังนั้นการเปิด URL หลักของ Render แล้วเห็น `Cannot GET /` ไม่ได้แปลว่า API ใช้งานไม่ได้ ให้ตรวจ `/api/health` แทน

## 7. เผยแพร่ Frontend ด้วย GitHub Pages

1. เปิด `config.js` และกำหนด `API_BASE_URL` เป็น URL Backend บน Render
2. Commit และ Push ไฟล์ Frontend ไปยัง branch ที่ต้องการเผยแพร่
3. ใน GitHub Repository ไปที่ **Settings → Pages**
4. เลือก Deploy from a branch แล้วเลือก branch และโฟลเดอร์ที่มี `index.html` (โดยทั่วไปคือ `/ (root)`)
5. บันทึกและรอ GitHub Pages เผยแพร่เว็บไซต์
6. เพิ่ม Origin ของ GitHub Pages ลงใน `ALLOWED_ORIGINS` บน Render เช่น `https://ชื่อผู้ใช้.github.io` (ใส่เฉพาะ origin ไม่ต้องใส่ path ของ repository)
7. หลังแก้ Environment Variables ให้ Redeploy/Restart Backend ตามความจำเป็น

หากใช้ Custom Domain ให้เพิ่ม Origin ของโดเมนนั้นใน `ALLOWED_ORIGINS` ด้วย คั่นหลาย Origin ด้วย comma และไม่ต้องใส่ `/` ปิดท้าย

## 8. บัญชีผู้ดูแล (Admin)

เมื่อ Backend เชื่อมต่อ MongoDB และเริ่มทำงาน ระบบจะสร้างบัญชี Admin จาก `ADMIN_USERNAME` และ `ADMIN_PASSWORD` **เฉพาะเมื่อยังไม่มีบัญชีชื่อนั้นในฐานข้อมูล**

- ใช้ชื่อผู้ใช้และรหัสผ่านดังกล่าวเข้าสู่ระบบจากหน้าเว็บ
- หากบัญชีชื่อนั้นมีอยู่แล้ว การเปลี่ยน Environment Variables จะไม่เปลี่ยนรหัสผ่านของบัญชีเดิมโดยอัตโนมัติ
- อย่าเผยแพร่รหัสผ่าน Admin หรือ `AUTH_SECRET`
- การสมัครสมาชิกทั่วไปใช้ username และ password ไม่ต้องใช้อีเมล
- Username ใหม่ต้องยาว 3–24 ตัวอักษร ใช้ a-z, 0-9, จุด, ขีดกลาง หรือขีดล่างได้
- Password ต้องยาว 8–128 ตัวอักษร

## 9. REST API ที่สำคัญ

Base URL คือ URL ของ Backend เช่น `http://localhost:3000` หรือ URL Render ของคุณ

| Method | Endpoint | การใช้งาน | สิทธิ์ |
|---|---|---|---|
| GET | `/api/health` | ตรวจสถานะ API และ MongoDB | สาธารณะ |
| POST | `/api/auth/register` | สมัครสมาชิก | สาธารณะ |
| POST | `/api/auth/login` | เข้าสู่ระบบและรับ Token | สาธารณะ |
| GET | `/api/auth/me` | ตรวจสอบบัญชีจาก Token | Login |
| GET | `/api/categories` | ดูหมวดหมู่ | สาธารณะ |
| POST | `/api/categories` | เพิ่มหมวดหมู่ | Admin |
| DELETE | `/api/categories/:id` | ลบหมวดหมู่ที่ไม่มีเมนูใช้งาน | Admin |
| GET | `/api/foods` | ดูเมนูอาหาร | สาธารณะ |
| POST | `/api/foods` | เพิ่มเมนูอาหาร | Admin |
| PUT | `/api/foods/:id` | แก้ไขเมนูอาหาร | Admin |
| DELETE | `/api/foods/:id` | ลบเมนูอาหาร | Admin |
| GET | `/api/reviews` | ดูรีวิว | สาธารณะ |
| POST | `/api/reviews` | เพิ่มรีวิว | สาธารณะ (มี rate limit) |
| POST | `/api/orders` | สร้างคำสั่งซื้อ | สาธารณะ (มี rate limit) |
| GET | `/api/orders/mine` | ดูคำสั่งซื้อของบัญชีที่เข้าสู่ระบบ | Login |
| GET | `/api/orders` | ดูคำสั่งซื้อทั้งหมด | Admin |

### ตัวอย่าง Login ด้วย Postman

- Method: `POST`
- URL: `<BASE_URL>/api/auth/login`
- Body → raw → JSON:

```json
{
  "username": "admin",
  "password": "รหัสผ่านของคุณ"
}
```

เมื่อสำเร็จ API จะคืน `token` และข้อมูลผู้ใช้ สำหรับ endpoint ที่ต้องยืนยันตัวตน ให้ตั้ง Authorization → Bearer Token แล้ววาง token ในช่อง Token

### ตัวอย่างเพิ่มเมนูอาหาร

ต้อง Login ด้วยบัญชี Admin ก่อน และใช้ Bearer Token ใน Request:

- Method: `POST`
- URL: `<BASE_URL>/api/foods`
- Body → raw → JSON:

```json
{
  "name": "ข้าวผัดไก่",
  "nameEn": "Chicken Fried Rice",
  "price": 60,
  "category": "อาหารจานเดียว",
  "emoji": "🍳",
  "image": "",
  "popular": false,
  "options": [
    { "label": "เพิ่มไข่ดาว", "price": 10 }
  ]
}
```

`category` ต้องตรงกับชื่อหมวดหมู่ที่มีอยู่ในฐานข้อมูล และ `price` ต้องเป็นตัวเลขไม่ติดลบ รูปภาพรองรับ HTTPS URL หรือ Data URL ของ PNG/JPEG/WEBP ตามข้อจำกัดของ API

### ตัวอย่างสร้างคำสั่งซื้อ

- Method: `POST`
- URL: `<BASE_URL>/api/orders`
- Body → raw → JSON:

```json
{
  "customer": {
    "name": "ลูกค้าทดสอบ",
    "phone": "0812345678",
    "address": "ที่อยู่สำหรับจัดส่ง"
  },
  "paymentMethod": "เงินสดปลายทาง",
  "items": [
    {
      "id": 1,
      "quantity": 1,
      "selectedOptions": [],
      "note": "ไม่เผ็ด"
    }
  ]
}
```

ค่า `id` ต้องเป็น ID ของเมนูที่มีอยู่จริงในฐานข้อมูล วิธีชำระเงินที่รองรับคือ `เงินสดปลายทาง`, `โอนเงินผ่านธนาคาร` และ `PromptPay` Server จะคำนวณราคาใหม่จากข้อมูลเมนูในฐานข้อมูล ไม่เชื่อยอดรวมที่ส่งจาก Browser

## 10. โครงสร้างไฟล์

```text
TAM-SANG-JARN-DED/
├── index.html              # หน้าแรกและเมนูอาหาร
├── style.css               # CSS หน้าแรก
├── script.js               # JavaScript หน้าแรก
├── order.html              # หน้ารายการอาหารที่สั่ง
├── order.css
├── order.js
├── payment.html            # หน้าชำระเงิน
├── payment.css
├── payment.js
├── config.js               # URL ของ Backend API
└── server/
    ├── server.js           # Express REST API
    ├── package.json
    ├── package-lock.json
    ├── middleware/
    │   └── auth.js         # Password hashing, Token และสิทธิ์
    └── models/             # Mongoose Models
        ├── User.js
        ├── Food.js
        ├── Category.js
        ├── Order.js
        └── Review.js
```

## 11. ตรวจสอบก่อนส่งงานหรือเผยแพร่

- [ ] Backend เริ่มทำงานและเชื่อม MongoDB ได้ (`/api/health` แสดง `dbState: 1`)
- [ ] Frontend ตั้ง `API_BASE_URL` ถูกต้อง
- [ ] `ALLOWED_ORIGINS` มี Origin ของ Frontend
- [ ] สมัครสมาชิกและ Login ได้
- [ ] Admin เพิ่ม แก้ไข และลบเมนูได้
- [ ] เพิ่มคำสั่งซื้อแล้วข้อมูลถูกบันทึกใน MongoDB
- [ ] Restart Backend แล้วข้อมูลเดิมยังอยู่
- [ ] ทดสอบหน้าเว็บทั้ง Desktop และ Mobile
- [ ] ตรวจสอบว่าไม่มี `.env`, รหัสผ่าน, MongoDB URI หรือ Token อยู่ใน Git

## 12. ข้อจำกัดและข้อควรระวัง

- PromptPay/โอนเงินในเวอร์ชันนี้เป็นเพียงตัวเลือกวิธีชำระเงิน ยังไม่ได้เชื่อม Payment Gateway หรือยืนยันการชำระเงินจริง
- ยังไม่มีระบบติดตามสถานะคำสั่งซื้อหรือแจ้งเตือนอัตโนมัติ
- Rate limit บางส่วนเก็บในหน่วยความจำของแต่ละ Backend process หากใช้งานหลาย instance ควรเปลี่ยนเป็น shared store เช่น Redis
- ระบบรีวิวเป็น Public API และยังไม่ได้ตรวจสอบว่าเป็นลูกค้าที่สั่งซื้อจริง
- ควรใช้ HTTPS, ตั้งรหัสผ่านที่แข็งแรง, จำกัด MongoDB Network Access และเก็บ Environment Variables ไว้ในระบบจัดการ Secrets ของผู้ให้บริการ
- ก่อนนำไปใช้กับร้านค้าจริง ควรเพิ่มการทดสอบอัตโนมัติ, Logging/Monitoring, Backup/Restore และระบบจัดการคำสั่งซื้อให้เหมาะกับการใช้งานจริง

## 13. ตรวจสอบ Syntax เบื้องต้น

รันจากโฟลเดอร์หลักของโปรเจกต์:

```bash
node --check script.js
node --check order.js
node --check payment.js
node --check server/server.js
node --check server/middleware/auth.js
```

คำสั่งเหล่านี้ตรวจไวยากรณ์ JavaScript เบื้องต้นเท่านั้น ไม่ได้ทดสอบการเชื่อมต่อ MongoDB หรือการทำงานจริงของเว็บไซต์

---

พัฒนาต่อยอดได้โดย Fork Repository หรือ Clone โปรเจกต์ไปยังเครื่องของคุณ แล้วตั้งค่า Environment Variables และฐานข้อมูลของคุณเองตามคู่มือนี้
