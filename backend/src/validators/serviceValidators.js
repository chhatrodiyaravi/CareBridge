import { body, checkExact, param, query } from 'express-validator'
import { serviceCategories } from '../models/Service.js'

const paginationValidators = [
  query('page')
    .optional()
    .isInt({ min: 1, max: 1000000 })
    .withMessage('Page must be a positive integer.')
    .toInt(),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100.')
    .toInt(),
  query('search')
    .optional({ values: 'falsy' })
    .isString()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Search must be 100 characters or fewer.'),
]

function isValidImage(image) {
  if (image === null) {
    return true
  }
  if (
    typeof image !== 'object' ||
    Array.isArray(image) ||
    Object.keys(image).sort().join(',') !== 'publicId,url' ||
    typeof image.url !== 'string' ||
    typeof image.publicId !== 'string' ||
    image.publicId.trim().length === 0 ||
    image.publicId.length > 512
  ) {
    return false
  }

  try {
    return new URL(image.url).protocol === 'https:'
  } catch {
    return false
  }
}

const imageValidator = body('image')
  .optional()
  .custom(isValidImage)
  .withMessage('Image must contain a secure URL and a Cloudinary public ID.')

const commonBodyValidators = [
  body('title')
    .optional()
    .isString()
    .trim()
    .isLength({ min: 2, max: 160 })
    .withMessage('Title must be between 2 and 160 characters.'),
  body('category')
    .optional()
    .isIn(serviceCategories)
    .withMessage('Category is invalid.'),
  body('shortDescription')
    .optional()
    .isString()
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('Short description must be 500 characters or fewer.'),
  body('description')
    .optional()
    .isString()
    .trim()
    .isLength({ min: 1, max: 10000 })
    .withMessage('Description must be 10000 characters or fewer.'),
  body('requirements')
    .optional()
    .isArray({ max: 25 })
    .withMessage('Requirements must be an array of at most 25 items.'),
  body('requirements.*')
    .isString()
    .trim()
    .isLength({ min: 1, max: 250 })
    .withMessage('Each requirement must be between 1 and 250 characters.'),
  imageValidator,
]

export const publicServiceListValidators = [
  ...paginationValidators,
  query('category')
    .optional()
    .isIn(serviceCategories)
    .withMessage('Category filter is invalid.'),
  checkExact(),
]

export const adminServiceListValidators = [
  ...paginationValidators,
  query('category')
    .optional()
    .isIn(serviceCategories)
    .withMessage('Category filter is invalid.'),
  query('status')
    .optional()
    .isIn(['active', 'inactive'])
    .withMessage('Status filter is invalid.'),
  checkExact(),
]

export const serviceIdValidators = [
  param('id').isMongoId().withMessage('Service ID is invalid.'),
]

export const serviceSlugValidators = [
  param('slug')
    .isString()
    .isLength({ min: 1, max: 180 })
    .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .withMessage('Service slug is invalid.'),
]

export const createServiceValidators = [
  body('title')
    .isString()
    .trim()
    .isLength({ min: 2, max: 160 })
    .withMessage('Title must be between 2 and 160 characters.'),
  body('category')
    .isIn(serviceCategories)
    .withMessage('Category is invalid.'),
  body('shortDescription')
    .isString()
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('Short description must be 500 characters or fewer.'),
  body('description')
    .isString()
    .trim()
    .isLength({ min: 1, max: 10000 })
    .withMessage('Description must be 10000 characters or fewer.'),
  body('requirements')
    .optional()
    .isArray({ max: 25 })
    .withMessage('Requirements must be an array of at most 25 items.'),
  body('requirements.*')
    .optional()
    .isString()
    .trim()
    .isLength({ min: 1, max: 250 })
    .withMessage('Each requirement must be between 1 and 250 characters.'),
  imageValidator,
  checkExact(),
]

export const updateServiceValidators = [
  ...serviceIdValidators,
  ...commonBodyValidators,
  checkExact(),
]

export const updateServiceStatusValidators = [
  ...serviceIdValidators,
  body('status')
    .isIn(['active', 'inactive'])
    .withMessage('Status must be active or inactive.'),
  checkExact(),
]
