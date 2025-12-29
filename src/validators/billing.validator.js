const { body, validationResult } = require('express-validator');

const billingValidator = {
    createBill: [
        body('amount')
            .isNumeric()
            .withMessage('Amount must be a number')
            .notEmpty()
            .withMessage('Amount is required'),
        body('description')
            .isString()
            .withMessage('Description must be a string')
            .notEmpty()
            .withMessage('Description is required'),
        body('date')
            .isISO8601()
            .withMessage('Date must be a valid ISO8601 date')
            .notEmpty()
            .withMessage('Date is required'),
        (req, res, next) => {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }
            next();
        }
    ],
    updateBill: [
        body('amount')
            .optional()
            .isNumeric()
            .withMessage('Amount must be a number'),
        body('description')
            .optional()
            .isString()
            .withMessage('Description must be a string'),
        body('date')
            .optional()
            .isISO8601()
            .withMessage('Date must be a valid ISO8601 date'),
        (req, res, next) => {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({ errors: errors.array() });
            }
            next();
        }
    ]
};

module.exports = billingValidator;