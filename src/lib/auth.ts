/**
 * @file Authentication utility functions
 * @description Provides validation and error handling for user authentication
 */

import { VALIDATION_RULES, ERROR_MESSAGES } from './constants'

/**
 * Validates if an email address belongs to the UCN domain
 * @param email - The email address to validate
 * @returns True if email ends with @alumnos.ucn.cl (case insensitive)
 * @example
 * validateUCNEmail('student@alumnos.ucn.cl') // returns true
 * validateUCNEmail('user@gmail.com') // returns false
 */
export const validateUCNEmail = (email: string): boolean => {
  return email.toLowerCase().endsWith(VALIDATION_RULES.email.domain)
}

/**
 * Validates a username according to platform rules
 * @param username - The username to validate
 * @returns True if username meets all validation criteria
 * @example
 * validateUsername('valid_user123') // returns true
 * validateUsername('admin') // returns false (reserved)
 * validateUsername('ab') // returns false (too short)
 */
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

/**
 * Validates email and returns appropriate error message
 * @param email - The email address to validate
 * @returns Error message in Spanish, or null if valid
 * @example
 * getEmailError('') // returns 'Email es requerido'
 * getEmailError('invalid') // returns 'Email inválido'
 * getEmailError('user@gmail.com') // returns 'Solo se permiten correos @alumnos.ucn.cl'
 * getEmailError('student@alumnos.ucn.cl') // returns null
 */
export const getEmailError = (email: string): string | null => {
  if (!email) return 'Email es requerido'
  if (!email.includes('@')) return 'Email inválido'
  if (!validateUCNEmail(email)) {
    return ERROR_MESSAGES.auth.invalidDomain
  }
  return null
}

/**
 * Validates password and returns appropriate error message
 * @param password - The password to validate
 * @returns Error message in Spanish, or null if valid
 * @example
 * getPasswordError('') // returns 'Contraseña es requerida'
 * getPasswordError('123') // returns 'La contraseña debe tener al menos 6 caracteres'
 * getPasswordError('validpass123') // returns null
 */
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

/**
 * Validates username and returns appropriate error message
 * @param username - The username to validate
 * @returns Error message in Spanish, or null if valid
 * @example
 * getUsernameError('') // returns 'El username es requerido'
 * getUsernameError('ab') // returns 'Username debe tener al menos 3 caracteres'
 * getUsernameError('admin') // returns 'Este username está reservado'
 * getUsernameError('valid_user') // returns null
 */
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