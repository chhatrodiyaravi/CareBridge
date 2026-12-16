function errorHandler(error, req, res, _next) {
  const statusCode =
    Number.isInteger(error.statusCode)
      ? error.statusCode
      : Number.isInteger(error.status)
        ? error.status
        : 500

  if (statusCode >= 500) {
    console.error(error)
  }

  res.status(statusCode).json({
    success: false,
    message:
      statusCode >= 500
        ? error.publicMessage || 'Internal server error.'
        : statusCode === 400
          ? 'Invalid request.'
          : error.message,
  })
}

export default errorHandler
