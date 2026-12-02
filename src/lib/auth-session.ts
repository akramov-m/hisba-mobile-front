import { ACCESS_TOKEN_EXPIRY_MARGIN_MS } from '~/constants/common/auth'
import { AUTH_SESSION_STORAGE_KEY } from '~/constants/common/storage'
import type { AuthSession, AuthSessionSnapshot, AuthTokenResponse } from '~/types/auth'
import { storage } from './storage'

/**
 * The signed-in session, kept in memory and in SecureStore.
 * A plain store (not React state) because the axios interceptor reads it outside React;
 * components read it through useAuth().
 */
let snapshot: AuthSessionSnapshot = { session: null, loaded: false }
let loading: Promise<void> | null = null
const listeners = new Set<() => void>()

function publish(next: AuthSessionSnapshot) {
  snapshot = next
  listeners.forEach(listener => listener())
}

function isUsable(value: AuthSession | null): value is AuthSession {
  return Boolean(value?.refreshToken) && new Date(value?.refreshTokenExpiresAt ?? 0).getTime() > Date.now()
}

async function readStored(): Promise<AuthSession | null> {
  const raw = await storage.get(AUTH_SESSION_STORAGE_KEY)
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as AuthSession
    return isUsable(parsed) ? parsed : null
  }
  catch {
    return null
  }
}

export const authSession = {
  /** Reads the saved session once; every later call returns the same promise */
  load(): Promise<void> {
    loading ??= readStored().then(session => publish({ session, loaded: true }))
    return loading
  },

  async set(response: AuthTokenResponse): Promise<void> {
    const session: AuthSession = {
      accessToken: response.accessToken,
      accessTokenExpiresAt: response.accessTokenExpiresAt,
      refreshToken: response.refreshToken,
      refreshTokenExpiresAt: response.refreshTokenExpiresAt,
      user: response.user,
    }
    publish({ session, loaded: true })
    await storage.set(AUTH_SESSION_STORAGE_KEY, JSON.stringify(session))
  },

  async clear(): Promise<void> {
    publish({ session: null, loaded: true })
    await storage.remove(AUTH_SESSION_STORAGE_KEY)
  },

  /** A still-valid access token, or null (expired or signed out) */
  accessToken(): string | null {
    const current = snapshot.session
    if (!current) return null
    const expiresAt = new Date(current.accessTokenExpiresAt).getTime() - ACCESS_TOKEN_EXPIRY_MARGIN_MS
    return Date.now() < expiresAt ? current.accessToken : null
  },

  refreshToken(): string | null {
    return snapshot.session?.refreshToken ?? null
  },

  getSnapshot(): AuthSessionSnapshot {
    return snapshot
  },

  subscribe(listener: () => void): () => void {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
}
