import { useEffect, useState, type FormEvent } from 'react'
import type { Brand, EquipmentInput } from '../interfaces/models'
import { getApiError } from '../services/api'
import { getBrands } from '../services/equipmentService'

const emptyEquipment: EquipmentInput = {
  marca_id: 0,
  nombre: '',
  modelo: '',
  categoria: '',
  procesador: '',
  ram: '',
  almacenamiento: '',
  pantalla: '',
  descripcion: '',
  precio: null,
  imagen_url: '',
  estado: 'activo',
}

export function EquipmentForm({
  initialValue,
  submitting,
  onSubmit,
}: {
  initialValue?: EquipmentInput
  submitting: boolean
  onSubmit: (value: EquipmentInput) => Promise<void>
}) {
  const [brands, setBrands] = useState<Brand[]>([])
  const [values, setValues] = useState<EquipmentInput>(initialValue ?? emptyEquipment)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    getBrands().then(setBrands).catch((error) => setLoadError(getApiError(error)))
  }, [])

  const update = (field: keyof EquipmentInput, value: string | number | null) => {
    setValues((current) => ({ ...current, [field]: value }))
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (!values.marca_id) nextErrors.marca_id = 'Selecciona una marca.'
    if (!values.nombre.trim()) nextErrors.nombre = 'El nombre es obligatorio.'
    if (!values.modelo.trim()) nextErrors.modelo = 'El modelo es obligatorio.'
    if (!values.categoria.trim()) nextErrors.categoria = 'La categoría es obligatoria.'
    if (values.precio !== null && values.precio < 0) nextErrors.precio = 'El precio no puede ser negativo.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    await onSubmit(values)
  }

  const fieldError = (field: string) => errors[field] ? <span className="field-error">{errors[field]}</span> : null

  return (
    <form className="form-card" onSubmit={submit}>
      {loadError && <div className="alert alert-error">{loadError}</div>}
      <div className="form-grid">
        <div className="field">
          <label htmlFor="marca_id">Marca *</label>
          <select id="marca_id" className={`select ${errors.marca_id ? 'input-error' : ''}`} value={values.marca_id} onChange={(event) => update('marca_id', Number(event.target.value))}>
            <option value={0}>Selecciona una marca</option>
            {brands.map((brand) => <option key={brand.id} value={brand.id}>{brand.nombre}</option>)}
          </select>
          {fieldError('marca_id')}
        </div>
        <div className="field">
          <label htmlFor="nombre">Nombre *</label>
          <input id="nombre" className={`input ${errors.nombre ? 'input-error' : ''}`} value={values.nombre} onChange={(event) => update('nombre', event.target.value)} />
          {fieldError('nombre')}
        </div>
        <div className="field">
          <label htmlFor="modelo">Modelo *</label>
          <input id="modelo" className={`input ${errors.modelo ? 'input-error' : ''}`} value={values.modelo} onChange={(event) => update('modelo', event.target.value)} />
          {fieldError('modelo')}
        </div>
        <div className="field">
          <label htmlFor="categoria">Categoría *</label>
          <input id="categoria" className={`input ${errors.categoria ? 'input-error' : ''}`} value={values.categoria} onChange={(event) => update('categoria', event.target.value)} />
          {fieldError('categoria')}
        </div>
        <div className="field">
          <label htmlFor="procesador">Procesador</label>
          <input id="procesador" className="input" value={values.procesador ?? ''} onChange={(event) => update('procesador', event.target.value || null)} />
        </div>
        <div className="field">
          <label htmlFor="ram">RAM</label>
          <input id="ram" className="input" value={values.ram ?? ''} onChange={(event) => update('ram', event.target.value || null)} />
        </div>
        <div className="field">
          <label htmlFor="almacenamiento">Almacenamiento</label>
          <input id="almacenamiento" className="input" value={values.almacenamiento ?? ''} onChange={(event) => update('almacenamiento', event.target.value || null)} />
        </div>
        <div className="field">
          <label htmlFor="pantalla">Pantalla</label>
          <input id="pantalla" className="input" value={values.pantalla ?? ''} onChange={(event) => update('pantalla', event.target.value || null)} />
        </div>
        <div className="field">
          <label htmlFor="precio">Precio (Bs)</label>
          <input id="precio" type="number" min="0" step="0.01" className={`input ${errors.precio ? 'input-error' : ''}`} value={values.precio ?? ''} onChange={(event) => update('precio', event.target.value === '' ? null : Number(event.target.value))} />
          {fieldError('precio')}
        </div>
        <div className="field">
          <label htmlFor="estado">Estado</label>
          <select id="estado" className="select" value={values.estado} onChange={(event) => update('estado', event.target.value as EquipmentInput['estado'])}>
            <option value="activo">Activo</option>
            <option value="inactivo">Inactivo</option>
          </select>
        </div>
        <div className="field field-full">
          <label htmlFor="imagen_url">URL de imagen</label>
          <input id="imagen_url" type="url" className="input" value={values.imagen_url ?? ''} onChange={(event) => update('imagen_url', event.target.value || null)} />
        </div>
        <div className="field field-full">
          <label htmlFor="descripcion">Descripción</label>
          <textarea id="descripcion" className="textarea" value={values.descripcion ?? ''} onChange={(event) => update('descripcion', event.target.value || null)} />
        </div>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn" disabled={submitting || !brands.length}>
          {submitting ? 'Guardando...' : 'Guardar equipo'}
        </button>
      </div>
    </form>
  )
}
