import 'dotenv/config'
import mongoose from 'mongoose'
import validator from 'validator'
import { connectToDatabase } from '../src/config/db.js'
import User from '../src/models/User.js'

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  const password = process.env.ADMIN_PASSWORD
  const name = process.env.ADMIN_NAME?.trim() || 'CareBridge Admin'

  if (!email || !validator.isEmail(email)) {
    throw new Error('Set a valid ADMIN_EMAIL before running the admin seed.')
  }

  if (
    !password ||
    !validator.isStrongPassword(password, {
      minLength: 12,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    })
  ) {
    throw new Error(
      'ADMIN_PASSWORD must be at least 12 characters with uppercase, lowercase, number, and symbol characters.',
    )
  }

  await connectToDatabase()

  const existingUser = await User.findOne({ email })
  if (existingUser) {
    if (existingUser.role !== 'admin') {
      throw new Error(
        'An account already uses ADMIN_EMAIL but is not an admin; no changes were made.',
      )
    }
    console.log('Admin account already exists; no changes made.')
    return
  }

  await User.create({
    name,
    email,
    password,
    role: 'admin',
    accountStatus: 'active',
    volunteerApprovalStatus: 'not_applicable',
  })
  console.log('Admin account created.')
}

try {
  await seedAdmin()
} catch (error) {
  console.error('Admin seed failed:', error.message)
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
