export const API_BASE_URL = 'http://localhost:3000';
export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    refresh: '/auth/refresh',
    logout: '/auth/logout',
  },
  users: '/users',
  employees: '/employees',
  departments: '/departments',
  projects: '/projects',
  tasks: '/tasks',
  attendance: '/attendance',
  leaves: '/leaves',
  notifications: '/notifications',
  auditLogs: '/auditLogs',
  roles: '/roles',
  permissions: '/permissions',
} as const;

export const STORAGE_KEYS = {
  accessToken: 'ewmp_access_token',
  refreshToken: 'ewmp_refresh_token',
  user: 'ewmp_user',
  theme: 'ewmp_theme',
  locale: 'ewmp_locale',
} as const;

export const DEFAULT_PAGE_SIZE = 25;
