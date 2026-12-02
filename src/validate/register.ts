import { z } from 'zod'
import {
  EMAIL_MAX_LENGTH,
  FULL_NAME_MAX_LENGTH,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  VERIFICATION_CODE_LENGTH,
} from '~/constants/common/auth'
import type { Translate } from '~/types/common'

/** The backend limit (72) is in bytes (bcrypt), so count UTF-8 bytes, not characters */
function utf8Length(value: string): number {
  let bytes = 0
  for (const char of value) {
    const code = char.codePointAt(0) ?? 0
    bytes += code < 0x80 ? 1 : code < 0x800 ? 2 : code < 0x10000 ? 3 : 4
  }
  return bytes
}

const CODE_PATTERN = new RegExp(`^\\d{${VERIFICATION_CODE_LENGTH}}$`)

export function createRegisterSchema(t: Translate) {
  return z.object({
    fullName: z.string()
      .trim()
      .min(1, t('validation.required'))
      .max(FULL_NAME_MAX_LENGTH, t('validation.tooLong')),
    email: z.string()
      .trim()
      .min(1, t('validation.required'))
      .max(EMAIL_MAX_LENGTH, t('validation.tooLong'))
      .pipe(z.email(t('validation.email'))),
    password: z.string()
      .min(PASSWORD_MIN_LENGTH, t('validation.passwordLength'))
      .refine(value => utf8Length(value) <= PASSWORD_MAX_LENGTH, t('validation.passwordLength')),
  })
}

export function createVerifySchema(t: Translate) {
  return z.object({
    code: z.string().regex(CODE_PATTERN, t('validation.code')),
  })
}
