const express = require('express');
const ProductController = require('../controllers/ProductController');
const CategoryController = require('../controllers/CategoryController');
const StatusController = require('../controllers/StatusController');
const OrderController = require('../controllers/OrderController');

const router = express.Router();


router.get('/products', ProductController.getAllProducts);
router.get('/products/:id', ProductController.getProductById);
router.post('/products', ProductController.createNewProduct);
router.put('/products/:id', ProductController.updateProduct);

router.get('/categories', CategoryController.getAllCategories);

router.get('/status', StatusController.getAllStatuses);

router.get('/orders', OrderController.getAllOrders);
router.get('/orders/status/:id', OrderController.getOrdersByStatusId);
router.post('/orders', OrderController.createNewOrder);
router.patch('/orders/:id', OrderController.changeOrderStatus);


module.exports = router;