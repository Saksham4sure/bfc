import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import api from '../services/api'

const AuthContext = createContext(null)

const REMOTE_API_ENABLED = Boolean(import.meta.env.VITE_API_BASE_URL)
const ENV_ADMIN_USERNAME = import.meta.env.VITE_ADMIN_USERNAME || ''
const ENV_ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || ''
const TOKEN_STORAGE_KEY = 'bfc_token'

async function deriveSessionSignature(username, password) {
  const payload = `bfc-admin:${username}:${password}`
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(payload)
    const digest = await window.crypto.subtle.digest('SHA-256', encoded)
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')
  }
  // Fallback deterministic digest if SubtleCrypto is unavailable on insecure origin
  let hash = 2166136261
  for (let i = 0; i < payload.length; i++) {
    hash ^= payload.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return `bfc-${(hash >>> 0).toString(16)}`
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY))
  const [loading, setLoading] = useState(true)

  const logout = useCallback(() => {
    setUser(null)
    setToken(null)
    localStorage.removeItem(TOKEN_STORAGE_KEY)
  }, [])

  useEffect(() => {
    let isMounted = true

    async function loadUser() {
      if (!token) {
        if (isMounted) setLoading(false)
        return
      }

      if (REMOTE_API_ENABLED) {
        try {
          const response = await api.get('/auth/me')
          const resolvedUser = response?.data?.user || response?.user || null
          if (!resolvedUser) throw new Error('Invalid session')
          if (isMounted) setUser(resolvedUser)
        } catch {
          if (isMounted) logout()
        } finally {
          if (isMounted) setLoading(false)
        }
        return
      }

      // Standalone env-configured admin validation
      try {
        if (!ENV_ADMIN_USERNAME || !ENV_ADMIN_PASSWORD) {
          throw new Error('Admin credentials not configured')
        }
        const expectedToken = await deriveSessionSignature(
          ENV_ADMIN_USERNAME,
          ENV_ADMIN_PASSWORD
        )
        if (token !== expectedToken) {
          throw new Error('Invalid or expired session')
        }
        if (isMounted) {
          setUser({
            id: 'env-admin',
            username: ENV_ADMIN_USERNAME,
            name: 'Administrator',
            role: 'SUPER_ADMIN',
          })
        }
      } catch {
        if (isMounted) logout()
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadUser()
    return () => {
      isMounted = false
    }
  }, [token, logout])

  const login = async (username, password) => {
    const trimmedUsername = String(username || '').trim()

    if (!trimmedUsername || !password) {
      throw new Error('Username and password are required.')
    }

    if (REMOTE_API_ENABLED) {
      const response = await api.post('/auth/login', {
        username: trimmedUsername,
        password,
      })
      const payload = response?.data || response
      const authToken = payload?.token
      const userData = payload?.user

      if (!authToken || !userData) {
        throw new Error('Authentication failed.')
      }

      localStorage.setItem(TOKEN_STORAGE_KEY, authToken)
      setToken(authToken)
      setUser(userData)
      return userData
    }

    if (!ENV_ADMIN_USERNAME || !ENV_ADMIN_PASSWORD) {
      throw new Error('Admin credentials are not configured in the environment file.')
    }

    if (trimmedUsername !== ENV_ADMIN_USERNAME || password !== ENV_ADMIN_PASSWORD) {
      throw new Error('Invalid username or password.')
    }

    const sessionToken = await deriveSessionSignature(ENV_ADMIN_USERNAME, ENV_ADMIN_PASSWORD)
    const adminUser = {
      id: 'env-admin',
      username: ENV_ADMIN_USERNAME,
      name: 'Administrator',
      role: 'SUPER_ADMIN',
    }

    localStorage.setItem(TOKEN_STORAGE_KEY, sessionToken)
    setToken(sessionToken)
    setUser(adminUser)
    return adminUser
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
