import { matchedData } from 'express-validator'
import { toSafeUser } from '../utils/safeUser.js'
import { getRequestStatusCounts } from '../services/requestStats.js'

export function getProfile(req, res) {
  return res.status(200).json({
    success: true,
    message: 'Profile retrieved.',
    data: { user: toSafeUser(req.user) },
  })
}

export async function getDashboard(req, res, next) {
  try {
    const requests = await getRequestStatusCounts({ user: req.user._id })
    return res.status(200).json({
      success: true,
      message: 'User dashboard retrieved.',
      data: {
        profile: toSafeUser(req.user),
        accountStatus: req.user.accountStatus,
        assistanceRequests: {
          total: requests.total,
          pending: requests.pending,
          accepted: requests.accepted,
          inProgress: requests.in_progress,
          completed: requests.completed,
          cancelled: requests.cancelled,
          rejected: requests.rejected,
          available: true,
        },
      },
    })
  } catch (error) {
    return next(error)
  }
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
