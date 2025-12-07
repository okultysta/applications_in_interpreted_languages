const { body } = require('express-validator');


exports.createOrderValidationRules = [
        body('statusId').notEmpty().withMessage('status is required!'),
        body('username').notEmpty().withMessage('username is required!'),
        body('email').notEmpty().withMessage('email is required!'),
        body('phoneNumber').notEmpty().withMessage('phone number is required!'),
        body('email').isEmail().withMessage('Illegal email format!'),
        body('phoneNumber').isNumeric().withMessage('phone number can contain only numbers!'),
        body('phoneNumber').isLength({min: 9, max: 9}).withMessage('phone number has to be 9 characters long!'),
        body('products.*.quantity').isEmpty().withMessage('quantity cannot be empty!'),
        body('products.*.quantity').isInt().withMessage('quantity has to be numeric value!'),
        body('products.*.quantity').isInt({min: 1}).withMessage('quantity has to be greater than zero!')
]
