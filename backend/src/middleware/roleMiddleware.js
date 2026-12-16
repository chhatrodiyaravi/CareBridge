import Volunteer from '../models/Volunteer.js'

export function authorizeRoles(...allowedRoles) {
  return function roleAuthorization(req, res, next) {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.',
      })
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to access this resource.',
      })
    }

    return next()
  }
}

export async function requireApprovedVolunteer(req, res, next) {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required.',
    })
  }

  if (req.user.role !== 'volunteer') {
    return res.status(403).json({
      success: false,
      message: 'An approved volunteer account is required.',
    })
  }

  try {
    const volunteer = await Volunteer.findOne({ user: req.user._id }).select(
      'approvalStatus',
    )
    if (!volunteer || volunteer.approvalStatus !== 'approved') {
      return res.status(403).json({
        success: false,
        message: 'An approved volunteer account is required.',
      })
    }

    req.volunteer = volunteer
    return next()
  } catch (error) {
    return next(error)
  }
}
