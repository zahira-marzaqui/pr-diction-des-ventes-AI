import { useState } from 'react'
import { useData } from '../context/DataContext'
import { useAuth } from '../context/AuthContext'
import { Plus, Edit, Trash2 } from 'lucide-react'
import { BRAND_NAMES, BRAND_COLORS } from '../constants/brands'
import { ROLE_BRAND_MAPPING, ROLES } from '../constants/roles'
import { BRANDS } from '../constants/brands'
import MachineModal from '../components/MachineModal'

const Machines = () => {
  const { machines, updateMachine, deleteMachine, addMachine } = useData()
  const { user, hasAccessToBrand } = useAuth()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedMachine, setSelectedMachine] = useState(null)
  const [filterBrand, setFilterBrand] = useState('all')

  const getBrandColors = () => {
    if (!user || user.role === ROLES.SUPER_ADMIN) {
      return BRAND_COLORS.moovup
    }
    const brand = ROLE_BRAND_MAPPING[user.role]
    return BRAND_COLORS[brand] || BRAND_COLORS.moovup
  }

  const colors = getBrandColors()

  // Filtrer les machines selon le rôle
  let filteredMachines = user?.role === ROLES.SUPER_ADMIN
    ? machines
    : machines.filter(m => hasAccessToBrand(m.brand) || m.brand === BRANDS.COMMUN)

  // Appliquer le filtre
  if (filterBrand !== 'all') {
    filteredMachines = filteredMachines.filter(m => m.brand === filterBrand)
  }

  const handleEdit = (machine) => {
    setSelectedMachine(machine)
    setIsModalOpen(true)
  }

  const handleAdd = () => {
    setSelectedMachine(null)
    setIsModalOpen(true)
  }

  const handleDelete = (machine) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer ${machine.name} ?`)) {
      deleteMachine(machine.id)
    }
  }

  const getAvailableBrands = () => {
    if (user?.role === ROLES.SUPER_ADMIN) {
      return [...Object.keys(BRAND_NAMES)]
    }
    const userBrand = ROLE_BRAND_MAPPING[user.role]
    return [userBrand, BRANDS.COMMUN]
  }

  const availableBrands = getAvailableBrands()
  const userBrand = user?.role ? ROLE_BRAND_MAPPING[user.role] : null
  const filterBrands = user?.role === ROLES.SUPER_ADMIN
    ? [...Object.keys(BRAND_NAMES), 'all']
    : userBrand ? [userBrand, BRANDS.COMMUN, 'all'] : [BRANDS.COMMUN, 'all']

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Gestion des Machines</h1>
          <p className="text-slate-400">Gérez toutes les machines de votre complexe</p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center space-x-2 px-4 py-2 rounded-lg text-white font-semibold hover:opacity-90 transition-all duration-200 hover:shadow-lg"
          style={{ backgroundColor: colors.primary }}
        >
          <Plus size={20} />
          <span>Ajouter une machine</span>
        </button>
      </div>

      {/* Filtre */}
      <div className="bg-slate-800 rounded-xl shadow-lg p-4 mb-6 border border-slate-700">
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Filtrer par brand
        </label>
        <select
          value={filterBrand}
          onChange={(e) => setFilterBrand(e.target.value)}
          className="w-full max-w-xs px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-slate-500"
        >
          <option value="all">Tous</option>
          {filterBrands.filter(b => b !== 'all').map(brand => (
            <option key={brand} value={brand}>
              {BRAND_NAMES[brand]}
            </option>
          ))}
        </select>
      </div>

      {/* Liste des machines */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMachines.length === 0 ? (
          <div className="col-span-full text-center py-12 text-slate-400">
            Aucune machine trouvée
          </div>
        ) : (
          filteredMachines.map((machine) => (
            <div
              key={machine.id}
              className="bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-700 hover:border-slate-600 hover:shadow-xl transition-all duration-200"
              style={{ borderLeft: `4px solid ${BRAND_COLORS[machine.brand]?.primary || '#6b7280'}` }}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {machine.name}
                  </h3>
                  <span
                    className="inline-block px-3 py-1 text-xs font-semibold rounded-full text-white"
                    style={{ backgroundColor: BRAND_COLORS[machine.brand]?.primary || '#6b7280' }}
                  >
                    {BRAND_NAMES[machine.brand]}
                  </span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(machine)}
                    className="p-2 text-blue-400 hover:text-blue-300 hover:bg-slate-700 rounded-lg transition-colors"
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(machine)}
                    className="p-2 text-red-400 hover:text-red-300 hover:bg-slate-700 rounded-lg transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              <div className="text-sm text-slate-300 space-y-1">
                <p>Statut: <span className="font-medium text-green-400">{machine.status}</span></p>
                <p>
                  Ajouté le: <span className="text-slate-400">{new Date(machine.createdAt).toLocaleDateString('fr-FR')}</span>
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      {isModalOpen && (
        <MachineModal
          machine={selectedMachine}
          onClose={() => setIsModalOpen(false)}
          onSave={(machineData) => {
            if (selectedMachine) {
              updateMachine(selectedMachine.id, machineData)
            } else {
              addMachine(machineData)
            }
            setIsModalOpen(false)
          }}
          availableBrands={availableBrands}
        />
      )}
    </div>
  )
}

export default Machines

