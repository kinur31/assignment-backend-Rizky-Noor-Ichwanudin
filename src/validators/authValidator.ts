const {body} = require('express-validator')

exports.authValidator = [
    body('email').isEmail().withMessage('Email tidak valid'),
]