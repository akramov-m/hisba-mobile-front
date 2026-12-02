export interface LoginFormState extends Record<string, string> {
  email: string
  password: string
}

export interface LoginFormProps {
  onSuccess: () => void
}
