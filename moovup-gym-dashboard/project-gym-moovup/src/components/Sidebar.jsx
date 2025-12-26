import { NavLink } from 'react-router-dom'
import { 
  Users, 
  BarChart3, 
  Home,
  Dumbbell,
  LogOut
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { ROLES } from '../constants/roles'
import { BRAND_COLORS } from '../constants/brands'
import { ROLE_BRAND_MAPPING } from '../constants/roles'

const Sidebar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  
  const getBrandColors = () => {
    if (!user || user.role === ROLES.SUPER_ADMIN) {
      return {
        primary: '#226e91',
        secondary: '#e17031',
      }
    }
    const brand = ROLE_BRAND_MAPPING[user.role]
    return BRAND_COLORS[brand] || BRAND_COLORS.moovup
  }

  const colors = getBrandColors()

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/clients', label: 'Clients', icon: Users },
    { path: '/machines', label: 'Machines', icon: Dumbbell },
    { path: '/statistics', label: 'Statistiques', icon: BarChart3 },
  ]

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div 
      className="w-64 bg-slate-800 shadow-2xl flex flex-col border-r border-slate-700"
    >
      {/* Logo/Brand */}
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center space-x-3">
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xl"
            style={{ backgroundColor: colors.primary }}
          >
            <span className="text-white">M</span>
          </div>
          <div>
            <h1 className="text-white font-bold text-lg">Moov'Up</h1>
            <p className="text-slate-400 text-xs">Dashboard</p>
          </div>
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'text-white shadow-lg'
                    : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                }`
              }
              style={({ isActive }) => ({
                backgroundColor: isActive ? colors.primary : 'transparent',
              })}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      {/* User Info & Logout */}
      <div className="p-4 border-t border-slate-700 space-y-3">
        <div className="bg-slate-700/50 rounded-lg p-3">
          <div className="text-sm text-white font-semibold">{user?.name || 'Utilisateur'}</div>
          <div className="text-xs text-slate-400 mt-1">{user?.roleName || user?.role}</div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
        >
          <LogOut size={18} />
          <span className="font-medium">Déconnexion</span>
        </button>
      </div>
    </div>
  )
}

export default Sidebar

