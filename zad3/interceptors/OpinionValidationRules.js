const { body } = require('express-validator');

exports.createOpinionRules = [
    body('rating').notEmpty().withMessage('service rating from 1 to 5 is neccesary!'),
    body('rating').isInt({min:1, max:5}).withMessage('Rating is a number from 1 to 5!'),
    body('description').notEmpty().withMessage('Opinion comment/description is mandatory!')
]
