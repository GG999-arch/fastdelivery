const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET /api/products — отримати всі доступні товари
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const filter = { available: true };
    if (category) filter.category = category;

    const products = await Product.find(filter).sort({ category: 1, name: 1 });
    res.json({ success: true, data: products });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Помилка сервера', error: err.message });
  }
});

// GET /api/products/:id — отримати один товар
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Товар не знайдено' });
    res.json({ success: true, data: product });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Помилка сервера', error: err.message });
  }
});

module.exports = router;
