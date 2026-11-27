import {
  isValidEmail,
  isValidIndianPhone,
  isValidPinCode,
} from './authValidation.js'

export function validateRegistration(values, { volunteer = false } = {}) {
  const errors = {}

  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required.'
  }
  if (!values.email.trim()) {
    errors.email = 'Email address is required.'
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!values.phone.trim()) {
    errors.phone = 'Phone number is required.'
  } else if (!isValidIndianPhone(values.phone)) {
    errors.phone = 'Enter a valid Indian phone number.'
  }
  if (!values.password) {
    errors.password = 'Password is required.'
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.'
  }
  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.'
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.'
  }
  if (!values.address.trim()) {
    errors.address = 'Address is required.'
  }
  if (!values.city.trim()) {
    errors.city = 'City is required.'
  }
  if (!values.state.trim()) {
    errors.state = 'State is required.'
  }
  if (!values.pinCode.trim()) {
    errors.pinCode = 'PIN code is required.'
  } else if (!isValidPinCode(values.pinCode)) {
    errors.pinCode = 'PIN code must contain 6 digits.'
  }
  if (volunteer && values.categories.length === 0) {
    errors.categories = 'Select at least one assistance category.'
  }
  if (volunteer && !values.availability) {
    errors.availability = 'Select your availability.'
  }
  if (!values.acceptTerms) {
    errors.acceptTerms = 'You must accept the Terms and Privacy Policy.'
  }

  return errors
}
