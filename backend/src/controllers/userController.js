import { matchedData } from 'express-validator'
import { toSafeUser } from '../utils/safeUser.js'

export function getProfile(req, res) {
  return res.status(200).json({
    success: true,
    message: 'Profile retrieved.',
    data: { user: toSafeUser(req.user) },
  })
}

export function getDashboard(req, res) {
  return res.status(200).json({
    success: true,
    message: 'User dashboard retrieved.',
    data: {
      profile: toSafeUser(req.user),
      accountStatus: req.user.accountStatus,
      assistanceRequests: {
        total: 0,
        pending: 0,
        completed: 0,
        available: false,
      },
      requestMessage:
        'Request counts are unavailable until the request module is implemented.',
    },
  })
}

export async function updateProfile(req, res, next) {
  const updates = matchedData(req, { locations: ['body'] })
  const fields = Object.keys(updates)

  if (fields.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Provide at least one permitted profile field to update.',
    })
  }

  try {
    for (const field of fields) {
      req.user[field] = updates[field]
    }

    await req.user.save()
    return res.status(200).json({
      success: true,
      message: 'Profile updated.',
      data: { user: toSafeUser(req.user) },
    })
  } catch (error) {
    return next(error)
  }
}
