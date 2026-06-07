import axios from 'axios'
import { API_BASE_URL } from '../constants'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
})

// Attach auth token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jobflow_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Handle global response errors (401 logout, normalized error shape)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status
    const message =
      error.response?.data?.message || error.message || 'Something went wrong. Please try again.'

    if (status === 401) {
      localStorage.removeItem('jobflow_token')
      // Let the calling thunk / component decide on redirect
    }

    return Promise.reject({ status, message, original: error })
  }
)

export default api
