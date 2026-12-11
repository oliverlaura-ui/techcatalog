import { useEffect, useMemo, useState } from 'react'
import { LoadingState } from '../components/LoadingState'
import type { Brand, Equipment } from '../interfaces/models'
import { getApiError } from '../services/api'
import { getBrands, getEquipment } from '../services/equipmentService'

interface CountItem {
  label: string
  value: number
}

function countBy(items: Equipment[], selector: (item: Equipment) => string): CountItem[] {
  const counts = new Map<string, number>()

  items.forEach((item) => {
    const label = selector(item)
    counts.set(label, (counts.get(label) ?? 0) + 1)
  })

  return [...counts.entries()]
    .map(([label, value]) => ({ label, value }))
    .sort((left, right) => right.value - left.value || left.label.localeCompare(right.label))
}

function BarChart({ items, label }: { items: CountItem[]; label: string }) {
  const maximum = Math.max(...items.map((item) => item.value), 1)

  return (
    <div className="bar-chart" role="img" aria-label={label}>
      {items.map((item) => (
        <div className="bar-row" key={item.label}>
          <span className="bar-label">{item.label}</span>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${(item.value / maximum) * 100}%` }} />
          </div>
          <strong>{item.value}</strong>
        </div>
      ))}
    </div>
  )
}

function formatPrice(value: number): string {
  return `Bs ${value.toLocaleString('es-BO', { maximumFractionDigits: 2 })}`
}

export function StatisticsPage() {
  const [equipment, setEquipment] = useState<Equipment[]>([])
  const [brands, setBrands] = useState<Brand[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    Promise.all([getEquipment(), getBrands()])
      .then(([equipmentData, brandData]) => {
        if (!active) return
        setEquipment(equipmentData)
        setBrands(brandData)
      })
      .catch((requestError) => {
        if (active) setError(getApiError(requestError))
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const statistics = useMemo(() => {
    const brandCounts = countBy(equipment, (item) => item.marca)
    const brandMap = new Map(brandCounts.map((item) => [item.label, item.value]))
    const brandDistribution = brands
      .map((brand) => ({ label: brand.nombre, value: brandMap.get(brand.nombre) ?? 0 }))
      .sort((left, right) => right.value - left.value || left.label.localeCompare(right.label))
    const categoryDistribution = countBy(equipment, (item) => item.categoria)
    const active = equipment.filter((item) => item.estado === 'activo').length
    const inactive = equipment.length - active
    const pricedEquipment = equipment
      .filter((item) => item.precio !== null)
      .sort((left, right) => Number(right.precio) - Number(left.precio))
      .slice(0, 8)

    return {
      brandDistribution,
      categoryDistribution,
      active,
      inactive,
      pricedEquipment,
    }
  }, [brands, equipment])

  const statusTotal = statistics.active + statistics.inactive
  const activePercent = statusTotal ? (statistics.active / statusTotal) * 100 : 0
  const inactivePercent = statusTotal ? 100 - activePercent : 0

  return (
    <div className="page statistics-page">
      <div className="container">
        <div className="page-heading statistics-heading">
          <div>
            <span className="eyebrow">Panel analítico</span>
            <h1>Estadísticas del catálogo</h1>
            <p>Indicadores calculados en tiempo real a partir de los datos registrados en TechCatalog.</p>
          </div>
        </div>

        {loading && <LoadingState label="Calculando estadísticas..." />}
        {!loading && error && <div className="error-state">{error}</div>}

        {!loading && !error && (
          <>
            <section className="stat-card-grid" aria-label="Indicadores generales">
              <article className="stat-card">
                <span className="stat-icon">EQ</span>
                <div><strong>{equipment.length}</strong><span>Total de equipos</span></div>
              </article>
              <article className="stat-card">
                <span className="stat-icon">M</span>
                <div><strong>{brands.length}</strong><span>Marcas disponibles</span></div>
              </article>
              <article className="stat-card stat-card-success">
                <span className="stat-icon">A</span>
                <div><strong>{statistics.active}</strong><span>Equipos activos</span></div>
              </article>
              <article className="stat-card stat-card-category">
                <span className="stat-icon">C</span>
                <div><strong>{statistics.categoryDistribution.length}</strong><span>Categorías registradas</span></div>
              </article>
            </section>

            <section className="chart-grid">
              <article className="chart-card">
                <div className="chart-heading">
                  <div><span className="eyebrow">Inventario</span><h2>Equipos por marca</h2></div>
                  <span className="chart-total">{equipment.length} registros</span>
                </div>
                {statistics.brandDistribution.length > 0
                  ? <BarChart items={statistics.brandDistribution} label="Cantidad de equipos por marca" />
                  : <p className="chart-empty">No hay marcas registradas.</p>}
              </article>

              <article className="chart-card">
                <div className="chart-heading">
                  <div><span className="eyebrow">Clasificación</span><h2>Equipos por categoría</h2></div>
                  <span className="chart-total">{statistics.categoryDistribution.length} categorías</span>
                </div>
                {statistics.categoryDistribution.length > 0
                  ? <BarChart items={statistics.categoryDistribution} label="Cantidad de equipos por categoría" />
                  : <p className="chart-empty">No hay categorías registradas.</p>}
              </article>

              <article className="chart-card status-chart-card">
                <div className="chart-heading">
                  <div><span className="eyebrow">Disponibilidad</span><h2>Estado del inventario</h2></div>
                </div>
                <div className="status-chart-content">
                  <div
                    className="status-donut"
                    role="img"
                    aria-label={`${statistics.active} equipos activos y ${statistics.inactive} inactivos`}
                    style={{ background: `conic-gradient(#087a55 0 ${activePercent}%, #d92d20 ${activePercent}% 100%)` }}
                  >
                    <div><strong>{statusTotal}</strong><span>equipos</span></div>
                  </div>
                  <div className="status-legend">
                    <div><span className="legend-dot active-dot" /><p><strong>{statistics.active}</strong>Activos</p><span>{activePercent.toFixed(1)}%</span></div>
                    <div><span className="legend-dot inactive-dot" /><p><strong>{statistics.inactive}</strong>Inactivos</p><span>{inactivePercent.toFixed(1)}%</span></div>
                  </div>
                </div>
              </article>

              <article className="chart-card">
                <div className="chart-heading">
                  <div><span className="eyebrow">Precios</span><h2>Comparación de equipos</h2></div>
                  <span className="chart-total">Mayor precio</span>
                </div>
                {statistics.pricedEquipment.length > 0 ? (
                  <div className="price-list">
                    {statistics.pricedEquipment.map((item) => (
                      <div className="price-row" key={item.id}>
                        <div><strong>{item.nombre}</strong><span>{item.marca} · {item.modelo}</span></div>
                        <b>{formatPrice(Number(item.precio))}</b>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="chart-empty">No hay precios registrados para comparar.</p>
                )}
              </article>
            </section>
          </>
        )}
      </div>
    </div>
  )
}
