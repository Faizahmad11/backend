import { body, param, validationResult } from 'express-validator';

// ===== USER / AUTH =====
export const validateSignup = () => [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('username').notEmpty().withMessage('Username is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 chars'),
  body('role').isIn(['landlord', 'tenant']).withMessage('Role must be landlord or tenant'),
];

export const validateLogin = () => [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
];

export const validateSocialLogin = () => [
  body('email').isEmail().withMessage('Valid email is required'),
  body('name').notEmpty().withMessage('Name is required'),
  body('provider').notEmpty().withMessage('Provider is required'),
];

// ===== LISTINGS =====
export const validateListing = () => [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('price').isNumeric().withMessage('Price must be a number'),
  body('location').notEmpty().withMessage('Location is required'),
];

export const validateUserId = () => [
  param('userId').isMongoId().withMessage('Invalid user ID'),
];

export const validateListingId = () => [
  param('listingId').isMongoId().withMessage('Invalid listing ID'),
];

// ===== VALIDATION RESULT =====
export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};