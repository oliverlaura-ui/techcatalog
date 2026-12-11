import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import type { Brand } from '../interfaces/models'
import { getApiError } from '../services/api'
import { getBrands } from '../services/equipmentService'

const categories = [
  ['⌘', 'Laptops', 'Portátiles para estudio, trabajo y creación.'],
  ['▣', 'Desktops', 'Equipos de escritorio para oficinas y centros.'],
  ['◫', 'Tablets', 'Dispositivos móviles para aprender y crear.'],
  ['◉', 'Gaming', 'Rendimiento extremo para jugar y producir.'],
]

const benefits = [
  ['01', 'Información clara', 'Especificaciones técnicas organizadas y fáciles de comparar.'],
  ['02', 'Acceso por roles', 'Experiencias diferenciadas para administradores e invitados.'],
  ['03', 'Catálogo actualizado', 'Gestión centralizada de equipos, marcas y disponibilidad.'],
]

export function LandingPage() {
  const [brands, setBrands] = useState<Brand[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    getBrands().then((data) => setBrands(data.slice(0, 8))).catch((requestError) => setError(getApiError(requestError)))
  }, [])

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <span className="eyebrow">Catálogo tecnológico inteligente</span>
            <h1>Tecnología organizada para <span>decidir mejor.</span></h1>
            <p className="hero-copy">Explora equipos, compara especificaciones y administra el catálogo desde una plataforma moderna diseñada para la comunidad universitaria.</p>
            <div className="hero-actions">
              <Link className="btn" to="/catalogo">Explorar catálogo</Link>
              <Link className="btn btn-secondary" to="/login">Acceso administrativo</Link>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="device-card">
              <div className="device-screen">▣</div>
              <p>Especificaciones en un solo lugar</p>
            </div>
            <div className="floating-stat"><strong>+10</strong>marcas disponibles</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Explora</span>
            <h2>Categorías de equipos</h2>
            <p>Encuentra rápidamente la tecnología adecuada para tus proyectos y necesidades.</p>
          </div>
          <div className="category-grid">
            {categories.map(([icon, title, description]) => (
              <article className="category-card" key={title}>
                <div className="card-icon">{icon}</div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Marcas</span>
            <h2>Referentes tecnológicos</h2>
            <p>Marcas disponibles en el catálogo de demostración.</p>
          </div>
          {error && <div className="alert alert-error">{error}</div>}
          <div className="brand-grid">
            {brands.map((brand) => (
              <article className="brand-card" key={brand.id}>
                <div className="brand-logo">{brand.nombre.slice(0, 2).toUpperCase()}</div>
                <h3>{brand.nombre}</h3>
                <p>{brand.descripcion || 'Marca disponible en TechCatalog.'}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Beneficios</span>
            <h2>Una experiencia hecha para decidir</h2>
          </div>
          <div className="benefit-grid">
            {benefits.map(([number, title, description]) => (
              <article className="benefit-card" key={number}>
                <span className="equipment-brand">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
