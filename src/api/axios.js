import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080/api"
})

// Endpoints that are expected to answer 401 as part of a normal flow (a wrong password,
// an expired stored session). Redirecting from these would hide the error from the form.
const AUTH_ENDPOINTS = ['/auth/login', '/auth/register', '/auth/forgot-password', '/auth/reset-password', '/auth/me']

export const getErrorMessage = (error, fallback) => {
  if (error.response?.data?.validationErrors) {
    const firstFieldError = Object.values(error.response.data.validationErrors)[0]
    if (firstFieldError) return firstFieldError
  }
  if (error.response?.data?.message) return error.response.data.message
  if (error.code === 'ERR_NETWORK') {
    return 'Cannot reach the server. Make sure the backend is running and VITE_API_URL is correct.'
  }
  return fallback
}

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (import.meta.env.DEV) {
      console.error(
        `[api] ${error.config?.method?.toUpperCase()} ${error.config?.url} failed:`,
        error.response?.status,
        error.response?.data ?? error.message
      )
    }

    const url = error.config?.url || ''
    const isAuthEndpoint = AUTH_ENDPOINTS.some((endpoint) => url.startsWith(endpoint))

    if (error.response?.status === 401 && !isAuthEndpoint) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api
