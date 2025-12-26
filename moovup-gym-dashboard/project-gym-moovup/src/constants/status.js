export const CLIENT_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  REJECTED: 'rejected',
}

export const CLIENT_STATUS_NAMES = {
  [CLIENT_STATUS.PENDING]: 'En attente',
  [CLIENT_STATUS.CONFIRMED]: 'Confirmé',
  [CLIENT_STATUS.REJECTED]: 'Rejeté',
}

export const PAYMENT_STATUS = {
  PAID: 'paid',
  UNPAID: 'unpaid',
  PENDING: 'pending',
}

export const PAYMENT_STATUS_NAMES = {
  [PAYMENT_STATUS.PAID]: 'Payé',
  [PAYMENT_STATUS.UNPAID]: 'Non payé',
  [PAYMENT_STATUS.PENDING]: 'En attente',
}


