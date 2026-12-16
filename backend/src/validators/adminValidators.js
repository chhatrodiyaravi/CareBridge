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
  query('search')
    .optional({ values: 'falsy' })
    .isString()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Search must be 100 characters or fewer.'),
]

export const adminUserListValidators = [
  ...paginationValidators,
  query('accountStatus')
    .optional()
    .isIn(['active', 'suspended'])
    .withMessage('Account status filter is invalid.'),
  checkExact(),
]

export const adminVolunteerListValidators = [
  ...paginationValidators,
  query('approvalStatus')
    .optional()
    .isIn(['pending', 'approved', 'rejected'])
    .withMessage('Approval status filter is invalid.'),
  checkExact(),
]

export const volunteerIdValidators = [
  param('id').isMongoId().withMessage('Volunteer ID is invalid.'),
]

export const userStatusValidators = [
  param('id').isMongoId().withMessage('User ID is invalid.'),
  body('accountStatus')
    .isIn(['active', 'suspended'])
    .withMessage('Account status must be active or suspended.'),
  checkExact(),
]

export const rejectVolunteerValidators = [
  param('id').isMongoId().withMessage('Volunteer ID is invalid.'),
  body('rejectionReason')
    .isString()
    .withMessage('A rejection reason is required.')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Rejection reason must be between 10 and 1000 characters.'),
  checkExact(),
]

export const approveVolunteerValidators = [
  param('id').isMongoId().withMessage('Volunteer ID is invalid.'),
  checkExact(),
]
