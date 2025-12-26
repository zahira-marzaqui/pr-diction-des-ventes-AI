import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ROLE_BRAND_MAPPING, ROLES } from '../constants/roles'

const ProtectedRoute = ({ children, allowedRoles = [], allowedBrands = [] }) => {
  const { user, hasAccessToBrand } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  // Vérifier les rôles autorisés
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />
  }

  // Vérifier les brands autorisés
  if (allowedBrands.length > 0) {
    if (user.role === ROLES.SUPER_ADMIN) {
      // Super admin a accès à tout
      return children
    }
    
    const userBrand = ROLE_BRAND_MAPPING[user.role]
    if (!allowedBrands.includes(userBrand)) {
      return <Navigate to="/" replace />
    }
  }

  return children
}

export default ProtectedRoute


