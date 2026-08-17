const express = require('express');
const productController = require('../controllers/productController');

const router = express.Router();

router.get('/', productController.product_load);

module.exports = router;