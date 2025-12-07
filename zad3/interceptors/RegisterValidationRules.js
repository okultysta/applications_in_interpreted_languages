const { body } = require('express-validator');



exports.registerUserRules = [
    body('username').notEmpty().withMessage('username is required!'),
    body('password').notEmpty().withMessage('password cannot be empty!'),
    body('password').isLength({min: 8}).withMessage('password has to be at leats 8 characters long!'),
    body('email').notEmpty().withMessage('email is required!'),
    body('phoneNumber').notEmpty().withMessage('phone number is required!'),
    body('email').isEmail().withMessage('Illegal email format!'),
    body('phoneNumber').isNumeric().withMessage('phone number can contain only numbers!'),
    body('phoneNumber').isLength({min: 9, max: 9}).withMessage('phone number has to be 9 characters long!'),
]