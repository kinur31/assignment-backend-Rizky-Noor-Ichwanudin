const {body} = require('express-validator')

exports.registerValidator = [
    body('name').notEmpty().withMessage('Nama tidak boleh kosong'),
    body('email').isEmail().withMessage('Email tidak valid'),
    body('password').isLength({min: 6}).withMessage('Password minimal 6 karakter'),
    body('nik').notEmpty().isLength({min: 15}).withMessage('NIK tidak boleh kosong'),
    body('role').notEmpty().withMessage('Role tidak boleh kosong'),

]