import { body, checkExact } from 'express-validator'

const passwordRules = (field) =>
  body(field)
    .isString()
    .withMessage('Password must be a string.')
    .isStrongPassword({
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    })
    .withMessage(
      'Password must be at least 8 characters and include uppercase, lowercase, number, and symbol characters.',
    )

export const registerValidators = [
  body('name')
    .isString()
    .withMessage('Name is required.')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters.'),
  body('email')
    .isEmail()
    .withMessage('A valid email address is required.')
    .normalizeEmail(),
  passwordRules('password'),
  body('phone')
    .optional({ values: 'falsy' })
    .isString()
    .trim()
    .isLength({ max: 30 })
    .matches(/^[+\d()\-\s]*$/)
    .withMessage('Phone number is invalid.'),
  body('address')
    .optional({ values: 'falsy' })
    .isString()
    .trim()
    .isLength({ max: 300 })
    .withMessage('Address must be 300 characters or fewer.'),
  body('city')
    .optional({ values: 'falsy' })
    .isString()
    .trim()
    .isLength({ max: 100 })
    .withMessage('City must be 100 characters or fewer.'),
  body('state')
    .optional({ values: 'falsy' })
    .isString()
    .trim()
    .isLength({ max: 100 })
    .withMessage('State must be 100 characters or fewer.'),
  body('pincode')
    .optional({ values: 'falsy' })
    .isString()
    .trim()
    .matches(/^\d{6}$/)
    .withMessage('Pincode must contain exactly 6 digits.'),
  body('role')
    .optional()
    .isIn(['user', 'volunteer'])
    .withMessage('Role must be user or volunteer.'),
  checkExact(),
]

export const loginValidators = [
  body('email')
    .isEmail()
    .withMessage('A valid email address is required.')
    .normalizeEmail(),
  body('password')
    .isString()
    .withMessage('Password is required.')
    .notEmpty()
    .withMessage('Password is required.'),
  body('rememberMe')
    .optional()
    .isBoolean()
    .withMessage('Remember me must be a boolean.')
    .toBoolean(),
  checkExact(),
]

export const changePasswordValidators = [
  body('currentPassword')
    .isString()
    .withMessage('Current password is required.')
    .notEmpty()
    .withMessage('Current password is required.'),
  passwordRules('newPassword'),
  body('newPassword')
    .custom((value, { req }) => value !== req.body.currentPassword)
    .withMessage('New password must be different from the current password.'),
  checkExact(),
]

export const profileUpdateValidators = [
  body('name')
    .optional()
    .isString()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters.'),
  body('phone')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 30 })
    .matches(/^[+\d()\-\s]*$/)
    .withMessage('Phone number is invalid.'),
  body('address')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 300 })
    .withMessage('Address must be 300 characters or fewer.'),
  body('city')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 100 })
    .withMessage('City must be 100 characters or fewer.'),
  body('state')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 100 })
    .withMessage('State must be 100 characters or fewer.'),
  body('pincode')
    .optional()
    .isString()
    .trim()
    .matches(/^\d{6}$/)
    .withMessage('Pincode must contain exactly 6 digits.'),
  checkExact(),
]
