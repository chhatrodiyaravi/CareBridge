const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isValidEmail(value) {
  return emailPattern.test(value.trim())
}

export function isValidIndianPhone(value) {
  const normalizedPhone = value.replace(/[\s-]/g, '')
  return /^(?:\+91|0)?[6-9]\d{9}$/.test(normalizedPhone)
}

export function isValidPinCode(value) {
  return /^\d{6}$/.test(value.trim())
}
