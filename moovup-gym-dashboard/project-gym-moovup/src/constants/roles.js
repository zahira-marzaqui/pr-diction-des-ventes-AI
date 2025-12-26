import { BRANDS } from './brands'

export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  MANAGER_LADY_MOOVUP: 'manager_lady_moovup',
  MANAGER_MOOVUP: 'manager_moovup',
  MANAGER_POWER_GYM: 'manager_power_gym',
}

export const ROLE_NAMES = {
  [ROLES.SUPER_ADMIN]: 'Super Admin',
  [ROLES.MANAGER_LADY_MOOVUP]: "Manager Lady Moov'Up",
  [ROLES.MANAGER_MOOVUP]: "Manager Moov'Up",
  [ROLES.MANAGER_POWER_GYM]: 'Manager Power Gym',
}

export const ROLE_BRAND_MAPPING = {
  [ROLES.MANAGER_LADY_MOOVUP]: BRANDS.LADY_MOOVUP,
  [ROLES.MANAGER_MOOVUP]: BRANDS.MOOVUP,
  [ROLES.MANAGER_POWER_GYM]: BRANDS.POWER_GYM,
  [ROLES.SUPER_ADMIN]: null, // Super admin a accès à tous
}


