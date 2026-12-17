import ServiceImage from '../models/ServiceImage.js'
import {
  cloudinaryFolders,
  deleteImage,
  replaceImage,
  uploadImage,
} from '../services/cloudinaryService.js'
import { validateImageBuffer } from '../middleware/uploadMiddleware.js'
import { toSafeUser } from '../utils/safeUser.js'
import { deleteUnattachedServiceImage } from '../services/serviceImageRegistry.js'

function getProfileImage(user) {
  if (typeof user.profileImage === 'string') {
    return { url: user.profileImage, publicId: '' }
  }

  return user.profileImage || { url: '', publicId: '' }
}

function invalidImageResponse(res) {
  return res.status(400).json({
    success: false,
    message: 'A valid JPEG, PNG, or WebP image is required in the "image" field.',
  })
}

export async function uploadProfileImage(req, res, next) {
  if (!validateImageBuffer(req.file)) {
    return invalidImageResponse(res)
  }

  const folder = cloudinaryFolders[req.user.role]
  const previousImage = getProfileImage(req.user)
  const legacyImageNeedsCleanup = Boolean(
    previousImage.url && !previousImage.publicId,
  )

  try {
    const uploaded = await replaceImage(
      previousImage.publicId,
      req.file.buffer,
      folder,
      async (image) => {
        req.user.profileImage = {
          url: image.secure_url,
          publicId: image.public_id,
        }
        req.user.markModified('profileImage')
        await req.user.save()
      },
    )
    const previousImageDeleted =
      uploaded.previousImageDeleted && !legacyImageNeedsCleanup

    return res.status(200).json({
      success: true,
      message: previousImageDeleted
        ? 'Profile image updated.'
        : 'Profile image updated; previous image cleanup is pending.',
      data: {
        user: toSafeUser(req.user),
        image: {
          url: uploaded.secure_url,
          publicId: uploaded.public_id,
        },
      },
    })
  } catch (error) {
    return next(error)
  }
}

export async function deleteProfileImage(req, res, next) {
  const currentImage = getProfileImage(req.user)
  if (!currentImage.url && !currentImage.publicId) {
    return res.status(200).json({
      success: true,
      message: 'No profile image is set.',
      data: { user: toSafeUser(req.user) },
    })
  }

  req.user.profileImage = { url: '', publicId: '' }
  req.user.markModified('profileImage')

  try {
    await req.user.save()
  } catch (error) {
    return next(error)
  }

  if (!currentImage.publicId) {
    return res.status(200).json({
      success: true,
      message:
        'Profile image removed. The previous image had no Cloudinary public ID and may need manual cleanup.',
      data: { user: toSafeUser(req.user) },
    })
  }

  try {
    const folder = cloudinaryFolders[req.user.role]
    await deleteImage(currentImage.publicId, folder)
    return res.status(200).json({
      success: true,
      message: 'Profile image deleted.',
      data: { user: toSafeUser(req.user) },
    })
  } catch (error) {
    console.error(
      'Profile image was cleared from the account, but Cloudinary cleanup failed.',
      error,
    )
    return res.status(error.statusCode || 502).json({
      success: false,
      message:
        'Profile image was cleared from the account, but Cloudinary deletion failed.',
      data: { user: toSafeUser(req.user) },
    })
  }
}

export async function uploadServiceImage(req, res, next) {
  if (!validateImageBuffer(req.file)) {
    return invalidImageResponse(res)
  }

  let image
  try {
    image = await uploadImage(req.file.buffer, cloudinaryFolders.service)
    await ServiceImage.create({
      url: image.secure_url,
      publicId: image.public_id,
      folder: cloudinaryFolders.service,
      uploadedBy: req.user._id,
    })
  } catch (error) {
    if (image?.public_id) {
      try {
        await deleteImage(image.public_id, cloudinaryFolders.service)
      } catch {
        console.error(
          'Could not clean up the service image after a database error. Public ID:',
          image.public_id,
        )
      }
    }
    return next(error)
  }

  return res.status(201).json({
    success: true,
    message: 'Service image uploaded.',
    data: {
      image: { url: image.secure_url, publicId: image.public_id },
    },
  })
}

export async function deleteServiceImage(req, res, next) {
  const { publicId } = req.params

  try {
    const result = await deleteUnattachedServiceImage(publicId)
    if (!result.registered) {
      return res.status(404).json({
        success: false,
        message: 'Service image was not found.',
      })
    }

    if (!result.deleted) {
      return res.status(404).json({
        success: false,
        message: 'Service image was not found in Cloudinary.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Service image deleted.',
      data: { publicId },
    })
  } catch (error) {
    return next(error)
  }
}
