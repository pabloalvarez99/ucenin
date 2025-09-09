import { VALIDATION_RULES, ERROR_MESSAGES } from './constants'

export const validateUCNEmail = (email: string): boolean => {
  return email.toLowerCase().endsWith(VALIDATION_RULES.email.domain)
}

export const validateUsername = (username: string): boolean => {
  if (username.length < VALIDATION_RULES.username.minLength || 
      username.length > VALIDATION_RULES.username.maxLength) {
    return false
  }
  
  if (!VALIDATION_RULES.username.pattern.test(username)) {
    return false
  }
  
  if (VALIDATION_RULES.username.reservedNames.includes(username.toLowerCase())) {
    return false
  }
  
  return true
}

export const getEmailError = (email: string): string | null => {
  if (!email) return 'Email es requerido'
  if (!email.includes('@')) return 'Email inválido'
  if (!validateUCNEmail(email)) {
    return ERROR_MESSAGES.auth.invalidDomain
  }
  return null
}

export const getPasswordError = (password: string): string | null => {
  if (!password) return 'Contraseña es requerida'
  if (password.length < VALIDATION_RULES.password.minLength) {
    return ERROR_MESSAGES.auth.weakPassword
  }
  if (password.length > VALIDATION_RULES.password.maxLength) {
    return 'Contraseña demasiado larga'
  }
  return null
}

export const getUsernameError = (username: string): string | null => {
  if (!username) return ERROR_MESSAGES.profile.usernameRequired
  if (username.length < VALIDATION_RULES.username.minLength) {
    return ERROR_MESSAGES.profile.usernameTooShort
  }
  if (username.length > VALIDATION_RULES.username.maxLength) {
    return ERROR_MESSAGES.profile.usernameTooLong
  }
  if (!VALIDATION_RULES.username.pattern.test(username)) {
    return ERROR_MESSAGES.profile.usernameInvalid
  }
  if (VALIDATION_RULES.username.reservedNames.includes(username.toLowerCase())) {
    return 'Este username está reservado'
  }
  return null
}