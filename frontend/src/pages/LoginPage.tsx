import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { getApiError } from '../services/api'

export function LoginPage() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (user) return <Navigate to={user.rol === 'admin' ? '/admin' : '/catalogo'} replace />

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      await login(email.trim(), password)
      const destination = typeof location.state?.from === 'string' ? location.state.from : '/catalogo'
      navigate(destination, { replace: true })
    } catch (requestError) {
      setError(getApiError(requestError))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-card">
        <span className="eyebrow">Bienvenido</span>
        <h1>Inicia sesión</h1>
        <p>Accede al catálogo con tu cuenta de TechCatalog.</p>
        {error && <div className="alert alert-error">{error}</div>}
        <form className="auth-form" onSubmit={submit}>
          <div className="field">
            <label htmlFor="email">Correo electrónico</label>
            <input id="email" className="input" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="password">Contraseña</label>
            <input id="password" className="input" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
          </div>
          <button className="btn" type="submit" disabled={submitting}>{submitting ? 'Ingresando...' : 'Ingresar'}</button>
        </form>
        <div className="demo-access">
          <strong>Usuarios de demostración:</strong><br />
          Admin: admin@techcatalog.test / Admin123!<br />
          Invitado: invitado@techcatalog.test / Invitado123!
        </div>
      </section>
    </div>
  )
}
