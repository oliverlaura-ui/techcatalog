import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { LoadingState } from '../components/LoadingState'
import type { Equipment } from '../interfaces/models'
import { getApiError } from '../services/api'
import { getEquipmentById } from '../services/equipmentService'

export function EquipmentDetailPage() {
  const { id } = useParams()
  const numericId = Number(id)
  const invalidId = !Number.isInteger(numericId) || numericId <= 0
  const [equipment, setEquipment] = useState<Equipment | null>(null)
  const [loading, setLoading] = useState(!invalidId)
  const [error, setError] = useState(invalidId ? 'El identificador del equipo no es válido.' : '')

  useEffect(() => {
    if (invalidId) return
    getEquipmentById(numericId)
      .then(setEquipment)
      .catch((requestError) => setError(getApiError(requestError)))
      .finally(() => setLoading(false))
  }, [invalidId, numericId])

  if (loading) return <div className="page"><div className="container"><LoadingState /></div></div>
  if (error || !equipment) return <div className="page"><div className="container"><div className="error-state">{error || 'Equipo no encontrado.'}</div></div></div>

  const specs = [
    ['Marca', equipment.marca],
    ['Modelo', equipment.modelo],
    ['Categoría', equipment.categoria],
    ['Procesador', equipment.procesador || 'No especificado'],
    ['Memoria RAM', equipment.ram || 'No especificada'],
    ['Almacenamiento', equipment.almacenamiento || 'No especificado'],
    ['Pantalla', equipment.pantalla || 'No especificada'],
    ['Estado', equipment.estado],
  ]

  return (
    <div className="page">
      <div className="container detail-layout">
        <div className="detail-image">
          <span aria-hidden="true">▣</span>
          {equipment.imagen_url && (
            <img src={equipment.imagen_url} alt={`${equipment.marca} ${equipment.nombre}`} onError={(event) => { event.currentTarget.style.display = 'none' }} />
          )}
        </div>
        <article className="detail-content">
          <span className="equipment-brand">{equipment.marca}</span>
          <h1>{equipment.nombre}</h1>
          <span className={`status-badge ${equipment.estado}`} style={{ position: 'static', display: 'inline-block' }}>{equipment.estado}</span>
          <span className="price">{equipment.precio === null ? 'Consultar precio' : `Bs ${Number(equipment.precio).toLocaleString('es-BO', { minimumFractionDigits: 2 })}`}</span>
          <p className="detail-description">{equipment.descripcion || 'Sin descripción disponible.'}</p>
          <div className="spec-list">
            {specs.map(([label, value]) => (
              <div className="spec-item" key={label}><span>{label}</span><strong>{value}</strong></div>
            ))}
          </div>
          <Link className="btn btn-secondary" to="/catalogo">Volver al catálogo</Link>
        </article>
      </div>
    </div>
  )
}
