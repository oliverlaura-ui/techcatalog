import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export function Layout() {
  const { user, isAdmin, logout } = useAuth()

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container navbar">
          <NavLink to="/" className="brand">
            <span className="brand-mark">TC</span>
            TechCatalog
          </NavLink>
          <nav className="nav-links" aria-label="Navegación principal">
            <NavLink to="/" className="nav-link">Inicio</NavLink>
            <NavLink to="/faq" className="nav-link">FAQ</NavLink>
            <NavLink to="/catalogo" className="nav-link">Catálogo</NavLink>
            {user && <NavLink to="/estadisticas" className="nav-link">Estadísticas</NavLink>}
            {isAdmin && <NavLink to="/admin" className="nav-link">Administración</NavLink>}
          </nav>
          <div className="nav-actions">
            {user ? (
              <>
                <span className="user-chip">
                  <strong>{user.nombre}</strong>
                  {user.rol === 'admin' ? 'Administrador' : 'Invitado'}
                </span>
                <button className="btn btn-secondary btn-small" type="button" onClick={logout}>Cerrar sesión</button>
              </>
            ) : (
              <NavLink to="/login" className="btn btn-small">Iniciar sesión</NavLink>
            )}
          </div>
        </div>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <span className="brand"><span className="brand-mark">TC</span>TechCatalog</span>
          <span>Catálogo académico de equipos tecnológicos · SIS-215</span>
        </div>
      </footer>
    </div>
  )
}
