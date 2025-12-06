const express = require('express');
const ProductController = require('../controllers/ProductController');
const router = express.Router();


router.get('/products', ProductController.getAllProducts);
router.get('/products/:id', ProductController.getProductById);
router.post('/products', ProductController.createNewProduct);

module.exports = router;