const stateChangingMethods = new Set(['POST', 'PUT', 'PATCH', 'DELETE'])

export function validateRequestOrigin(req, res, next) {
  if (!stateChangingMethods.has(req.method)) {
    return next()
  }

  const expectedOrigin = new URL(
    process.env.FRONTEND_URL || 'http://localhost:5173',
  ).origin
  const requestOrigin = req.get('origin')

  if (requestOrigin !== expectedOrigin) {
    return res.status(403).json({
      success: false,
      message: 'Request origin is not allowed.',
    })
  }

  return next()
}
