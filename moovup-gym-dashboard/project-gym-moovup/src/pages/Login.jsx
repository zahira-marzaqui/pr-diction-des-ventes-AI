import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ROLES, ROLE_NAMES, ROLE_BRAND_MAPPING } from '../constants/roles'
import { BRAND_NAMES } from '../constants/brands'

const Login = () => {
  const [selectedRole, setSelectedRole] = useState(ROLES.SUPER_ADMIN)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleLogin = () => {
    const userData = {
      role: selectedRole,
      roleName: ROLE_NAMES[selectedRole],
      brand: ROLE_BRAND_MAPPING[selectedRole],
      brandName: ROLE_BRAND_MAPPING[selectedRole] 
        ? BRAND_NAMES[ROLE_BRAND_MAPPING[selectedRole]]
        : 'Tous les brands',
      name: ROLE_NAMES[selectedRole],
    }
    
    login(userData)
    navigate('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="bg-slate-800 p-8 rounded-xl shadow-2xl w-full max-w-md border border-slate-700">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
            <span className="text-white font-bold text-2xl">M</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Moov'Up Dashboard
          </h1>
          <p className="text-slate-400">Connexion à votre espace admin</p>
        </div>
        
        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-300">
            Sélectionner un rôle
          </label>
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {Object.entries(ROLE_NAMES).map(([role, name]) => (
              <option key={role} value={role}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleLogin}
          className="w-full mt-6 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          Se connecter
        </button>

        <p className="mt-4 text-sm text-slate-400 text-center">
          Sélectionnez un rôle pour accéder au dashboard
        </p>
      </div>
    </div>
  )
}

export default Login

