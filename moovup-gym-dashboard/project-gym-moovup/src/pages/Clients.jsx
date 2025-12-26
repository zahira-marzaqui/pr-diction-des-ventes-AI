import { useState } from 'react'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { Plus, Edit, Trash2, Phone, Mail } from 'lucide-react'
import { CLIENT_STATUS, CLIENT_STATUS_NAMES, PAYMENT_STATUS, PAYMENT_STATUS_NAMES } from '../constants/status'
import { BRAND_NAMES, BRAND_COLORS } from '../constants/brands'
import { ROLE_BRAND_MAPPING, ROLES } from '../constants/roles'
import ClientModal from '../components/ClientModal'

const Clients = () => {
  const { clients, updateClient, deleteClient, addClient } = useData()
  const { user, hasAccessToBrand } = useAuth()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedClient, setSelectedClient] = useState(null)
  const [filterBrand, setFilterBrand] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')

  const getBrandColors = () => {
    if (!user || user.role === ROLES.SUPER_ADMIN) {
      return BRAND_COLORS.moovup
    }
    const brand = ROLE_BRAND_MAPPING[user.role]
    return BRAND_COLORS[brand] || BRAND_COLORS.moovup
  }

  const colors = getBrandColors()

  // Filtrer les clients selon le rôle
  let filteredClients = user?.role === ROLES.SUPER_ADMIN
    ? clients.filter(c => c.isActive)
    : clients.filter(c => c.isActive && hasAccessToBrand(c.brand))

  // Appliquer les filtres
  if (filterBrand !== 'all') {
    filteredClients = filteredClients.filter(c => c.brand === filterBrand)
  }
  if (filterStatus !== 'all') {
    filteredClients = filteredClients.filter(c => c.status === filterStatus)
  }

  const handleEdit = (client) => {
    setSelectedClient(client)
    setIsModalOpen(true)
  }

  const handleAdd = () => {
    setSelectedClient(null)
    setIsModalOpen(true)
  }

  const handleDelete = (client) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer ${client.firstName} ${client.lastName} ?`)) {
      deleteClient(client.id)
    }
  }

  const handleStatusChange = (clientId, newStatus) => {
    if (newStatus === CLIENT_STATUS.REJECTED) {
      updateClient(clientId, { 
        status: newStatus, 
        isActive: false 
      })
    } else {
      updateClient(clientId, { status: newStatus })
    }
  }

  const handlePaymentStatusChange = (clientId, newPaymentStatus) => {
    updateClient(clientId, { paymentStatus: newPaymentStatus })
  }

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case CLIENT_STATUS.CONFIRMED:
        return 'bg-green-500/20 text-green-400'
      case CLIENT_STATUS.PENDING:
        return 'bg-yellow-500/20 text-yellow-400'
      case CLIENT_STATUS.REJECTED:
        return 'bg-red-500/20 text-red-400'
      default:
        return 'bg-slate-600 text-slate-300'
    }
  }

  const getPaymentBadgeColor = (status) => {
    switch (status) {
      case PAYMENT_STATUS.PAID:
        return 'bg-green-500/20 text-green-400'
      case PAYMENT_STATUS.UNPAID:
        return 'bg-red-500/20 text-red-400'
      case PAYMENT_STATUS.PENDING:
        return 'bg-yellow-500/20 text-yellow-400'
      default:
        return 'bg-slate-600 text-slate-300'
    }
  }

  const availableBrands = user?.role === ROLES.SUPER_ADMIN
    ? Object.keys(BRAND_NAMES).filter(b => b !== 'commun')
    : [ROLE_BRAND_MAPPING[user.role]]

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Gestion des Clients</h1>
          <p className="text-slate-400">Gérez tous vos clients et leurs abonnements</p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center space-x-2 px-4 py-2 rounded-lg text-white font-semibold hover:opacity-90 transition-all duration-200 hover:shadow-lg"
          style={{ backgroundColor: colors.primary }}
        >
          <Plus size={20} />
          <span>Ajouter un client</span>
        </button>
      </div>

      {/* Filtres */}
      <div className="bg-slate-800 rounded-xl shadow-lg p-4 mb-6 border border-slate-700 flex gap-4">
        <div className="flex-1">
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Filtrer par brand
          </label>
          <select
            value={filterBrand}
            onChange={(e) => setFilterBrand(e.target.value)}
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-slate-500"
          >
            <option value="all">Tous</option>
            {availableBrands.map(brand => (
              <option key={brand} value={brand}>
                {BRAND_NAMES[brand]}
              </option>
            ))}
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Filtrer par statut
          </label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-slate-500"
          >
            <option value="all">Tous</option>
            <option value={CLIENT_STATUS.CONFIRMED}>Confirmé</option>
            <option value={CLIENT_STATUS.PENDING}>En attente</option>
            <option value={CLIENT_STATUS.REJECTED}>Rejeté</option>
          </select>
        </div>
      </div>

      {/* Tableau des clients */}
      <div className="bg-slate-800 rounded-xl shadow-lg overflow-hidden border border-slate-700">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ backgroundColor: colors.primary }}>
                <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">
                  Nom complet
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">
                  Brand
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">
                  Paiement
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-white uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {filteredClients.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-400">
                    Aucun client trouvé
                  </td>
                </tr>
              ) : (
                filteredClients.map((client) => (
                  <tr key={client.id} className="hover:bg-slate-700/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-white">
                        {client.firstName} {client.lastName}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col space-y-1">
                        <div className="flex items-center text-sm text-slate-300">
                          <Mail size={14} className="mr-2" />
                          {client.email}
                        </div>
                        <div className="flex items-center text-sm text-slate-300">
                          <Phone size={14} className="mr-2" />
                          {client.phone}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-3 py-1 text-xs font-semibold rounded-full text-white"
                        style={{ backgroundColor: BRAND_COLORS[client.brand]?.primary || '#6b7280' }}>
                        {BRAND_NAMES[client.brand]}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        value={client.status}
                        onChange={(e) => handleStatusChange(client.id, e.target.value)}
                        className={`px-3 py-1 text-xs font-semibold rounded-full border-0 bg-slate-700 text-white ${getStatusBadgeColor(client.status)}`}
                      >
                        <option value={CLIENT_STATUS.PENDING}>
                          {CLIENT_STATUS_NAMES[CLIENT_STATUS.PENDING]}
                        </option>
                        <option value={CLIENT_STATUS.CONFIRMED}>
                          {CLIENT_STATUS_NAMES[CLIENT_STATUS.CONFIRMED]}
                        </option>
                        <option value={CLIENT_STATUS.REJECTED}>
                          {CLIENT_STATUS_NAMES[CLIENT_STATUS.REJECTED]}
                        </option>
                      </select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        value={client.paymentStatus}
                        onChange={(e) => handlePaymentStatusChange(client.id, e.target.value)}
                        className={`px-3 py-1 text-xs font-semibold rounded-full border-0 bg-slate-700 text-white ${getPaymentBadgeColor(client.paymentStatus)}`}
                      >
                        <option value={PAYMENT_STATUS.PAID}>
                          {PAYMENT_STATUS_NAMES[PAYMENT_STATUS.PAID]}
                        </option>
                        <option value={PAYMENT_STATUS.UNPAID}>
                          {PAYMENT_STATUS_NAMES[PAYMENT_STATUS.UNPAID]}
                        </option>
                        <option value={PAYMENT_STATUS.PENDING}>
                          {PAYMENT_STATUS_NAMES[PAYMENT_STATUS.PENDING]}
                        </option>
                      </select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(client)}
                          className="p-2 text-blue-400 hover:text-blue-300 hover:bg-slate-700 rounded-lg transition-colors"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(client)}
                          className="p-2 text-red-400 hover:text-red-300 hover:bg-slate-700 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <ClientModal
          client={selectedClient}
          onClose={() => setIsModalOpen(false)}
          onSave={(clientData) => {
            if (selectedClient) {
              updateClient(selectedClient.id, clientData)
            } else {
              addClient(clientData)
            }
            setIsModalOpen(false)
          }}
          availableBrands={availableBrands}
        />
      )}
    </div>
  )
}

export default Clients

