import { useSyncExternalStore } from 'react'
import { authSession } from '~/lib/auth-session'
import type { AuthUser } from '~/types/auth'

/** The signed-in user. `ready` is false until the saved session has been read from the device. */
export function useAuth(): { user: AuthUser | null, isAuthenticated: boolean, ready: boolean } {
  const { session, loaded } = useSyncExternalStore(authSession.subscribe, authSession.getSnapshot)

  return { user: session?.user ?? null, isAuthenticated: session !== null, ready: loaded }
}
