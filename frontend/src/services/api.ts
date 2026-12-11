import axios, { AxiosError } from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost/techcatalog/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('techcatalog_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export interface ApiErrorPayload {
  message?: string
  errors?: Record<string, string>
}

export function getApiError(error: unknown): string {
  if (error instanceof AxiosError) {
    const payload = error.response?.data as ApiErrorPayload | undefined
    return payload?.message ?? 'No fue posible completar la solicitud.'
  }
  return error instanceof Error ? error.message : 'Ocurrió un error inesperado.'
}

export default api
