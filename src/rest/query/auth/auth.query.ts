import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { authSession } from '~/lib/auth-session'
import { authService } from '~/rest/service/auth/auth.service'
import type {
  AuthTokenResponse,
  LoginRequest,
  RegisterRequest,
  RegistrationResponse,
  ResendCodeRequest,
  VerifyRegistrationRequest,
} from '~/types/auth'
import type { ApiError } from '~/types/common'

export function useAuthQuery() {
  const queryClient = useQueryClient()

  const useLoginMutation = () => useMutation<AuthTokenResponse, AxiosError<ApiError>, LoginRequest>({
    mutationFn: authService.login,
    onSuccess: response => authSession.set(response),
  })

  const useRegisterMutation = () => useMutation<RegistrationResponse, AxiosError<ApiError>, RegisterRequest>({
    mutationFn: authService.register,
  })

  const useResendCodeMutation = () => useMutation<RegistrationResponse, AxiosError<ApiError>, ResendCodeRequest>({
    mutationFn: authService.resendCode,
  })

  const useVerifyRegistrationMutation = () => useMutation<AuthTokenResponse, AxiosError<ApiError>, VerifyRegistrationRequest>({
    mutationFn: authService.verifyRegistration,
    onSuccess: response => authSession.set(response),
  })

  /**
   * Revokes the refresh token on the server; the local session is cleared even if that call fails.
   * Employee-only data (fake discounts) is dropped from the cache with it.
   */
  const useLogoutMutation = () => useMutation<void, AxiosError<ApiError>, void>({
    mutationFn: async () => {
      const refreshToken = authSession.refreshToken()
      if (refreshToken) await authService.logout({ refreshToken })
    },
    onSettled: () => {
      queryClient.removeQueries({ queryKey: ['fake-discount'] })
      return authSession.clear()
    },
  })

  return {
    useLoginMutation,
    useRegisterMutation,
    useResendCodeMutation,
    useVerifyRegistrationMutation,
    useLogoutMutation,
  }
}
