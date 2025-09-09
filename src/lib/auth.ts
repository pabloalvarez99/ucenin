export const validateUCNEmail = (email: string): boolean => {
  return email.toLowerCase().endsWith('@alumnos.ucn.cl')
}

export const getEmailError = (email: string): string | null => {
  if (!email) return 'Email es requerido'
  if (!email.includes('@')) return 'Email inválido'
  if (!validateUCNEmail(email)) {
    return 'Solo se permiten correos @alumnos.ucn.cl'
  }
  return null
}

export const getPasswordError = (password: string): string | null => {
  if (!password) return 'Contraseña es requerida'
  if (password.length < 6) return 'Contraseña debe tener al menos 6 caracteres'
  return null
}