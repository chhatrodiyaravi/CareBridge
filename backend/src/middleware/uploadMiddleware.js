import path from 'node:path'
import multer from 'multer'

const imageExtensions = new Map([
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.png', 'image/png'],
  ['.webp', 'image/webp'],
])

function uploadError(message, statusCode = 400) {
  const error = new Error(message)
  error.statusCode = statusCode
  error.publicMessage = message
  return error
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
    fields: 0,
  },
  fileFilter(_req, file, callback) {
    const extension = path.extname(file.originalname || '').toLowerCase()
    const expectedMimeType = imageExtensions.get(extension)

    if (!expectedMimeType || file.mimetype !== expectedMimeType) {
      return callback(
        uploadError('Only JPEG, JPG, PNG, and WebP image files are allowed.'),
      )
    }

    return callback(null, true)
  },
})

export function validateImageBuffer(file) {
  if (!file?.buffer || !Buffer.isBuffer(file.buffer)) {
    return false
  }

  const extension = path.extname(file.originalname || '').toLowerCase()
  const expectedMimeType = imageExtensions.get(extension)
  if (!expectedMimeType || file.mimetype !== expectedMimeType) {
    return false
  }

  const buffer = file.buffer
  if (expectedMimeType === 'image/jpeg') {
    return buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff
  }

  if (expectedMimeType === 'image/png') {
    return (
      buffer.length >= 8 &&
      buffer.subarray(0, 8).equals(
        Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
      )
    )
  }

  return (
    buffer.length >= 12 &&
    buffer.toString('ascii', 0, 4) === 'RIFF' &&
    buffer.toString('ascii', 8, 12) === 'WEBP'
  )
}

export function parseImageUpload(req, res, next) {
  upload.single('image')(req, res, (error) => {
    if (!error) {
      if (Object.keys(req.body || {}).length > 0) {
        return res.status(400).json({
          success: false,
          message: 'Only the image file field is accepted.',
        })
      }
      return next()
    }

    if (error instanceof multer.MulterError) {
      const isTooLarge = error.code === 'LIMIT_FILE_SIZE'
      const message = isTooLarge
        ? 'Image must be 5 MB or smaller.'
        : error.code === 'LIMIT_UNEXPECTED_FILE'
          ? 'Upload exactly one file using the field name "image".'
          : 'Invalid image upload.'

      return res.status(isTooLarge ? 413 : 400).json({
        success: false,
        message,
      })
    }

    if (Number.isInteger(error.statusCode)) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.publicMessage || error.message,
      })
    }

    return next(error)
  })
}
