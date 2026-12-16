import mongoose from 'mongoose'
import { matchedData } from 'express-validator'
import Service from '../models/Service.js'
import {
  deleteUnattachedServiceImage,
  verifyServiceImage,
} from '../services/serviceImageRegistry.js'

const publicServiceFields =
  '_id title slug category shortDescription description image requirements createdAt updatedAt'
const adminServiceFields = `${publicServiceFields} status createdBy`

function createHttpError(statusCode, message) {
  const error = new Error(message)
  error.statusCode = statusCode
  return error
}

function isDuplicateSlugError(error) {
  return (
    error?.code === 11000 &&
    (error.keyPattern?.slug || error.keyValue?.slug)
  )
}

function normalizeSlug(title) {
  const slug = title
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

  return slug || 'service'
}

async function createUniqueSlug(title, serviceId) {
  const baseSlug = normalizeSlug(title)

  for (let suffix = 1; suffix <= 1000; suffix += 1) {
    const slug = suffix === 1 ? baseSlug : `${baseSlug}-${suffix}`
    const query = { slug }
    if (serviceId) {
      query._id = { $ne: serviceId }
    }

    if (!(await Service.exists(query))) {
      return slug
    }
  }

  throw createHttpError(
    409,
    'A unique service slug could not be generated. Try a different title.',
  )
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function getPagination(req) {
  const { page = 1, limit = 20 } = matchedData(req, {
    locations: ['query'],
  })

  return { page, limit, skip: (page - 1) * limit }
}

function createPagination(page, limit, total) {
  return { page, limit, total, totalPages: Math.ceil(total / limit) }
}

function serializeService(service, admin = false) {
  const serialized = {
    id: service._id,
    title: service.title,
    slug: service.slug,
    category: service.category,
    shortDescription: service.shortDescription,
    description: service.description,
    image: service.image || null,
    requirements: service.requirements,
    createdAt: service.createdAt,
    updatedAt: service.updatedAt,
  }

  if (admin) {
    serialized.status = service.status
    serialized.createdBy = service.createdBy
  }

  return serialized
}

async function listServices(req, res, next, admin = false) {
  const filters = matchedData(req, { locations: ['query'] })
  const { page, limit, skip } = getPagination(req)
  const query = admin ? {} : { status: 'active' }

  if (filters.category) {
    query.category = filters.category
  }
  if (admin && filters.status) {
    query.status = filters.status
  }
  if (filters.search) {
    const search = new RegExp(escapeRegex(filters.search), 'i')
    query.$or = [
      { title: search },
      { description: search },
      ...(!admin ? [{ shortDescription: search }] : []),
    ]
  }

  try {
    const [services, total] = await Promise.all([
      Service.find(query)
        .select(admin ? adminServiceFields : publicServiceFields)
        .sort({ createdAt: -1, _id: 1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Service.countDocuments(query),
    ])

    return res.status(200).json({
      success: true,
      message: admin ? 'Services retrieved.' : 'Active services retrieved.',
      data: {
        services: services.map((service) => serializeService(service, admin)),
        pagination: createPagination(page, limit, total),
      },
    })
  } catch (error) {
    return next(error)
  }
}

export function listPublicServices(req, res, next) {
  return listServices(req, res, next)
}

export function listAdminServices(req, res, next) {
  return listServices(req, res, next, true)
}

export async function getPublicServiceById(req, res, next) {
  try {
    const service = await Service.findOne({
      _id: req.params.id,
      status: 'active',
    })
      .select(publicServiceFields)
      .lean()

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service was not found.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Service retrieved.',
      data: { service: serializeService(service) },
    })
  } catch (error) {
    return next(error)
  }
}

export async function getPublicServiceBySlug(req, res, next) {
  try {
    const service = await Service.findOne({
      slug: req.params.slug,
      status: 'active',
    })
      .select(publicServiceFields)
      .lean()

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service was not found.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Service retrieved.',
      data: { service: serializeService(service) },
    })
  } catch (error) {
    return next(error)
  }
}

export async function getAdminService(req, res, next) {
  try {
    const service = await Service.findById(req.params.id)
      .select(adminServiceFields)
      .lean()

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service was not found.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Service retrieved.',
      data: { service: serializeService(service, true) },
    })
  } catch (error) {
    return next(error)
  }
}

export async function createService(req, res, next) {
  const data = matchedData(req, { locations: ['body'] })

  try {
    const image = data.image
      ? await verifyServiceImage(data.image)
      : undefined
    const slug = await createUniqueSlug(data.title)
    const service = await Service.create({
      ...data,
      ...(image ? { image } : {}),
      slug,
      createdBy: req.user._id,
    })

    return res.status(201).json({
      success: true,
      message: 'Service created successfully.',
      data: { service: serializeService(service.toObject(), true) },
    })
  } catch (error) {
    if (isDuplicateSlugError(error)) {
      return res.status(409).json({
        success: false,
        message: 'A service with this title was created concurrently. Please retry.',
      })
    }
    return next(error)
  }
}

