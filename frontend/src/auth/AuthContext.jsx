
import { createContext, useContext, useEffect, useState } from 'react'

const AuthCtx = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null) // { id, email } or null

  useEffect(() => {
    const raw = localStorage.getItem('ps2tracker_auth')
    if (raw) {
      try { setUser(JSON.parse(raw)) } catch {}
    }
  }, [])

  const login = (u) => {
    setUser(u)
    localStorage.setItem('ps2tracker_auth', JSON.stringify(u))
  }
  const logout = () => {
    setUser(null)
    localStorage.removeItem('ps2tracker_auth')
  }

  return (
    <AuthCtx.Provider value={{ user, login, logout }}>
      {children}
    </AuthCtx.Provider>
  )
}

export const useAuth = () => useContext(AuthCtx)