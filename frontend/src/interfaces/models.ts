export type UserRole = 'admin' | 'invitado'

export interface User {
  id: number
  nombre: string
  email: string
  rol: UserRole
}

export interface Brand {
  id: number
  nombre: string
  descripcion: string | null
  logo_url: string | null
}

export interface Equipment {
  id: number
  marca_id: number
  marca: string
  nombre: string
  modelo: string
  categoria: string
  procesador: string | null
  ram: string | null
  almacenamiento: string | null
  pantalla: string | null
  descripcion: string | null
  precio: number | null
  imagen_url: string | null
  estado: 'activo' | 'inactivo'
  creado_en?: string
  actualizado_en?: string
}

export type EquipmentInput = Omit<Equipment, 'id' | 'marca' | 'creado_en' | 'actualizado_en'>

export interface ApiResponse<T> {
  success: boolean
  message: string
  data?: T
  errors?: Record<string, string>
}

export interface LoginResponse {
  token: string
  user: User
}
