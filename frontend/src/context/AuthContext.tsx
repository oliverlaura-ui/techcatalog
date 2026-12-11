import { useEffect, useMemo, useState, type ReactNode } from 'react'
import type { User } from '../interfaces/models'
import { getCurrentUser, login as loginRequest } from '../services/authService'
import { AuthContext } from './auth-context'

function readStoredUser(): User | null {
  const raw = localStorage.getItem('techcatalog_user')
  if (!raw) return null
  try {
    return JSON.parse(raw) as User
  } catch {
    localStorage.removeItem('techcatalog_user')
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('techcatalog_token'))
  const [user, setUser] = useState<User | null>(readStoredUser)
  const [loading, setLoading] = useState(Boolean(token))

  useEffect(() => {
    if (!token) return

    let active = true
    getCurrentUser()
      .then((currentUser) => {
        if (!active) return
        setUser(currentUser)
        localStorage.setItem('techcatalog_user', JSON.stringify(currentUser))
      })
      .catch(() => {
        if (!active) return
        localStorage.removeItem('techcatalog_token')
        localStorage.removeItem('techcatalog_user')
        setToken(null)
        setUser(null)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [token])

  const login = async (email: string, password: string) => {
    const response = await loginRequest(email, password)
    localStorage.setItem('techcatalog_token', response.token)
    localStorage.setItem('techcatalog_user', JSON.stringify(response.user))
    setToken(response.token)
    setUser(response.user)
  }

  const logout = () => {
    localStorage.removeItem('techcatalog_token')
    localStorage.removeItem('techcatalog_user')
    setToken(null)
    setUser(null)
  }

  const value = useMemo(
    () => ({ user, token, loading, isAdmin: user?.rol === 'admin', login, logout }),
    [user, token, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
