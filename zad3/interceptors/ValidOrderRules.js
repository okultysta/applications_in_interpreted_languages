const { body } = require('express-validator');


exports.createOrderValidationRules = [
        body('statusId').notEmpty().withMessage('status is required!'),
        body('products.*.quantity').notEmpty().withMessage('quantity cannot be empty!'),
        body('products.*.quantity').isInt().withMessage('quantity has to be numeric value!'),
        body('products.*.quantity').isInt({min: 1}).withMessage('quantity has to be greater than zero!')
]
