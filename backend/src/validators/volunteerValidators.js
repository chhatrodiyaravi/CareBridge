import { body, checkExact } from 'express-validator'

const days = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]
const timeSlots = ['Morning', 'Afternoon', 'Evening']

function requiredOrOptional(chain, required) {
  if (!required) {
    chain.optional()
  }
  return chain
}

function skillValidators(required) {
  const chain = body('skills')
  if (!required) {
    chain.optional()
  }
  return [
    chain
      .isArray({ min: required ? 1 : 0, max: 20 })
      .withMessage('Skills must contain between 1 and 20 items.')
      .bail()
      .custom((skills) => {
        const normalized = skills.map((skill) =>
          typeof skill === 'string' ? skill.trim().toLowerCase() : '',
        )
        return normalized.every(Boolean) &&
          new Set(normalized).size === normalized.length
      })
      .withMessage('Skills must be non-empty and unique.'),
    body('skills.*')
      .isString()
      .withMessage('Each skill must be a string.')
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage('Each skill must be between 2 and 50 characters.'),
  ]
}

function availabilityValidators(field, required = false) {
  const objectChain = body(field)
  if (!required) {
    objectChain.optional()
  }

  return [
    objectChain
      .isObject()
      .withMessage('Availability must be an object.')
      .bail()
      .custom((value) =>
        Object.keys(value).every((key) => ['days', 'timeSlots'].includes(key)),
      )
      .withMessage('Availability contains unsupported fields.'),
    requiredOrOptional(body(`${field}.days`), required)
      .isArray({ max: 7 })
      .withMessage('Available days must be an array of up to 7 days.')
      .bail()
      .custom((value) => new Set(value).size === value.length)
      .withMessage('Available days must not contain duplicates.'),
    body(`${field}.days.*`)
      .isIn(days)
      .withMessage('Available day is invalid.'),
    requiredOrOptional(body(`${field}.timeSlots`), required)
      .isArray({ max: 3 })
      .withMessage('Time slots must be an array of up to 3 values.')
      .bail()
      .custom((value) => new Set(value).size === value.length)
      .withMessage('Time slots must not contain duplicates.'),
    body(`${field}.timeSlots.*`)
      .isIn(timeSlots)
      .withMessage('Time slot is invalid.'),
  ]
}

function serviceLocationValidators(required) {
  const locationChain = body('serviceLocation')
  if (!required) {
    locationChain.optional()
  }

  return [
    locationChain
      .isObject()
      .withMessage('Service location must be an object.')
      .bail()
      .custom((value) =>
        Object.keys(value).every((key) =>
          ['city', 'state', 'pincode'].includes(key),
        ),
      )
      .withMessage('Service location contains unsupported fields.'),
    requiredOrOptional(body('serviceLocation.city'), required)
      .isString()
      .withMessage('Service city is required.')
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage('Service city must be between 2 and 100 characters.'),
    requiredOrOptional(body('serviceLocation.state'), required)
      .isString()
      .withMessage('Service state is required.')
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage('Service state must be between 2 and 100 characters.'),
    requiredOrOptional(body('serviceLocation.pincode'), required)
      .isString()
      .withMessage('Service pincode is required.')
      .trim()
      .matches(/^\d{6}$/)
      .withMessage('Service pincode must contain exactly 6 digits.'),
  ]
}

export const applicationValidators = [
  body('bio')
    .isString()
    .withMessage('Bio is required.')
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('Bio must be between 10 and 2000 characters.'),
  ...skillValidators(true),
  ...serviceLocationValidators(true),
  checkExact(),
]

export const volunteerProfileValidators = [
  body('bio')
    .optional()
    .isString()
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('Bio must be between 10 and 2000 characters.'),
  ...skillValidators(false),
  ...availabilityValidators('availability'),
  ...serviceLocationValidators(false),
  checkExact(),
]

export const availabilityValidatorsOnly = [
  body('days')
    .optional()
    .isArray({ max: 7 })
    .withMessage('Available days must be an array of up to 7 days.')
    .bail()
    .custom((value) => new Set(value).size === value.length)
    .withMessage('Available days must not contain duplicates.'),
  body('days.*').isIn(days).withMessage('Available day is invalid.'),
  body('timeSlots')
    .optional()
    .isArray({ max: 3 })
    .withMessage('Time slots must be an array of up to 3 values.')
    .bail()
    .custom((value) => new Set(value).size === value.length)
    .withMessage('Time slots must not contain duplicates.'),
  body('timeSlots.*').isIn(timeSlots).withMessage('Time slot is invalid.'),
  checkExact(),
]
