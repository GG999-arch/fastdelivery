import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

// Attach JWT token if present
api.interceptors.request.use(config => {
  const token = localStorage.getItem('fd_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const getProducts = (category) =>
  api.get('/products', { params: category ? { category } : {} })

export const createOrder = (orderData) => api.post('/orders', orderData)

export const registerUser = (data) => api.post('/auth/register', data)

export const loginUser = (data) => api.post('/auth/login', data)

export default api
