const express = require('express');
const ProductController = require('../controllers/ProductController');
const CategoryController = require('../controllers/CategoryController');
const StatusController = require('../controllers/StatusController');
const OrderController = require('../controllers/OrderController');
const productValidator = require('../interceptors/ProductValidator');
const ProductValidation = require('../interceptors/ValidProductRules');
const orderValidator = require('../interceptors/OrderValidator');
const OrderValidation = require('../interceptors/ValidOrderRules');
const RegisterValidator = require('../interceptors/RegistrationValidator')
const AuthController = require('../interceptors/AuthController');;
const RegistrationValidRules = require('../interceptors/RegisterValidationRules');
const AccessControlerProvider = require('../interceptors/AccessControllProvider');
const OpinionValidationRules = require('../interceptors/OpinionValidationRules');
const OpinionController = require('../controllers/OpinionController');

const router = express.Router();


router.get('/products',AuthController.authenticateJwt, ProductController.getAllProducts);
router.get('/products/:id', AuthController.authenticateJwt,ProductController.getProductById);
router.post('/products',AuthController.authenticateJwt,
    AccessControlerProvider.allowRoles(2), ProductValidation.productValidationRules, productValidator.validate,
     ProductController.createNewProduct);
router.put('/products/:id', AuthController.authenticateJwt,
    AccessControlerProvider.allowRoles(2),
    ProductValidation.productValidationRules, productValidator.validate, 
    ProductController.updateProduct);
router.get('/products/:id/seo-description',AuthController.authenticateJwt,ProductController.getProductSeo);

router.get('/categories', AuthController.authenticateJwt,CategoryController.getAllCategories);

router.get('/status',AuthController.authenticateJwt, StatusController.getAllStatuses);

router.get('/orders',AuthController.authenticateJwt, OrderController.getAllOrders);
router.get('/orders/status/:id', AuthController.authenticateJwt,OrderController.getOrdersByStatusId);
router.post('/orders',AuthController.authenticateJwt, OrderValidation.createOrderValidationRules, orderValidator.validate,  OrderController.createNewOrder);
router.patch('/orders/:id', AuthController.authenticateJwt, OrderController.changeOrderStatus);
router.post('/orders/:id/opinions', AuthController.authenticateJwt, AccessControlerProvider.allowRoles(1),
OpinionValidationRules.createOpinionRules, orderValidator.validate, OpinionController.createNewOpinion);

router.post('/auth/register', RegistrationValidRules.registerUserRules,
    RegisterValidator.validate,AuthController.register);
router.post('/auth/login', AuthController.authenticate);
router.post('/auth/refresh', AuthController.getNewJwtToken);

router.post('/init', AuthController.authenticateJwt,
    AccessControlerProvider.allowRoles(2), ProductValidation.productListValidationRules,
    productValidator.validate, ProductController.initializeProductList);



module.exports = router;