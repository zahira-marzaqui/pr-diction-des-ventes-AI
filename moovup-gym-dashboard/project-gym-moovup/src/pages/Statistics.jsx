import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { format, startOfMonth, eachMonthOfInterval, subMonths } from 'date-fns'
import { CLIENT_STATUS } from '../constants/status'
import { BRAND_NAMES, BRAND_COLORS } from '../constants/brands'
import { ROLE_BRAND_MAPPING, ROLES } from '../constants/roles'

const Statistics = () => {
  const { clients, machines } = useData()
  const { user, hasAccessToBrand } = useAuth()

  // Filtrer les données selon le rôle
  const filteredClients = user?.role === ROLES.SUPER_ADMIN
    ? clients.filter(c => c.isActive)
    : clients.filter(c => c.isActive && hasAccessToBrand(c.brand))

  const filteredMachines = user?.role === ROLES.SUPER_ADMIN
    ? machines
    : machines.filter(m => hasAccessToBrand(m.brand) || m.brand === 'commun')

  // Statistiques des clients par mois
  const getClientsByMonth = () => {
    const last6Months = eachMonthOfInterval({
      start: startOfMonth(subMonths(new Date(), 5)),
      end: new Date(),
    })

    return last6Months.map(month => {
      const monthClients = filteredClients.filter(client => {
        const clientDate = new Date(client.createdAt)
        return clientDate >= month && clientDate < new Date(month.getFullYear(), month.getMonth() + 1, 1)
      })

      return {
        month: format(month, 'MMM yyyy'),
        clients: monthClients.length,
        confirmed: monthClients.filter(c => c.status === CLIENT_STATUS.CONFIRMED).length,
        pending: monthClients.filter(c => c.status === CLIENT_STATUS.PENDING).length,
      }
    })
  }

  // Statistiques par brand
  const getClientsByBrand = () => {
    const brandCounts = {}
    filteredClients.forEach(client => {
      if (!brandCounts[client.brand]) {
        brandCounts[client.brand] = 0
      }
      brandCounts[client.brand]++
    })

    return Object.entries(brandCounts).map(([brand, count]) => ({
      name: BRAND_NAMES[brand],
      value: count,
      color: BRAND_COLORS[brand]?.primary || '#6b7280',
    }))
  }

  // Statistiques des machines par brand
  const getMachinesByBrand = () => {
    const brandCounts = {}
    filteredMachines.forEach(machine => {
      if (!brandCounts[machine.brand]) {
        brandCounts[machine.brand] = 0
      }
      brandCounts[machine.brand]++
    })

    return Object.entries(brandCounts).map(([brand, count]) => ({
      name: BRAND_NAMES[brand],
      machines: count,
      color: BRAND_COLORS[brand]?.primary || '#6b7280',
    }))
  }

  // Statistiques de statut des clients
  const getStatusStats = () => {
    const statusCounts = {
      [CLIENT_STATUS.CONFIRMED]: filteredClients.filter(c => c.status === CLIENT_STATUS.CONFIRMED).length,
      [CLIENT_STATUS.PENDING]: filteredClients.filter(c => c.status === CLIENT_STATUS.PENDING).length,
      [CLIENT_STATUS.REJECTED]: filteredClients.filter(c => c.status === CLIENT_STATUS.REJECTED).length,
    }

    return [
      { name: 'Confirmés', value: statusCounts[CLIENT_STATUS.CONFIRMED], color: '#10b981' },
      { name: 'En attente', value: statusCounts[CLIENT_STATUS.PENDING], color: '#f59e0b' },
      { name: 'Rejetés', value: statusCounts[CLIENT_STATUS.REJECTED], color: '#ef4444' },
    ]
  }

  const clientsByMonth = getClientsByMonth()
  const clientsByBrand = getClientsByBrand()
  const machinesByBrand = getMachinesByBrand()
  const statusStats = getStatusStats()

  const getBrandColors = () => {
    if (!user || user.role === ROLES.SUPER_ADMIN) {
      return BRAND_COLORS.moovup
    }
    const brand = ROLE_BRAND_MAPPING[user.role]
    return BRAND_COLORS[brand] || BRAND_COLORS.moovup
  }

  const colors = getBrandColors()

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white mb-2">Statistiques</h1>
        <p className="text-slate-400">Analysez les performances de votre complexe</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Graphique des inscriptions par mois */}
        <div className="bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-700">
          <h2 className="text-xl font-semibold mb-4 text-white">Inscriptions par mois</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={clientsByMonth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: '1px solid #475569',
                  borderRadius: '8px',
                  color: '#e2e8f0'
                }} 
              />
              <Legend wrapperStyle={{ color: '#e2e8f0' }} />
              <Bar dataKey="clients" fill={colors.primary} name="Total" />
              <Bar dataKey="confirmed" fill="#10b981" name="Confirmés" />
              <Bar dataKey="pending" fill="#f59e0b" name="En attente" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Graphique des clients par brand */}
        <div className="bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-700">
          <h2 className="text-xl font-semibold mb-4 text-white">Répartition des clients par brand</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={clientsByBrand}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {clientsByBrand.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: '1px solid #475569',
                  borderRadius: '8px',
                  color: '#e2e8f0'
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Graphique des statuts */}
        <div className="bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-700">
          <h2 className="text-xl font-semibold mb-4 text-white">Statut des clients</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusStats}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusStats.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: '1px solid #475569',
                  borderRadius: '8px',
                  color: '#e2e8f0'
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Graphique des machines par brand */}
        <div className="bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-700">
          <h2 className="text-xl font-semibold mb-4 text-white">Machines par brand</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={machinesByBrand}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: '1px solid #475569',
                  borderRadius: '8px',
                  color: '#e2e8f0'
                }} 
              />
              <Bar dataKey="machines" fill={colors.secondary} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Résumé statistique */}
      <div className="bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-700">
        <h2 className="text-xl font-semibold mb-4 text-white">Résumé</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
            <p className="text-sm text-slate-400">Total clients</p>
            <p className="text-2xl font-bold text-white mt-2">
              {filteredClients.length}
            </p>
          </div>
          <div className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
            <p className="text-sm text-slate-400">Clients confirmés</p>
            <p className="text-2xl font-bold text-green-400 mt-2">
              {filteredClients.filter(c => c.status === CLIENT_STATUS.CONFIRMED).length}
            </p>
          </div>
          <div className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
            <p className="text-sm text-slate-400">Total machines</p>
            <p className="text-2xl font-bold text-white mt-2">
              {filteredMachines.length}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Statistics

