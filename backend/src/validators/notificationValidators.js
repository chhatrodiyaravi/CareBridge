import { param, query } from 'express-validator'

export const notificationIdValidators = [
  param('id').isMongoId().withMessage('Notification ID is invalid.'),
]

export const notificationListValidators = [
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
  query('unread')
    .optional()
    .isIn(['true', 'false'])
    .withMessage('Unread filter must be true or false.')
    .toBoolean(),
]
