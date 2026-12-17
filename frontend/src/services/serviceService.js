import { apiRequest, queryString } from './api.js'

export async function listServices(filters = {}) {
  const result = await apiRequest(`/services${queryString(filters)}`)
  return result.data
}

export async function getServiceById(id) {
  const result = await apiRequest(`/services/${encodeURIComponent(id)}`)
  return result.data.service
}

export async function getServiceBySlug(slug) {
  const result = await apiRequest(
    `/services/slug/${encodeURIComponent(slug)}`,
  )
  return result.data.service
}

export async function listAdminServices(filters = {}) {
  const result = await apiRequest(`/admin/services${queryString(filters)}`)
  return result.data
}

export async function createService(service) {
  const result = await apiRequest('/services', {
    method: 'POST',
    body: service,
  })
  return result.data.service
}

export async function updateService(id, service) {
  const result = await apiRequest(`/services/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: service,
  })
  return result.data.service
}

export async function updateServiceStatus(id, status) {
  const result = await apiRequest(
    `/services/${encodeURIComponent(id)}/status`,
    { method: 'PATCH', body: { status } },
  )
  return result.data.service
}

export async function deleteService(id) {
  return apiRequest(`/services/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
}
