import { Link } from 'react-router-dom'
import type { Equipment } from '../interfaces/models'

export function EquipmentCard({ equipment }: { equipment: Equipment }) {
  const price = equipment.precio === null
    ? 'Consultar'
    : `Bs ${Number(equipment.precio).toLocaleString('es-BO', { minimumFractionDigits: 2 })}`

  return (
    <article className="equipment-card">
      <div className="equipment-image">
        <span aria-hidden="true">▣</span>
        {equipment.imagen_url && (
          <img
            src={equipment.imagen_url}
            alt={`${equipment.marca} ${equipment.nombre}`}
            onError={(event) => { event.currentTarget.style.display = 'none' }}
          />
        )}
        <span className={`status-badge ${equipment.estado}`}>{equipment.estado}</span>
      </div>
      <div className="equipment-body">
        <span className="equipment-brand">{equipment.marca}</span>
        <h3>{equipment.nombre}</h3>
        <p className="equipment-model">{equipment.modelo} · {equipment.categoria}</p>
        <div className="equipment-specs">
          <span>{equipment.procesador || 'Procesador N/D'}</span>
          <span>{equipment.ram || 'RAM N/D'}</span>
          <span>{equipment.almacenamiento || 'Almacenamiento N/D'}</span>
          <span>{equipment.pantalla || 'Pantalla N/D'}</span>
        </div>
        <div className="equipment-footer">
          <span className="price">{price}</span>
          <Link className="btn btn-secondary btn-small" to={`/equipos/${equipment.id}`}>Ver detalle</Link>
        </div>
      </div>
    </article>
  )
}
