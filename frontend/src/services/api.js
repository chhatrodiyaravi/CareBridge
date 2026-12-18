const configuredApiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim()

const apiBaseUrl = configuredApiBaseUrl
  ? configuredApiBaseUrl.replace(/\/+$/, '')
  : import.meta.env.DEV
    ? 'http://localhost:5000/api'
    : (() => {
        throw new Error('VITE_API_BASE_URL must be configured for production.')
      })()

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

function notifySessionExpired(path, status) {
  if (
    status === 401 &&
    path !== '/auth/me' &&
    path !== '/auth/login' &&
    path !== '/auth/register'
  ) {
    window.dispatchEvent(new Event('carebridge:session-expired'))
  }
}

export async function apiRequest(path, { method = 'GET', body, signal } = {}) {
  const headers = { Accept: 'application/json' }
  const isFormData =
    typeof FormData !== 'undefined' && body instanceof FormData
  if (body !== undefined && !isFormData) {
    headers['Content-Type'] = 'application/json'
  }

  let response
  try {
    response = await fetch(`${apiBaseUrl}${path}`, {
      method,
      credentials: 'include',
      headers,
      ...(body !== undefined
        ? { body: isFormData ? body : JSON.stringify(body) }
        : {}),
      ...(signal ? { signal } : {}),
    })
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error
    }
    throw new ApiError(
      'Unable to reach CareBridge. Check that the backend is running and the API URL is correct.',
    )
  }

  let payload = null
  if (response.status !== 204) {
    try {
      payload = await response.json()
    } catch {
      payload = null
    }
  }

  if (!response.ok) {
    notifySessionExpired(path, response.status)
    throw new ApiError(
      payload?.message || 'The request could not be completed.',
      response.status,
    )
  }

  return payload
}

export function queryString(values = {}) {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(values)) {
    if (value !== undefined && value !== null && value !== '') {
      params.set(key, String(value))
    }
  }
  const query = params.toString()
  return query ? `?${query}` : ''
}
