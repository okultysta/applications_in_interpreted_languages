const { body } = require('express-validator');


exports.productValidationRules = [
        body('name').notEmpty().withMessage('Name is required!'),
        body('description').notEmpty().withMessage('Description is required!'),
        body('unitPrice').isInt({min: 1}).withMessage('Price must be a positive number!'),
        body('unitWeight').isFloat({min: 0.001}).withMessage('weight must be a positive number!'),
]

exports.productListValidationRules = [
        body('*.name').notEmpty().withMessage('Name is required!'),
        body('*.description').notEmpty().withMessage('Description is required!'),
        body('*.unitPrice').isInt({min: 1}).withMessage('Price must be a positive number!'),
        body('*.unitWeight').isFloat({min: 0.001}).withMessage('weight must be a positive number!'),
]