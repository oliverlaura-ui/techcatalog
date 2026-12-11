import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { EquipmentForm } from '../components/EquipmentForm'
import { LoadingState } from '../components/LoadingState'
import type { EquipmentInput } from '../interfaces/models'
import { getApiError } from '../services/api'
import { createEquipment, getEquipmentById, updateEquipment } from '../services/equipmentService'

export function EquipmentFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const editing = Boolean(id)
  const [initialValue, setInitialValue] = useState<EquipmentInput>()
  const [loading, setLoading] = useState(editing)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!id) return
    const numericId = Number(id)
    getEquipmentById(numericId)
      .then((equipment) => setInitialValue({
        marca_id: equipment.marca_id,
        nombre: equipment.nombre,
        modelo: equipment.modelo,
        categoria: equipment.categoria,
        procesador: equipment.procesador,
        ram: equipment.ram,
        almacenamiento: equipment.almacenamiento,
        pantalla: equipment.pantalla,
        descripcion: equipment.descripcion,
        precio: equipment.precio,
        imagen_url: equipment.imagen_url,
        estado: equipment.estado,
      }))
      .catch((requestError) => setError(getApiError(requestError)))
      .finally(() => setLoading(false))
  }, [id])

  const submit = async (values: EquipmentInput) => {
    setSubmitting(true)
    setError('')
    try {
      if (id) await updateEquipment(Number(id), values)
      else await createEquipment(values)
      navigate('/admin', { state: { message: editing ? 'Equipo actualizado.' : 'Equipo creado.' } })
    } catch (requestError) {
      setError(getApiError(requestError))
    } finally {
      setSubmitting(false)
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
            <h1>{editing ? 'Editar equipo' : 'Registrar equipo'}</h1>
            <p>Completa la información técnica y comercial del equipo.</p>
          </div>
          <Link className="btn btn-secondary" to="/admin">Cancelar</Link>
        </div>
        {error && <div className="alert alert-error">{error}</div>}
        {loading ? <LoadingState label="Cargando equipo..." /> : <EquipmentForm initialValue={initialValue} submitting={submitting} onSubmit={submit} />}
      </section>
    </div>
  )
}
