import cloudinary, { configureCloudinary } from '../config/cloudinary.js'

export const cloudinaryFolders = Object.freeze({
  user: 'carebridge/users',
  volunteer: 'carebridge/volunteers',
  service: 'carebridge/services',
})

function createCloudinaryError(message) {
  const error = new Error(message)
  error.statusCode = 502
  error.publicMessage = message
  return error
}

function assertConfigured() {
  const requiredValues = [
    process.env.CLOUDINARY_CLOUD_NAME,
    process.env.CLOUDINARY_API_KEY,
    process.env.CLOUDINARY_API_SECRET,
  ]

  if (requiredValues.some((value) => !value)) {
    const error = new Error('Cloudinary image storage is not configured.')
    error.statusCode = 503
    error.publicMessage = error.message
    throw error
  }

  configureCloudinary()
}

function validateFolder(folder) {
  if (!Object.values(cloudinaryFolders).includes(folder)) {
    const error = new Error('Invalid Cloudinary folder.')
    error.statusCode = 400
    error.publicMessage = error.message
    throw error
  }
}

function validatePublicId(publicId, folder) {
  validateFolder(folder)
  if (
    typeof publicId !== 'string' ||
    publicId.length === 0 ||
    publicId.length > 512 ||
    publicId.includes('\0')
  ) {
    const error = new Error('A valid image public ID is required.')
    error.statusCode = 400
    error.publicMessage = error.message
    throw error
  }
}

export async function uploadImage(buffer, folder) {
  validateFolder(folder)
  if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
    const error = new Error('A valid image file is required.')
    error.statusCode = 400
    error.publicMessage = error.message
    throw error
  }

  assertConfigured()

  try {
    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: 'image',
          allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
        },
        (error, uploaded) => {
          if (error) {
            reject(error)
          } else {
            resolve(uploaded)
          }
        },
      )

      uploadStream.end(buffer)
    })

    if (!result?.secure_url || !result?.public_id) {
      throw new Error('Cloudinary returned incomplete image details.')
    }

    return {
      secure_url: result.secure_url,
      public_id: result.public_id,
    }
  } catch (error) {
    console.error('Cloudinary image upload failed.')
    throw createCloudinaryError('Image upload failed. Please try again.')
  }
}

export async function deleteImage(publicId, folder) {
  validatePublicId(publicId, folder)
  assertConfigured()

  try {
    const result = await cloudinary.uploader.destroy(publicId, {
      invalidate: true,
      resource_type: 'image',
    })

    if (!['ok', 'not found'].includes(result?.result)) {
      throw new Error('Cloudinary did not confirm image deletion.')
    }

    return { deleted: result.result === 'ok' }
  } catch (error) {
    console.error('Cloudinary image deletion failed.')
    throw createCloudinaryError('Image deletion failed. Please try again.')
  }
}

export async function replaceImage(oldPublicId, buffer, folder, persistNewImage) {
  if (typeof persistNewImage !== 'function') {
    throw new TypeError('A persistence callback is required to replace an image.')
  }

  const newImage = await uploadImage(buffer, folder)

  try {
    await persistNewImage(newImage)
  } catch (error) {
    try {
      await deleteImage(newImage.public_id, folder)
    } catch {
      console.error(
        'Could not clean up the new Cloudinary image after a database error. Public ID:',
        newImage.public_id,
      )
    }
    throw error
  }

  let previousImageDeleted = true
  if (oldPublicId && oldPublicId !== newImage.public_id) {
    try {
      await deleteImage(oldPublicId, folder)
    } catch {
      previousImageDeleted = false
      console.error(
        'The new profile image was saved, but the previous image could not be removed. Public ID:',
        oldPublicId,
      )
    }
  }

  return { ...newImage, previousImageDeleted }
}
