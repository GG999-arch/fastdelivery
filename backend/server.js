const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/auth', require('./routes/auth'));

// Health check
app.get('/', (req, res) => {
  res.json({ message: '🚀 FastDelivery API is running!', version: '1.0.0' });
});

// Connect to MongoDB and start server
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fastdelivery';

mongoose
  .connect(MONGODB_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB');

    // Seed products if DB is empty
    const Product = require('./models/Product');
    const count = await Product.countDocuments();
    if (count === 0) {
      await seedProducts();
    }

    app.listen(PORT, () => {
      console.log(`🍕 FastDelivery server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });

// Seed sample menu data
async function seedProducts() {
  const Product = require('./models/Product');
  const products = [
    {
      name: 'Піца Маргарита',
      price: 189,
      description: 'Класична піца з томатним соусом, моцарелою та базиліком',
      category: 'Піца',
      image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80',
    },
    {
      name: 'Піца Пепероні',
      price: 229,
      description: 'Гостра піца з пепероні, моцарелою та томатним соусом',
      category: 'Піца',
      image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80',
    },
    {
      name: 'Бургер Класік',
      price: 149,
      description: 'Соковита котлета, свіжі овочі, фірмовий соус у м\'якій булочці',
      category: 'Бургери',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80',
    },
    {
      name: 'Бургер Дабл',
      price: 199,
      description: 'Подвійна котлета з беконом, сиром та спеціальним соусом',
      category: 'Бургери',
      image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80',
    },
    {
      name: 'Роли Каліфорнія',
      price: 169,
      description: '8 шт. з крабом, авокадо, огірком та ікрою тобіко',
      category: 'Суші',
      image: 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=400&q=80',
    },
    {
      name: 'Роли Філадельфія',
      price: 189,
      description: '8 шт. з лососем, вершковим сиром та огірком',
      category: 'Суші',
      image: 'https://images.unsplash.com/photo-1559410545-0bdcd187e0a6?w=400&q=80',
    },
    {
      name: 'Паста Карбонара',
      price: 159,
      description: 'Класична паста з беконом, яйцем та пармезаном',
      category: 'Паста',
      image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&q=80',
    },
    {
      name: 'Цезар з куркою',
      price: 139,
      description: 'Хрусткий салат, смажена курка, пармезан, соус Цезар',
      category: 'Салати',
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&q=80',
    },
    {
      name: 'Лимонад Домашній',
      price: 69,
      description: 'Свіжовичавлений лимон, м\'ята, цукровий сироп, газована вода',
      category: 'Напої',
      image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=80',
    },
    {
      name: 'Тірамісу',
      price: 99,
      description: 'Ніжний десерт з маскарпоне, кавою та печивом савоярді',
      category: 'Десерти',
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80',
    },
  ];

  await Product.insertMany(products);
  console.log('🌱 Sample menu data seeded!');
}
