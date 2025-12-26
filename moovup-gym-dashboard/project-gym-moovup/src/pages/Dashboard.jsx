import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { Users, Dumbbell, Clock, CheckCircle, TrendingUp, ArrowUpRight } from 'lucide-react'
import { CLIENT_STATUS } from '../constants/status'
import { BRAND_COLORS } from '../constants/brands'
import { ROLE_BRAND_MAPPING, ROLES } from '../constants/roles'
import { format } from 'date-fns'

const Dashboard = () => {
  const { clients, machines } = useData()
  const { user, hasAccessToBrand } = useAuth()

  const getBrandColors = () => {
    if (!user || user.role === ROLES.SUPER_ADMIN) {
      return BRAND_COLORS.moovup
    }
    const brand = ROLE_BRAND_MAPPING[user.role]
    return BRAND_COLORS[brand] || BRAND_COLORS.moovup
  }

  const colors = getBrandColors()

  // Filtrer les données selon le rôle
  const filteredClients = user?.role === ROLES.SUPER_ADMIN
    ? clients.filter(c => c.isActive)
    : clients.filter(c => c.isActive && hasAccessToBrand(c.brand))

  const filteredMachines = user?.role === ROLES.SUPER_ADMIN
    ? machines
    : machines.filter(m => hasAccessToBrand(m.brand) || m.brand === 'commun')

  const activeClients = filteredClients.filter(c => c.status === CLIENT_STATUS.CONFIRMED)
  const pendingClients = filteredClients.filter(c => c.status === CLIENT_STATUS.PENDING)
  
  // Calculer les variations (mock data pour la démo)
  const calculateChange = (current) => {
    const previous = Math.max(1, Math.floor(current * 0.7))
    const change = current - previous
    const percent = ((change / previous) * 100).toFixed(1)
    return { change, percent, isPositive: change >= 0 }
  }

  const stats = [
    {
      label: 'Clients actifs',
      value: activeClients.length,
      icon: Users,
      color: colors.primary,
      change: calculateChange(activeClients.length),
    },
    {
      label: 'En attente',
      value: pendingClients.length,
      icon: Clock,
      color: '#f59e0b',
      change: calculateChange(pendingClients.length),
    },
    {
      label: 'Total clients',
      value: filteredClients.length,
      icon: CheckCircle,
      color: colors.secondary,
      change: calculateChange(filteredClients.length),
    },
    {
      label: 'Machines',
      value: filteredMachines.length,
      icon: Dumbbell,
      color: colors.primary,
      change: calculateChange(filteredMachines.length),
    },
  ]

  const currentDate = format(new Date(), 'd MMMM yyyy')

  return (
    <div className="animate-fade-in">
      {/* Welcome Section */}
      <div className="mb-6">
        <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-xl p-6 shadow-lg border border-slate-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm mb-2">{currentDate}</p>
              <h1 className="text-3xl font-bold text-white mb-2">
                Bienvenue, {user?.name || 'Admin'}
              </h1>
              <p className="text-slate-300">
                Gérez efficacement votre complexe sportif Moov'Up
              </p>
            </div>
            <div className="hidden md:block">
              <div className="w-32 h-32 bg-gradient-to-br rounded-full opacity-20"
                style={{ 
                  background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})` 
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-700 hover:border-slate-600 transition-all duration-200 hover:shadow-xl"
            >
              <div className="flex items-center justify-between mb-4">
                <div 
                  className="p-3 rounded-lg"
                  style={{ backgroundColor: `${stat.color}20` }}
                >
                  <Icon size={24} style={{ color: stat.color }} />
                </div>
                {stat.change.isPositive && (
                  <div className="flex items-center space-x-1 text-green-400 text-sm">
                    <TrendingUp size={16} />
                    <span>+{stat.change.percent}%</span>
                  </div>
                )}
              </div>
              <div>
                <p className="text-slate-400 text-sm font-medium mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-white mb-2">{stat.value}</p>
                <div className="flex items-center space-x-1 text-xs">
                  <span className={`${stat.change.isPositive ? 'text-green-400' : 'text-red-400'}`}>
                    {stat.change.isPositive ? '+' : ''}{stat.change.change}
                  </span>
                  <span className="text-slate-500">vs mois dernier</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions & Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-700">
          <h2 className="text-xl font-semibold text-white mb-4">Aperçu rapide</h2>
          <p className="text-slate-300 leading-relaxed">
            Bienvenue sur le dashboard de gestion Moov'Up. Utilisez le menu de navigation
            pour accéder aux différentes sections : gestion des clients, machines et statistiques.
          </p>
          <div className="mt-4 flex space-x-3">
            <button 
              className="px-4 py-2 rounded-lg text-white font-medium transition-all duration-200 hover:shadow-lg"
              style={{ backgroundColor: colors.primary }}
            >
              Voir les clients
            </button>
            <button 
              className="px-4 py-2 rounded-lg border border-slate-600 text-slate-300 font-medium hover:bg-slate-700 transition-colors"
            >
              Voir les machines
            </button>
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-700">
          <h2 className="text-xl font-semibold text-white mb-4">Statistiques récentes</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${colors.primary}20` }}
                >
                  <Users size={20} style={{ color: colors.primary }} />
                </div>
                <div>
                  <p className="text-white font-medium">Nouveaux clients</p>
                  <p className="text-slate-400 text-sm">Ce mois</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white font-bold">{pendingClients.length}</p>
                <p className="text-green-400 text-xs">+12%</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${colors.secondary}20` }}
                >
                  <Dumbbell size={20} style={{ color: colors.secondary }} />
                </div>
                <div>
                  <p className="text-white font-medium">Machines actives</p>
                  <p className="text-slate-400 text-sm">Total</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white font-bold">{filteredMachines.length}</p>
                <p className="text-slate-400 text-xs">100%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
