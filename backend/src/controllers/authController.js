import bcrypt from 'bcrypt'
import { randomBytes } from 'node:crypto'
import jwt from 'jsonwebtoken'
import { matchedData } from 'express-validator'
import User from '../models/User.js'
import {
  getAuthCookieName,
  getAuthCookieOptions,
  getJwtSecret,
} from '../config/auth.js'
import { toSafeUser } from '../utils/safeUser.js'

const dummyPasswordHash = bcrypt.hash(
  randomBytes(32).toString('hex'),
  12,
)

function sendAccountAlreadyExists(res) {
  return res.status(409).json({
    success: false,
    message: 'An account with this email already exists.',
  })
}

export async function register(req, res, next) {
  const data = matchedData(req, { locations: ['body'] })

  try {
    const email = data.email.toLowerCase()
    if (await User.exists({ email })) {
      return sendAccountAlreadyExists(res)
    }

    const role = data.role || 'user'
    const user = await User.create({
      ...data,
      email,
      role,
      accountStatus: 'active',
      volunteerApprovalStatus:
        role === 'volunteer' ? 'pending' : 'not_applicable',
    })

    return res.status(201).json({
      success: true,
      message: 'Registration successful.',
      data: { user: toSafeUser(user) },
    })
  } catch (error) {
    if (error.code === 11000) {
      return sendAccountAlreadyExists(res)
    }
    return next(error)
  }
}

export async function login(req, res, next) {
  const {
    email,
    password,
    rememberMe = false,
  } = matchedData(req, { locations: ['body'] })

  try {
    const user = await User.findOne({ email }).select('+password +tokenVersion')
    const storedHash = user ? user.password : await dummyPasswordHash
    const passwordMatches = await bcrypt.compare(password, storedHash)

    if (!user || !passwordMatches) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      })
    }

    if (user.accountStatus !== 'active') {
      return res.status(403).json({
        success: false,
        message: 'This account is suspended.',
      })
    }

    const token = jwt.sign(
      {
        role: user.role,
        tokenVersion: user.tokenVersion,
      },
      getJwtSecret(),
      {
        subject: user.id,
        expiresIn: rememberMe ? '30d' : process.env.JWT_EXPIRES_IN || '1d',
      },
    )

    res.cookie(getAuthCookieName(), token, getAuthCookieOptions(rememberMe))

    return res.status(200).json({
      success: true,
      message: 'Login successful.',
      data: { user: toSafeUser(user) },
    })
  } catch (error) {
    return next(error)
  }
}

export function logout(req, res) {
  res.clearCookie(getAuthCookieName(), getAuthCookieOptions())

  return res.status(200).json({
    success: true,
    message: 'Logout successful.',
    data: {},
  })
}

export function getCurrentUser(req, res) {
  return res.status(200).json({
    success: true,
    message: 'Current user retrieved.',
    data: { user: toSafeUser(req.user) },
  })
}

export async function changePassword(req, res, next) {
  const { currentPassword, newPassword } = matchedData(req, {
    locations: ['body'],
  })

  try {
    const user = await User.findById(req.user.id).select(
      '+password +tokenVersion',
    )
    if (!user || !(await user.comparePassword(currentPassword))) {
      return res.status(400).json({
        success: false,
        message: 'Current password is incorrect.',
      })
    }

    user.password = newPassword
    user.tokenVersion += 1
    await user.save()

    res.clearCookie(getAuthCookieName(), getAuthCookieOptions())
    return res.status(200).json({
      success: true,
      message: 'Password changed. Please log in again.',
      data: {},
    })
  } catch (error) {
    return next(error)
  }
}
