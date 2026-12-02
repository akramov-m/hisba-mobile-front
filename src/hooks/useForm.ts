import { useState } from 'react'
import type { z } from 'zod'
import type { FormErrors } from '~/types/common'

/**
 * Small form state + zod validation (web: BaseForm with :schema).
 * A field error is cleared as soon as the user edits that field.
 */
export function useForm<T extends Record<string, string>>(initial: T) {
  const [values, setValues] = useState<T>(initial)
  const [errors, setErrors] = useState<FormErrors<T>>({})

  function setValue(name: keyof T, value: string) {
    setValues(current => ({ ...current, [name]: value }))
    setErrors(current => ({ ...current, [name]: undefined }))
  }

  /**
   * Validates with the schema; calls onValid with the parsed (trimmed) data, or shows the first error per field.
   * Pass `input` when the newest value is not in state yet (e.g. right inside an onChange).
   */
  function validate<Output>(schema: z.ZodType<Output>, onValid: (data: Output) => void, input: T = values) {
    const result = schema.safeParse(input)
    if (!result.success) {
      const next: FormErrors<T> = {}
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof T | undefined
        if (field !== undefined && !next[field]) next[field] = issue.message
      }
      setErrors(next)
      return
    }
    setErrors({})
    onValid(result.data)
  }

  return { values, errors, setValue, validate }
}
