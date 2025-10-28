const { body } = require('express-validator');


exports.registerValidator = [
body('name').isLength({ min: 2 }).withMessage('Name is required and must be at least 2 chars'),
body('email').isEmail().withMessage('Valid email is required'),
body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 chars'),
];


exports.loginValidator = [
body('email').isEmail().withMessage('Valid email is required'),
body('password').exists().withMessage('Password is required'),
];


exports.taskValidator = [
body('title').isLength({ min: 1 }).withMessage('Title is required'),
];