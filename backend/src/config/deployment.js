export function validateProductionConfig() {
  if (process.env.NODE_ENV !== 'production') {
    return
  }

  const frontendUrl = process.env.FRONTEND_URL
  if (!frontendUrl) {
    throw new Error('FRONTEND_URL is required in production.')
  }

  let parsedFrontendUrl
  try {
    parsedFrontendUrl = new URL(frontendUrl)
  } catch {
    throw new Error('FRONTEND_URL must be a valid HTTPS origin in production.')
  }

  if (
    parsedFrontendUrl.protocol !== 'https:' ||
    parsedFrontendUrl.pathname !== '/' ||
    parsedFrontendUrl.search ||
    parsedFrontendUrl.hash
  ) {
    throw new Error('FRONTEND_URL must be a valid HTTPS origin in production.')
  }

  const cloudinaryVariables = [
    'CLOUDINARY_CLOUD_NAME',
    'CLOUDINARY_API_KEY',
    'CLOUDINARY_API_SECRET',
  ]
  const missingCloudinaryVariables = cloudinaryVariables.filter(
    (name) => !process.env[name],
  )

  if (missingCloudinaryVariables.length > 0) {
    throw new Error(
      `Missing required production configuration: ${missingCloudinaryVariables.join(', ')}.`,
    )
  }
}
