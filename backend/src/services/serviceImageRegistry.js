import Service from '../models/Service.js'
import ServiceImage from '../models/ServiceImage.js'
import { cloudinaryFolders, deleteImage } from './cloudinaryService.js'

function createHttpError(statusCode, message) {
  const error = new Error(message)
  error.statusCode = statusCode
  return error
}

export async function verifyServiceImage(image, serviceId) {
  if (!image) {
    return null
  }

  const record = await ServiceImage.findOne({
    publicId: image.publicId,
    url: image.url,
    folder: cloudinaryFolders.service,
  }).lean()

  if (!record) {
    throw createHttpError(
      400,
      'Upload the service image using the admin service-image endpoint first.',
    )
  }

  const query = { 'image.publicId': image.publicId }
  if (serviceId) {
    query._id = { $ne: serviceId }
  }
  if (await Service.exists(query)) {
    throw createHttpError(
      409,
      'This service image is already attached to another service.',
    )
  }

  return { url: record.url, publicId: record.publicId }
}

export async function deleteUnattachedServiceImage(publicId) {
  const record = await ServiceImage.findOne({
    publicId,
    folder: cloudinaryFolders.service,
  })

  if (!record) {
    return { registered: false, deleted: false }
  }

  if (await Service.exists({ 'image.publicId': record.publicId })) {
    throw createHttpError(
      409,
      'This image is attached to a service. Replace or delete that service image first.',
    )
  }

  const result = await deleteImage(record.publicId, cloudinaryFolders.service)
  await ServiceImage.deleteOne({ _id: record._id })
  return { registered: true, deleted: result.deleted }
}
