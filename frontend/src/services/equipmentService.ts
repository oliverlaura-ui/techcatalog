import api from './api'
import type { Brand, Equipment, EquipmentInput } from '../interfaces/models'

interface EquipmentListResponse {
  equipment: Equipment[]
}

interface EquipmentResponse {
  equipment: Equipment
}

interface BrandsResponse {
  brands: Brand[]
}

export async function getBrands(): Promise<Brand[]> {
  const response = await api.get<BrandsResponse>('/marcas')
  return response.data.brands
}

export async function getEquipment(): Promise<Equipment[]> {
  const response = await api.get<EquipmentListResponse>('/equipos')
  return response.data.equipment
}

export async function getEquipmentById(id: number): Promise<Equipment> {
  const response = await api.get<EquipmentResponse>(`/equipos/${id}`)
  return response.data.equipment
}

export async function createEquipment(payload: EquipmentInput): Promise<Equipment> {
  const response = await api.post<EquipmentResponse>('/equipos', payload)
  return response.data.equipment
}

export async function updateEquipment(id: number, payload: EquipmentInput): Promise<Equipment> {
  const response = await api.put<EquipmentResponse>(`/equipos/${id}`, payload)
  return response.data.equipment
}

export async function deleteEquipment(id: number): Promise<void> {
  await api.delete(`/equipos/${id}`)
}
