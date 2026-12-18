const sameSiteValues = new Set(['strict', 'lax', 'none'])

export function getAuthCookieName() {
  return process.env.AUTH_COOKIE_NAME || 'carebridge_token'
}

export function getAuthCookieOptions(rememberMe = false) {
  const sameSite = (process.env.AUTH_COOKIE_SAME_SITE || 'lax').toLowerCase()
  const secureSetting = process.env.AUTH_COOKIE_SECURE
  const secure = secureSetting
    ? secureSetting.toLowerCase() === 'true'
    : process.env.NODE_ENV === 'production'

  if (!sameSiteValues.has(sameSite)) {
    throw new Error('AUTH_COOKIE_SAME_SITE must be strict, lax, or none.')
  }

  if (sameSite === 'none' && !secure) {
    throw new Error('AUTH_COOKIE_SECURE must be true when SameSite is none.')
  }

  return {
    httpOnly: true,
    secure,
    sameSite,
    path: '/',
    ...(rememberMe ? { maxAge: 30 * 24 * 60 * 60 * 1000 } : {}),
    ...(process.env.AUTH_COOKIE_DOMAIN
      ? { domain: process.env.AUTH_COOKIE_DOMAIN }
      : {}),
  }
}

export function getJwtSecret() {
  const secret = process.env.JWT_SECRET

  if (!secret || secret.length < 32) {
    throw new Error('JWT_SECRET must be set to at least 32 characters.')
  }

  return secret
}

export function validateAuthConfig() {
  getJwtSecret()
  const cookieOptions = getAuthCookieOptions()

  if (
    process.env.NODE_ENV === 'production' &&
    (!cookieOptions.secure || cookieOptions.sameSite !== 'none')
  ) {
    throw new Error(
      'Production auth cookies require AUTH_COOKIE_SECURE=true and AUTH_COOKIE_SAME_SITE=none.',
    )
  }
}
