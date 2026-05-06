# 🍕 FastDelivery — Сервіс доставки їжі

Повноцінний Full-stack проект для доставки їжі. Реалізує цикл: **Переглянути меню → Додати у кошик → Оформити замовлення → Зберегти в MongoDB**.

---

## 🛠 Стек технологій

| Шар        | Технологія                        |
|------------|-----------------------------------|
| Frontend   | React 18 + Vite + Tailwind CSS    |
| Backend    | Node.js + Express                 |
| Database   | MongoDB + Mongoose                |
| Auth       | JWT + bcryptjs                    |

---

## 📁 Структура проекту

```
fastdelivery/
├── frontend/              # React + Vite клієнт
│   ├── src/
│   │   ├── components/    # Navbar, ProductCard
│   │   ├── context/       # CartContext, AuthContext
│   │   ├── pages/         # Home, Cart, Checkout, Login, Register, Success
│   │   └── services/      # api.js (axios)
│   └── ...
├── backend/               # Express API сервер
│   ├── models/            # Product, Order, User
│   ├── routes/            # products, orders, auth
│   └── server.js
├── .gitignore
└── README.md
```

---

## 🚀 Запуск проекту

### Передумови
- Node.js >= 18
- MongoDB (локально або MongoDB Atlas)

### 1. Запустити Backend

```bash
cd backend
npm install
cp .env.example .env   # налаштуй MONGODB_URI та JWT_SECRET
npm run dev            # сервер на http://localhost:5000
```

### 2. Запустити Frontend

```bash
cd frontend
npm install
npm run dev            # клієнт на http://localhost:5173
```

---

## 🔌 API Endpoints

| Метод | URL                    | Опис                        |
|-------|------------------------|-----------------------------|
| GET   | `/api/products`        | Отримати меню               |
| GET   | `/api/products/:id`    | Один товар                  |
| POST  | `/api/orders`          | Створити замовлення          |
| GET   | `/api/orders`          | Список замовлень (адмін)    |
| POST  | `/api/auth/register`   | Реєстрація                  |
| POST  | `/api/auth/login`      | Логін                       |

---

## 📦 Моделі бази даних

**Product**: `name`, `price`, `description`, `category`, `image`, `available`

**Order**: `customerName`, `phone`, `address`, `items[]`, `totalAmount`, `status`, `comment`

**User**: `name`, `email`, `password` (bcrypt), `phone`, `address`

---

## 📌 Наступні кроки (для курсової)

- [ ] Панель адміністратора (керування меню та замовленнями)
- [ ] Система статусів замовлень (accepted → preparing → on the way → delivered)
- [ ] Інтерфейс кур'єра
- [ ] Push-сповіщення
- [ ] Оплата онлайн (LiqPay / Stripe)
- [ ] Завантаження фото страв (Multer / Cloudinary)
