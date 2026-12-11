import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="container not-found">
      <div>
        <strong>404</strong>
        <h1>Página no encontrada</h1>
        <p>La ruta que buscas no existe o fue movida.</p>
        <Link className="btn" to="/">Volver al inicio</Link>
      </div>
    </div>
  )
}
