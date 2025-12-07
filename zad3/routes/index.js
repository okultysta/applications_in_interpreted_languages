const express = require('express');
const ProductController = require('../controllers/ProductController');
const CategoryController = require('../controllers/CategoryController');
const StatusController = require('../controllers/StatusController');
const OrderController = require('../controllers/OrderController');
const productValidator = require('../interceptors/ProductValidator');
const ProductValidation = require('../interceptors/ValidProductRules');
const orderValidator = require('../interceptors/OrderValidator');
const OrderValidation = require('../interceptors/ValidOrderRules');

const router = express.Router();


router.get('/products', ProductController.getAllProducts);
router.get('/products/:id', ProductController.getProductById);
router.post('/products', ProductValidation.productValidationRules, productValidator.validate,
     ProductController.createNewProduct);
router.put('/products/:id', ProductValidation.productValidationRules, productValidator.validate, 
    ProductController.updateProduct);
router.get('/products/:id/seo-description',ProductController.getProductSeo);

router.get('/categories', CategoryController.getAllCategories);

router.get('/status', StatusController.getAllStatuses);

router.get('/orders', OrderController.getAllOrders);
router.get('/orders/status/:id', OrderController.getOrdersByStatusId);
router.post('/orders', OrderValidation.createOrderValidationRules, orderValidator.validate,  OrderController.createNewOrder);
router.patch('/orders/:id', OrderController.changeOrderStatus);


module.exports = router;