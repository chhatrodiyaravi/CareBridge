import { body, checkExact, param, query } from 'express-validator'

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

const ratingValidator = body('rating')
  .isInt({ min: 1, max: 5 })
  .withMessage('Rating must be a whole number between 1 and 5.')
  .toInt()

const commentValidator = body('comment')
  .optional()
  .isString()
  .trim()
  .isLength({ max: 2000 })
  .withMessage('Comment must not exceed 2000 characters.')

export const reviewIdValidators = [
  param('id').isMongoId().withMessage('Review ID is invalid.'),
]

export const reviewCreateValidators = [
  body('requestId').isMongoId().withMessage('A valid request ID is required.'),
  ratingValidator,
  commentValidator,
  checkExact(undefined, { locations: ['body'] }),
]

export const reviewUpdateValidators = [
  ...reviewIdValidators,
  ratingValidator,
  commentValidator,
  checkExact(undefined, { locations: ['body'] }),
]

export const volunteerReviewListValidators = [
  param('volunteerId')
    .isMongoId()
    .withMessage('Volunteer ID is invalid.'),
  ...paginationValidators,
  checkExact(undefined, { locations: ['query'] }),
]

export const myReviewListValidators = [
  ...paginationValidators,
  query('requestId')
    .optional()
    .isMongoId()
    .withMessage('Request ID is invalid.'),
  checkExact(undefined, { locations: ['query'] }),
]

export const adminReviewListValidators = [
  ...paginationValidators,
  query('visibility')
    .optional()
    .isIn(['visible', 'hidden'])
    .withMessage('Visibility filter must be visible or hidden.'),
  checkExact(undefined, { locations: ['query'] }),
]

export const reviewModerationValidators = [
  ...reviewIdValidators,
  body('isVisible')
    .isBoolean()
    .withMessage('isVisible must be a boolean.')
    .toBoolean(),
  body('moderationNote')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Moderation note must not exceed 1000 characters.'),
  checkExact(undefined, { locations: ['body'] }),
]
