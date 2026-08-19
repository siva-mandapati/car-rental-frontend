import { createContext, useContext, useState, useEffect } from 'react'
import api from '../api/axios'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)

  const persistSession = (userData, authToken) => {
    setUser(userData)
    setToken(authToken)
    localStorage.setItem('token', authToken)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const clearSession = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  useEffect(() => {
    const restoreSession = async () => {
      const storedToken = localStorage.getItem('token')
      const storedUser = localStorage.getItem('user')

      if (!storedToken || !storedUser) {
        clearSession()
        setLoading(false)
        return
      }

      // Show the stored session immediately, then confirm it is still valid with the API so
      // an expired or revoked token does not leave the app in a half-logged-in state.
      try {
        setToken(storedToken)
        setUser(JSON.parse(storedUser))

        const { data } = await api.get('/auth/me')
        persistSession(data, storedToken)
      } catch (error) {
        if (error.response) {
          clearSession()
        }
      } finally {
        setLoading(false)
      }
    }

    restoreSession()
  }, [])

  const login = (userData, authToken) => {
    persistSession(userData, authToken)
  }

  const logout = () => {
    clearSession()
  }

  const isAuthenticated = !!token
  const isAdmin = user?.role === 'ADMIN'
  const isUser = user?.role === 'USER'

  return (
    <AuthContext.Provider value={{
      user,
      token,
      login,
      logout,
      isAuthenticated,
      isAdmin,
      isUser,
      loading
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export default AuthContext
