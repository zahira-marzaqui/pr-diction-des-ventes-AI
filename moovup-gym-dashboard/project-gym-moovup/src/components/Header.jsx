import { Search, Bell, MessageSquare, ChevronDown } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { BRAND_COLORS } from '../constants/brands'
import { ROLE_BRAND_MAPPING, ROLES } from '../constants/roles'
import { format } from 'date-fns'

const Header = () => {
  const { user } = useAuth()

  const getBrandColors = () => {
    if (!user || user.role === ROLES.SUPER_ADMIN) {
      return BRAND_COLORS.moovup
    }
    const brand = ROLE_BRAND_MAPPING[user.role]
    return BRAND_COLORS[brand] || BRAND_COLORS.moovup
  }

  const colors = getBrandColors()
  const currentDate = format(new Date(), 'EEEE d MMMM yyyy')

  return (
    <header 
      className="bg-slate-800 border-b border-slate-700 px-6 py-4 flex items-center justify-between shadow-lg"
    >
      {/* Search Bar */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Rechercher quelque chose..."
            className="w-full pl-10 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-500"
          />
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center space-x-4">
        {/* Date */}
        <div className="text-slate-400 text-sm hidden md:block">
          {currentDate}
        </div>

        {/* Notifications */}
        <button className="relative p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Messages */}
        <button className="relative p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">
          <MessageSquare size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center space-x-3 pl-4 border-l border-slate-700">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-semibold"
            style={{ 
              background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})` 
            }}
          >
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className="hidden md:block">
            <div className="text-white font-semibold text-sm">{user?.name || 'Utilisateur'}</div>
            <div className="text-slate-400 text-xs">{user?.roleName || user?.role}</div>
          </div>
          <ChevronDown className="text-slate-400" size={18} />
        </div>
      </div>
    </header>
  )
}

export default Header

