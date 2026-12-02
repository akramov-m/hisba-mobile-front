import type { RegistrationResponse } from './auth'

export interface RegisterFormState extends Record<string, string> {
  fullName: string
  email: string
  password: string
}

export interface RegisterFormProps {
  initialEmail: string
  onSent: (registration: RegistrationResponse) => void
}

export interface RegisterVerifyState extends Record<string, string> {
  code: string
}

export interface RegisterVerifyProps {
  registration: RegistrationResponse
  onVerified: () => void
  onResent: (registration: RegistrationResponse) => void
  onBack: () => void
}
