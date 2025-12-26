import { createContext, useContext, useState, useEffect } from 'react'
import { ROLES } from '../constants/roles'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simuler la récupération de l'utilisateur depuis le localStorage
    const savedUser = localStorage.getItem('moovup_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = (userData) => {
    setUser(userData)
    localStorage.setItem('moovup_user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('moovup_user')
  }

  const hasAccessToBrand = (brand) => {
    if (!user) return false
    if (user.role === ROLES.SUPER_ADMIN) return true
    // Pour les managers, vérifier si le brand correspond
    const userBrand = user.brand
    return userBrand === brand
  }

  const value = {
    user,
    login,
    logout,
    hasAccessToBrand,
    loading,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}


