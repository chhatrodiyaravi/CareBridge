import { body, checkExact, param, query } from 'express-validator'
import { serviceCategories } from '../models/Service.js'

const statuses = [
  'pending',
  'accepted',
  'in_progress',
  'completed',
  'cancelled',
  'rejected',
]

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
]

const statusFilter = query('status')
  .optional()
  .isIn(statuses)
  .withMessage('Status filter is invalid.')

const cityFilter = query('city')
  .optional()
  .isString()
  .trim()
  .isLength({ min: 1, max: 100 })
  .withMessage('City must be between 1 and 100 characters.')

function isLocalTodayOrLater(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false
  }

  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return false
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return date >= today
}

export const requestIdValidators = [
  param('id').isMongoId().withMessage('Request ID is invalid.'),
]

export const emptyBodyValidators = [
  checkExact(undefined, { locations: ['body'] }),
]

export const createRequestValidators = [
  body('service').isMongoId().withMessage('A valid service ID is required.'),
  body('description')
    .isString()
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must be between 10 and 1000 characters.'),
  body('location')
    .isObject({ strict: true })
    .withMessage('Location must be an object.')
    .custom(
      (location) =>
        location !== null &&
        typeof location === 'object' &&
        !Array.isArray(location) &&
        Object.keys(location).every((key) =>
          ['address', 'city', 'state', 'pincode'].includes(key),
        ),
    )
    .withMessage('Location contains unsupported fields.'),
  body('location.address')
    .isString()
    .trim()
    .isLength({ min: 1, max: 300 })
    .withMessage('Address must be between 1 and 300 characters.'),
  body('location.city')
    .isString()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('City must be between 1 and 100 characters.'),
  body('location.state')
    .isString()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('State must be between 1 and 100 characters.'),
  body('location.pincode')
    .isString()
    .trim()
    .matches(/^\d{6}$/)
    .withMessage('Pincode must contain exactly 6 digits.'),
  body('requestedDate')
    .custom(isLocalTodayOrLater)
    .withMessage('Requested date must be today or a valid future date.'),
  body('timeSlot')
    .isIn(['Morning', 'Afternoon', 'Evening'])
    .withMessage('Time slot must be Morning, Afternoon, or Evening.'),
  checkExact(undefined, { locations: ['body'] }),
]

export const requestListValidators = [
  ...paginationValidators,
  statusFilter,
  checkExact(undefined, { locations: ['query'] }),
]

export const availableRequestValidators = [
  ...paginationValidators,
  query('category')
    .optional()
    .isIn(serviceCategories)
    .withMessage('Service category filter is invalid.'),
  cityFilter,
  checkExact(undefined, { locations: ['query'] }),
]

export const adminRequestListValidators = [
  ...paginationValidators,
  statusFilter,
  query('service')
    .optional()
    .isMongoId()
    .withMessage('Service ID filter is invalid.'),
  cityFilter,
  query('search')
    .optional({ values: 'falsy' })
    .isString()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Search must be between 1 and 100 characters.'),
  checkExact(undefined, { locations: ['query'] }),
]

function reasonValidators(field, label) {
  return [
    body(field)
      .isString()
      .trim()
      .isLength({ min: 5, max: 1000 })
      .withMessage(`${label} must be between 5 and 1000 characters.`),
    checkExact(undefined, { locations: ['body'] }),
  ]
}

export const cancelRequestValidators = [
  ...requestIdValidators,
  ...reasonValidators('cancellationReason', 'Cancellation reason'),
]

export const releaseRequestValidators = [
  ...requestIdValidators,
  ...reasonValidators('releaseReason', 'Release reason'),
]

export const rejectRequestValidators = [
  ...requestIdValidators,
  ...reasonValidators('rejectionReason', 'Rejection reason'),
]
