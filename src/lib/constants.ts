// App Configuration
export const APP_CONFIG = {
  name: 'Ucenin',
  description: 'Plataforma de chat para estudiantes UCN',
  version: '1.0.0',
  domain: 'alumnos.ucn.cl',
  supportEmail: 'soporte@ucenin.cl',
  githubUrl: 'https://github.com/ucenin/chat'
} as const

// Validation Rules
export const VALIDATION_RULES = {
  email: {
    required: true,
    domain: '@alumnos.ucn.cl'
  },
  password: {
    minLength: 6,
    maxLength: 128
  },
  username: {
    minLength: 3,
    maxLength: 20,
    pattern: /^[a-z0-9_]+$/,
    reservedNames: ['admin', 'system', 'ucenin', 'test', 'user'] as readonly string[]
  },
  message: {
    maxLength: 500
  }
} as const

// UI Constants
export const UI_CONSTANTS = {
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px'
  },
  colors: {
    primary: '#4f46e5',
    secondary: '#10b981',
    danger: '#ef4444',
    warning: '#f59e0b',
    info: '#3b82f6'
  },
  animations: {
    fast: '150ms',
    normal: '300ms',
    slow: '500ms'
  }
} as const

// Route Configuration
export const ROUTES = {
  public: ['/', '/auth'],
  protected: ['/chat', '/profile', '/dashboard'],
  admin: ['/admin'],
  dev: ['/debug', '/test-auth', '/test-chat']
} as const

// Error Messages
export const ERROR_MESSAGES = {
  auth: {
    invalidCredentials: 'Credenciales inválidas',
    emailNotConfirmed: 'Debes confirmar tu correo electrónico',
    invalidDomain: 'Solo se permiten correos @alumnos.ucn.cl',
    userExists: 'Este correo ya está registrado',
    weakPassword: 'La contraseña debe tener al menos 6 caracteres',
    userNotFound: 'Usuario no encontrado'
  },
  profile: {
    usernameRequired: 'El username es requerido',
    usernameTaken: 'Este username ya está en uso',
    usernameInvalid: 'Username debe contener solo letras, números y guiones bajos',
    usernameTooShort: 'Username debe tener al menos 3 caracteres',
    usernameTooLong: 'Username no puede tener más de 20 caracteres'
  },
  chat: {
    messageRequired: 'El mensaje no puede estar vacío',
    messageTooLong: 'El mensaje es demasiado largo',
    sendFailed: 'Error al enviar el mensaje',
    loadFailed: 'Error al cargar los mensajes'
  },
  network: {
    offline: 'Sin conexión a internet',
    timeout: 'La petición tardó demasiado tiempo',
    serverError: 'Error del servidor. Intenta de nuevo más tarde.'
  }
} as const

// Success Messages
export const SUCCESS_MESSAGES = {
  auth: {
    signupSuccess: '¡Registro exitoso! Revisa tu correo para confirmar tu cuenta.',
    loginSuccess: '¡Bienvenido de vuelta!',
    logoutSuccess: 'Sesión cerrada exitosamente'
  },
  profile: {
    created: '¡Perfil creado exitosamente!',
    updated: '¡Perfil actualizado exitosamente!'
  },
  chat: {
    messageSent: 'Mensaje enviado',
    connected: 'Conectado al chat'
  }
} as const

// API Endpoints (if needed for external APIs)
export const API_ENDPOINTS = {
  supabase: {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL!,
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  }
} as const