const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// หน้าแสดงสินค้าทั้งหมด
router.get('/products-view', productController.renderAllProducts);

module.exports = router;
