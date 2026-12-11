import { useState } from 'react'
import { EquipmentCard } from '../components/EquipmentCard'
import { LoadingState } from '../components/LoadingState'
import { useEquipmentList } from '../hooks/useEquipmentList'

export function CatalogPage() {
  const { equipment, loading, error } = useEquipmentList()
  const [search, setSearch] = useState('')
  const [brand, setBrand] = useState('')
  const [category, setCategory] = useState('')

  const brands = [...new Set(equipment.map((item) => item.marca))].sort()
  const categories = [...new Set(equipment.map((item) => item.categoria))].sort()
  const query = search.trim().toLowerCase()
  const filtered = equipment.filter((item) => (
    (!brand || item.marca === brand)
    && (!category || item.categoria === category)
    && (!query || [item.nombre, item.modelo, item.marca, item.procesador, item.categoria]
      .some((value) => value?.toLowerCase().includes(query)))
  ))

  return (
    <div className="page">
      <div className="container">
        <div className="page-heading">
          <div>
            <span className="eyebrow">Explora</span>
            <h1>Catálogo de equipos</h1>
            <p>Busca, filtra y consulta las especificaciones técnicas disponibles.</p>
          </div>
        </div>
        <div className="toolbar">
          <div className="field">
            <label htmlFor="search">Buscar</label>
            <input id="search" className="input" placeholder="Nombre, modelo o procesador..." value={search} onChange={(event) => setSearch(event.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="brand">Marca</label>
            <select id="brand" className="select" value={brand} onChange={(event) => setBrand(event.target.value)}>
              <option value="">Todas las marcas</option>
              {brands.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="category">Categoría</label>
            <select id="category" className="select" value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="">Todas las categorías</option>
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </div>
        </div>
        {loading && <LoadingState label="Cargando equipos..." />}
        {!loading && error && <div className="error-state">{error}</div>}
        {!loading && !error && filtered.length === 0 && (
          <div className="empty-state">
            <h2>No hay equipos disponibles</h2>
            <p>Prueba con otros filtros o limpia la búsqueda.</p>
          </div>
        )}
        {!loading && !error && filtered.length > 0 && (
          <div className="equipment-grid">
            {filtered.map((item) => <EquipmentCard key={item.id} equipment={item} />)}
          </div>
        )}
      </div>
    </div>
  )
}
