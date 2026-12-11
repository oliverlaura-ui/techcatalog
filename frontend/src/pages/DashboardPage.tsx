import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { LoadingState } from '../components/LoadingState'
import { useEquipmentList } from '../hooks/useEquipmentList'
import { getApiError } from '../services/api'
import { deleteEquipment } from '../services/equipmentService'

export function DashboardPage() {
  const { equipment, loading, error, reload } = useEquipmentList()
  const [selected, setSelected] = useState<number | null>(null)
  const [confirming, setConfirming] = useState(false)
  const [message, setMessage] = useState('')
  const [actionError, setActionError] = useState('')

  const remove = async () => {
    if (selected === null) return
    setConfirming(true)
    setActionError('')
    try {
      await deleteEquipment(selected)
      setMessage('Equipo eliminado correctamente.')
      setSelected(null)
      await reload()
    } catch (requestError) {
      setActionError(getApiError(requestError))
    } finally {
      setConfirming(false)
    }
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h2>Panel administrador</h2>
        <Link to="/admin" className="active">Equipos</Link>
        <Link to="/catalogo">Ver catálogo</Link>
      </aside>
      <section className="admin-main">
        <div className="page-heading">
          <div>
            <span className="eyebrow">Administración</span>
            <h1>Gestión de equipos</h1>
            <p>Crea, modifica y elimina registros del catálogo.</p>
          </div>
          <Link className="btn" to="/admin/equipos/nuevo">Nuevo equipo</Link>
        </div>
        {message && <div className="alert alert-success">{message}</div>}
        {actionError && <div className="alert alert-error">{actionError}</div>}
        {loading && <LoadingState label="Cargando inventario..." />}
        {!loading && error && <div className="error-state">{error}</div>}
        {!loading && !error && equipment.length === 0 && <div className="empty-state">No hay equipos registrados.</div>}
        {!loading && !error && equipment.length > 0 && (
          <div className="table-card">
            <table className="table">
              <thead><tr><th>Equipo</th><th>Marca</th><th>Categoría</th><th>Precio</th><th>Estado</th><th>Acciones</th></tr></thead>
              <tbody>
                {equipment.map((item) => (
                  <tr key={item.id}>
                    <td><strong>{item.nombre}</strong><br />{item.modelo}</td>
                    <td>{item.marca}</td>
                    <td>{item.categoria}</td>
                    <td>{item.precio === null ? 'N/D' : `Bs ${Number(item.precio).toLocaleString('es-BO')}`}</td>
                    <td><span className={`status-badge ${item.estado}`}>{item.estado}</span></td>
                    <td>
                      <div className="table-actions">
                        <Link className="btn btn-secondary btn-small" to={`/admin/equipos/${item.id}/editar`}>Editar</Link>
                        <button className="btn btn-danger btn-small" type="button" onClick={() => setSelected(item.id)}>Eliminar</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <ConfirmDialog open={selected !== null} title="Eliminar equipo" message="Esta acción eliminará el registro de forma permanente." confirming={confirming} onConfirm={() => void remove()} onCancel={() => setSelected(null)} />
      </section>
    </div>
  )
}