export async function updateService(req, res, next) {
  const data = matchedData(req, { locations: ['body'] })
  if (Object.keys(data).length === 0) {
    return res.status(400).json({
      success: false,
      message: 'At least one service field must be provided.',
    })
  }

  try {
    const service = await Service.findById(req.params.id)
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service was not found.',
      })
    }

    const oldPublicId = service.image?.publicId
    const nextImage = Object.prototype.hasOwnProperty.call(data, 'image')
      ? data.image
        ? await verifyServiceImage(data.image, service._id)
        : undefined
      : service.image

    if (data.title && data.title !== service.title) {
      service.slug = await createUniqueSlug(data.title, service._id)
    }

    for (const field of [
      'title',
      'category',
      'shortDescription',
      'description',
      'requirements',
    ]) {
      if (Object.prototype.hasOwnProperty.call(data, field)) {
        service[field] = data[field]
      }
    }
    if (Object.prototype.hasOwnProperty.call(data, 'image')) {
      service.image = nextImage
    }

    await service.save()

    let message = 'Service updated successfully.'
    if (oldPublicId && oldPublicId !== service.image?.publicId) {
      try {
        const cleanup = await deleteUnattachedServiceImage(oldPublicId)
        if (!cleanup.registered) {
          message =
            'Service updated successfully; previous image cleanup is pending.'
        }
      } catch (error) {
        console.error(
          'Service was updated, but its previous image cleanup failed.',
          error,
        )
        message =
          'Service updated successfully; previous image cleanup is pending.'
      }
    }

    return res.status(200).json({
      success: true,
      message,
      data: { service: serializeService(service.toObject(), true) },
    })
  } catch (error) {
    if (isDuplicateSlugError(error)) {
      return res.status(409).json({
        success: false,
        message: 'A service with this title was updated concurrently. Please retry.',
      })
    }
    return next(error)
  }
}

export async function updateServiceStatus(req, res, next) {
  const { status } = matchedData(req, { locations: ['body'] })

  try {
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      { $set: { status } },
      { new: true, runValidators: true },
    )
      .select(adminServiceFields)
      .lean()

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service was not found.',
      })
    }

    return res.status(200).json({
      success: true,
      message: `Service ${status === 'active' ? 'activated' : 'deactivated'}.`,
      data: { service: serializeService(service, true) },
    })
  } catch (error) {
    return next(error)
  }
}

function getServiceRequestReferencePath(model) {
  for (const [pathName, schemaPath] of Object.entries(model.schema.paths)) {
    if (
      schemaPath.options?.ref === 'Service' ||
      schemaPath.caster?.options?.ref === 'Service'
    ) {
      return pathName
    }
  }
  return null
}

async function serviceHasRequests(serviceId) {
  const ServiceRequest = mongoose.models.ServiceRequest
  if (!ServiceRequest) {
    return false
  }

  const referencePath = getServiceRequestReferencePath(ServiceRequest)
  if (!referencePath) {
    throw createHttpError(
      409,
      'Service request references cannot be verified. Deactivate this service instead.',
    )
  }

  return Boolean(await ServiceRequest.exists({ [referencePath]: serviceId }))
}

export async function deleteService(req, res, next) {
  try {
    const service = await Service.findById(req.params.id)
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service was not found.',
      })
    }

    if (await serviceHasRequests(service._id)) {
      return res.status(409).json({
        success: false,
        message:
          'This service has requests and cannot be permanently deleted. Deactivate it instead.',
      })
    }

    const imageIsShared =
      service.image?.publicId &&
      (await Service.exists({
        'image.publicId': service.image.publicId,
        _id: { $ne: service._id },
      }))

    const deletion = await Service.deleteOne({ _id: service._id })
    if (deletion.deletedCount !== 1) {
      return res.status(404).json({
        success: false,
        message: 'Service was not found.',
      })
    }

    if (service.image?.publicId && !imageIsShared) {
      try {
        const cleanup = await deleteUnattachedServiceImage(
          service.image.publicId,
        )
        if (!cleanup.registered) {
          return res.status(502).json({
            success: false,
            message:
              'Service was deleted, but its image record was not available for safe cleanup.',
            data: { publicId: service.image.publicId },
          })
        }
      } catch (error) {
        console.error(
          'Service was deleted, but its Cloudinary image cleanup failed.',
          error,
        )
        return res.status(error.statusCode || 502).json({
          success: false,
          message:
            'Service was deleted, but its image could not be cleaned up. Retry image cleanup from the admin upload endpoint.',
          data: { publicId: service.image.publicId },
        })
      }
    }

    return res.status(200).json({
      success: true,
      message: imageIsShared
        ? 'Service deleted successfully. Its image was retained because another service uses it.'
        : 'Service deleted successfully.',
      data: { serviceId: service._id },
    })
  } catch (error) {
    return next(error)
  }
}
