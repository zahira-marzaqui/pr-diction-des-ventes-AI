import { createContext, useContext, useState, useEffect } from 'react'
import { BRANDS } from '../constants/brands'
import { CLIENT_STATUS, PAYMENT_STATUS } from '../constants/status'

const DataContext = createContext()

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within DataProvider')
  }
  return context
}

// Données mockées pour le développement
const mockClients = [
  {
    id: 1,
    firstName: 'Jean',
    lastName: 'Dupont',
    email: 'jean.dupont@example.com',
    phone: '+33123456789',
    brand: BRANDS.MOOVUP,
    status: CLIENT_STATUS.CONFIRMED,
    paymentStatus: PAYMENT_STATUS.PAID,
    isActive: true,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: 2,
    firstName: 'Marie',
    lastName: 'Martin',
    email: 'marie.martin@example.com',
    phone: '+33987654321',
    brand: BRANDS.LADY_MOOVUP,
    status: CLIENT_STATUS.PENDING,
    paymentStatus: PAYMENT_STATUS.PENDING,
    isActive: true,
    createdAt: new Date('2024-02-20'),
  },
]

const mockMachines = [
  {
    id: 1,
    name: 'Tapis de course Pro',
    brand: BRANDS.MOOVUP,
    status: 'active',
    createdAt: new Date('2024-01-10'),
  },
  {
    id: 2,
    name: 'Vélo elliptique',
    brand: BRANDS.LADY_MOOVUP,
    status: 'active',
    createdAt: new Date('2024-01-12'),
  },
  {
    id: 3,
    name: 'Machine à poids',
    brand: BRANDS.COMMUN,
    status: 'active',
    createdAt: new Date('2024-01-08'),
  },
]

export const DataProvider = ({ children }) => {
  const [clients, setClients] = useState([])
  const [machines, setMachines] = useState([])

  useEffect(() => {
    // Charger depuis localStorage ou utiliser les données mockées
    const savedClients = localStorage.getItem('moovup_clients')
    const savedMachines = localStorage.getItem('moovup_machines')

    if (savedClients) {
      setClients(JSON.parse(savedClients).map(c => ({
        ...c,
        createdAt: new Date(c.createdAt),
      })))
    } else {
      setClients(mockClients)
      localStorage.setItem('moovup_clients', JSON.stringify(mockClients))
    }

    if (savedMachines) {
      setMachines(JSON.parse(savedMachines).map(m => ({
        ...m,
        createdAt: new Date(m.createdAt),
      })))
    } else {
      setMachines(mockMachines)
      localStorage.setItem('moovup_machines', JSON.stringify(mockMachines))
    }
  }, [])

  const addClient = (clientData) => {
    const newClient = {
      ...clientData,
      id: Date.now(),
      createdAt: new Date(),
      isActive: true,
    }
    const updatedClients = [...clients, newClient]
    setClients(updatedClients)
    localStorage.setItem('moovup_clients', JSON.stringify(updatedClients))
    return newClient
  }

  const updateClient = (id, updates) => {
    const updatedClients = clients.map(client =>
      client.id === id ? { ...client, ...updates } : client
    )
    setClients(updatedClients)
    localStorage.setItem('moovup_clients', JSON.stringify(updatedClients))
  }

  const deleteClient = (id) => {
    // Soft delete
    updateClient(id, { isActive: false })
  }

  const addMachine = (machineData) => {
    const newMachine = {
      ...machineData,
      id: Date.now(),
      status: 'active',
      createdAt: new Date(),
    }
    const updatedMachines = [...machines, newMachine]
    setMachines(updatedMachines)
    localStorage.setItem('moovup_machines', JSON.stringify(updatedMachines))
    return newMachine
  }

  const updateMachine = (id, updates) => {
    const updatedMachines = machines.map(machine =>
      machine.id === id ? { ...machine, ...updates } : machine
    )
    setMachines(updatedMachines)
    localStorage.setItem('moovup_machines', JSON.stringify(updatedMachines))
  }

  const deleteMachine = (id) => {
    const updatedMachines = machines.filter(machine => machine.id !== id)
    setMachines(updatedMachines)
    localStorage.setItem('moovup_machines', JSON.stringify(updatedMachines))
  }

  const value = {
    clients,
    machines,
    addClient,
    updateClient,
    deleteClient,
    addMachine,
    updateMachine,
    deleteMachine,
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}


