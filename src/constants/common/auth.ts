import type { UserRole } from '~/types/auth'

/** Refresh the access token this long before it expires */
export const ACCESS_TOKEN_EXPIRY_MARGIN_MS = 30_000

export const LOGIN_PATH = '/login'

export const REGISTER_PATH = '/register'

export const PASSWORD_MIN_LENGTH = 8

export const PASSWORD_MAX_LENGTH = 72

export const EMAIL_MAX_LENGTH = 254

export const FULL_NAME_MAX_LENGTH = 255

export const VERIFICATION_CODE_LENGTH = 6

export const USER_ROLES: Record<UserRole, { labelKey: string }> = {
  CITIZEN: { labelKey: 'roles.citizen' },
  EMPLOYEE: { labelKey: 'roles.employee' },
  ADMIN: { labelKey: 'roles.admin' },
}

/** Who may open the fake discounts section (hisba-main: /api/fake-discounts/** is EMPLOYEE or ADMIN) */
export const FAKE_DISCOUNT_ROLES: UserRole[] = ['EMPLOYEE', 'ADMIN']
