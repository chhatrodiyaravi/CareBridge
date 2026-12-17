import { apiRequest, queryString } from './api.js'

export async function listMyRequests(filters = {}) {
  const result = await apiRequest(`/requests/my${queryString(filters)}`)
  return result.data
}

export async function listAvailableRequests(filters = {}) {
  const result = await apiRequest(`/requests/available${queryString(filters)}`)
  return result.data
}

export async function listAssignedRequests(filters = {}) {
  const result = await apiRequest(`/requests/assigned${queryString(filters)}`)
  return result.data
}

export async function createRequest(request) {
  const result = await apiRequest('/requests', {
    method: 'POST',
    body: request,
  })
  return result.data.request
}

export async function getRequest(id) {
  const result = await apiRequest(`/requests/${encodeURIComponent(id)}`)
  return result.data.request
}

export async function cancelRequest(id, cancellationReason) {
  const result = await apiRequest(
    `/requests/${encodeURIComponent(id)}/cancel`,
    { method: 'PATCH', body: { cancellationReason } },
  )
  return result.data.request
}

export async function acceptRequest(id) {
  const result = await apiRequest(
    `/requests/${encodeURIComponent(id)}/accept`,
    { method: 'PATCH' },
  )
  return result.data.request
}

export async function startRequest(id) {
  const result = await apiRequest(
    `/requests/${encodeURIComponent(id)}/start`,
    { method: 'PATCH' },
  )
  return result.data.request
}

export async function completeRequest(id) {
  const result = await apiRequest(
    `/requests/${encodeURIComponent(id)}/complete`,
    { method: 'PATCH' },
  )
  return result.data.request
}

export async function releaseRequest(id, releaseReason) {
  const result = await apiRequest(
    `/requests/${encodeURIComponent(id)}/release`,
    { method: 'PATCH', body: { releaseReason } },
  )
  return result.data.request
}

export async function listAdminRequests(filters = {}) {
  const result = await apiRequest(`/admin/requests${queryString(filters)}`)
  return result.data
}

export async function getAdminRequest(id) {
  const result = await apiRequest(`/admin/requests/${encodeURIComponent(id)}`)
  return result.data.request
}

export async function cancelAdminRequest(id, cancellationReason) {
  const result = await apiRequest(
    `/admin/requests/${encodeURIComponent(id)}/cancel`,
    { method: 'PATCH', body: { cancellationReason } },
  )
  return result.data.request
}

export async function rejectAdminRequest(id, rejectionReason) {
  const result = await apiRequest(
    `/admin/requests/${encodeURIComponent(id)}/reject`,
    { method: 'PATCH', body: { rejectionReason } },
  )
  return result.data.request
}
