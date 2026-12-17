import { apiRequest, queryString } from './api.js'

export async function createReview(review) {
  const result = await apiRequest('/reviews', {
    method: 'POST',
    body: review,
  })
  return result.data.review
}

export async function listVolunteerReviews(volunteerId, filters = {}) {
  const result = await apiRequest(
    `/reviews/volunteer/${encodeURIComponent(volunteerId)}${queryString(filters)}`,
  )
  return result.data
}

export async function listMyReviews(filters = {}) {
  const result = await apiRequest(`/reviews/my${queryString(filters)}`)
  return result.data
}

export async function updateReview(id, review) {
  const result = await apiRequest(`/reviews/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: review,
  })
  return result.data.review
}

export async function listAdminReviews(filters = {}) {
  const result = await apiRequest(`/admin/reviews${queryString(filters)}`)
  return result.data
}

export async function moderateReview(id, changes) {
  const result = await apiRequest(
    `/admin/reviews/${encodeURIComponent(id)}/moderation`,
    { method: 'PATCH', body: changes },
  )
  return result.data.review
}
