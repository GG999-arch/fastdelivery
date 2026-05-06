const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// POST /api/orders — створити нове замовлення
router.post('/', async (req, res) => {
  try {
    const { customerName, phone, address, items, totalAmount, comment, userId } = req.body;

    if (!customerName || !phone || !address || !items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Заповніть всі обов\'язкові поля та додайте товари',
      });
    }

    const order = new Order({
      customerName,
      phone,
      address,
      items,
      totalAmount,
      comment: comment || '',
      user: userId || null,
    });

    await order.save();

    res.status(201).json({
      success: true,
      message: '🎉 Замовлення прийнято! Очікуйте дзвінка для підтвердження.',
      data: order,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Помилка сервера', error: err.message });
  }
});

// GET /api/orders — список замовлень (для адміна)
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).limit(50);
    res.json({ success: true, data: orders });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Помилка сервера', error: err.message });
  }
});

module.exports = router;
