const express = require('express');
const { body } = require('express-validator');
const {
  getAllPolicies,
  getPolicyById,
  createPolicy,
  updatePolicy,
  deletePolicy,
  getSummary,
} = require('../controllers/policyController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

// Validation rules
const policyValidation = [
  body('insuranceType')
    .trim()
    .notEmpty()
    .withMessage('Insurance type is required'),
  body('insurerName')
    .trim()
    .notEmpty()
    .withMessage('Insurer name is required'),
  body('startDate')
    .isISO8601()
    .withMessage('Start date must be a valid date'),
  body('expirationDate')
    .isISO8601()
    .withMessage('Expiration date must be a valid date'),
  body('paymentAmount')
    .isFloat({ min: 0 })
    .withMessage('Payment amount must be a positive number'),
  body('paymentFrequency')
    .isIn(['monthly', 'annual'])
    .withMessage('Payment frequency must be either monthly or annual'),
  body('policyNumber').optional().trim(),
];

router.get('/', getAllPolicies);
router.get('/summary', getSummary);
router.get('/:id', getPolicyById);
router.post('/', policyValidation, createPolicy);
router.put('/:id', policyValidation, updatePolicy);
router.delete('/:id', deletePolicy);

module.exports = router;

