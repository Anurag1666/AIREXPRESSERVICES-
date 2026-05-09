import { createContext, useState } from 'react'
import api from '../api/client'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('airexpress_token'))
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('airexpress_user') || 'null'))

  const persist = (payload) => {
    localStorage.setItem('airexpress_token', payload.token)
    localStorage.setItem('airexpress_user', JSON.stringify(payload.user))
    setToken(payload.token)
    setUser(payload.user)
  }

  const login = async (values, admin = false) => {
    const { data } = await api.post(admin ? '/auth/admin/login' : '/auth/login', values)
    persist(data)
    return data.user
  }

  const register = async (values) => {
    const { data } = await api.post('/auth/register', values)
    persist(data)
    return data.user
  }

  const logout = () => {
    localStorage.removeItem('airexpress_token')
    localStorage.removeItem('airexpress_user')
    setToken(null)
    setUser(null)
  }

  const value = { token, user, login, register, logout, isAuthenticated: Boolean(token) }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
export { AuthContext }
