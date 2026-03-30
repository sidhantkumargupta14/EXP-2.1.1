const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// CREATE
router.post('/products', async (req, res) => {
    const product = new Product(req.body);
    const saved = await product.save();
    res.json(saved);
});

// READ
router.get('/products', async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

module.exports = router;