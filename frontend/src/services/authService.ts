import api from './api'
import type { LoginResponse, User } from '../interfaces/models'

interface LoginApiResponse {
  success: boolean
  message: string
  token: string
  user: User
}

interface MeApiResponse {
  success: boolean
  message: string
  user: User
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  const response = await api.post<LoginApiResponse>('/auth/login', { email, password })
  return { token: response.data.token, user: response.data.user }
}

export async function getCurrentUser(): Promise<User> {
  const response = await api.get<MeApiResponse>('/auth/me')
  return response.data.user
}
