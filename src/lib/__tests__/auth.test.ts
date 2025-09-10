/**
 * @file Tests for authentication utility functions
 * @description Unit tests covering email validation, password validation, and username validation
 */

import {
  validateUCNEmail,
  validateUsername,
  getEmailError,
  getPasswordError,
  getUsernameError,
} from '../auth'
import { VALIDATION_RULES, ERROR_MESSAGES } from '../constants'

describe('Authentication Utilities', () => {
  describe('validateUCNEmail', () => {
    it('should accept valid UCN email addresses', () => {
      expect(validateUCNEmail('student@alumnos.ucn.cl')).toBe(true)
      expect(validateUCNEmail('test.user@alumnos.ucn.cl')).toBe(true)
      expect(validateUCNEmail('user123@alumnos.ucn.cl')).toBe(true)
    })

    it('should reject invalid email domains', () => {
      expect(validateUCNEmail('user@gmail.com')).toBe(false)
      expect(validateUCNEmail('user@ucn.cl')).toBe(false)
      expect(validateUCNEmail('user@estudiantes.ucn.cl')).toBe(false)
    })

    it('should be case insensitive', () => {
      expect(validateUCNEmail('User@ALUMNOS.UCN.CL')).toBe(true)
      expect(validateUCNEmail('USER@alumnos.ucn.cl')).toBe(true)
    })

    it('should reject empty or invalid input', () => {
      expect(validateUCNEmail('')).toBe(false)
      expect(validateUCNEmail('invalid-email')).toBe(false)
    })
  })

  describe('validateUsername', () => {
    it('should accept valid usernames', () => {
      expect(validateUsername('validuser')).toBe(true)
      expect(validateUsername('user123')).toBe(true)
      expect(validateUsername('test_user')).toBe(true)
      expect(validateUsername('a'.repeat(20))).toBe(true) // max length
    })

    it('should reject usernames that are too short', () => {
      expect(validateUsername('ab')).toBe(false)
      expect(validateUsername('a')).toBe(false)
    })

    it('should reject usernames that are too long', () => {
      expect(validateUsername('a'.repeat(21))).toBe(false)
    })

    it('should reject usernames with invalid characters', () => {
      expect(validateUsername('user-name')).toBe(false)
      expect(validateUsername('user.name')).toBe(false)
      expect(validateUsername('user name')).toBe(false)
      expect(validateUsername('user@name')).toBe(false)
      expect(validateUsername('userñame')).toBe(false)
    })

    it('should reject reserved usernames', () => {
      VALIDATION_RULES.username.reservedNames.forEach(reserved => {
        expect(validateUsername(reserved)).toBe(false)
        expect(validateUsername(reserved.toUpperCase())).toBe(false)
      })
    })
  })

  describe('getEmailError', () => {
    it('should return null for valid UCN emails', () => {
      expect(getEmailError('test@alumnos.ucn.cl')).toBeNull()
    })

    it('should return error for empty email', () => {
      expect(getEmailError('')).toBe('Email es requerido')
    })

    it('should return error for invalid email format', () => {
      expect(getEmailError('invalid-email')).toBe('Email inválido')
    })

    it('should return error for non-UCN domain', () => {
      expect(getEmailError('test@gmail.com')).toBe(ERROR_MESSAGES.auth.invalidDomain)
    })
  })

  describe('getPasswordError', () => {
    it('should return null for valid passwords', () => {
      expect(getPasswordError('validpassword123')).toBeNull()
      expect(getPasswordError('a'.repeat(VALIDATION_RULES.password.minLength))).toBeNull()
    })

    it('should return error for empty password', () => {
      expect(getPasswordError('')).toBe('Contraseña es requerida')
    })

    it('should return error for short passwords', () => {
      const shortPassword = 'a'.repeat(VALIDATION_RULES.password.minLength - 1)
      expect(getPasswordError(shortPassword)).toBe(ERROR_MESSAGES.auth.weakPassword)
    })

    it('should return error for long passwords', () => {
      const longPassword = 'a'.repeat(VALIDATION_RULES.password.maxLength + 1)
      expect(getPasswordError(longPassword)).toBe('Contraseña demasiado larga')
    })
  })

  describe('getUsernameError', () => {
    it('should return null for valid usernames', () => {
      expect(getUsernameError('validuser123')).toBeNull()
      expect(getUsernameError('test_user')).toBeNull()
    })

    it('should return error for empty username', () => {
      expect(getUsernameError('')).toBe(ERROR_MESSAGES.profile.usernameRequired)
    })

    it('should return error for short username', () => {
      expect(getUsernameError('ab')).toBe(ERROR_MESSAGES.profile.usernameTooShort)
    })

    it('should return error for long username', () => {
      const longUsername = 'a'.repeat(VALIDATION_RULES.username.maxLength + 1)
      expect(getUsernameError(longUsername)).toBe(ERROR_MESSAGES.profile.usernameTooLong)
    })

    it('should return error for invalid characters', () => {
      expect(getUsernameError('user-name')).toBe(ERROR_MESSAGES.profile.usernameInvalid)
      expect(getUsernameError('user name')).toBe(ERROR_MESSAGES.profile.usernameInvalid)
    })

    it('should return error for reserved names', () => {
      expect(getUsernameError('admin')).toBe('Este username está reservado')
      expect(getUsernameError('SYSTEM')).toBe('Este username está reservado')
    })
  })
})