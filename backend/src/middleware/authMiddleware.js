import jwt from 'jsonwebtoken'
import mongoose from 'mongoose'
import User from '../models/User.js'
import { getAuthCookieName, getJwtSecret } from '../config/auth.js'

export async function authenticate(req, res, next) {
  const token = req.cookies?.[getAuthCookieName()]

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required.',
    })
  }

  let payload
  try {
    payload = jwt.verify(token, getJwtSecret())
  } catch {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired authentication token.',
    })
  }

  if (
    typeof payload === 'string' ||
    typeof payload.sub !== 'string' ||
    !Number.isInteger(payload.tokenVersion) ||
    !mongoose.isValidObjectId(payload.sub)
  ) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired authentication token.',
    })
  }

  try {
    const user = await User.findById(payload.sub).select('+tokenVersion')

    if (!user || user.tokenVersion !== payload.tokenVersion) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired authentication token.',
      })
    }

    if (user.accountStatus !== 'active') {
      return res.status(403).json({
        success: false,
        message: 'This account is suspended.',
      })
    }

    req.user = user
    return next()
  } catch (error) {
    return next(error)
  }
}
