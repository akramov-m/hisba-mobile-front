import type { AuthUser, UserRole } from '~/types/auth'

/** true when the user is signed in with one of the roles */
export function hasRole(user: AuthUser | null, roles: UserRole[]): boolean {
  return user !== null && roles.includes(user.role)
}
