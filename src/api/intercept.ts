import { isAxiosError, type AxiosError, type AxiosInstance, type InternalAxiosRequestConfig } from 'axios'
import { authSession } from '~/lib/auth-session'
import type { AuthTokenResponse } from '~/types/auth'
import { authApi } from './auth.api'

/** All token handling lives in this file: Bearer header, refresh before expiry, one retry after a 401. */

interface RetriableRequestConfig extends InternalAxiosRequestConfig {
  authRetried?: boolean
}

const UNAUTHORIZED = 401

let pendingRefresh: Promise<string | null> | null = null

async function requestNewAccessToken(): Promise<string | null> {
  const refreshToken = authSession.refreshToken()
  if (!refreshToken) return null
  try {
    const { data } = await authApi.post<AuthTokenResponse>('/auth/refresh', { refreshToken })
    await authSession.set(data)
    return data.accessToken
  }
  catch (error) {
    // The server rejected the refresh token → sign out. No answer (offline) → keep the session for later.
    if (isAxiosError(error) && error.response) {
      await authSession.clear()
    }
    return null
  }
}

/** Parallel requests share one refresh call (the refresh token is rotated, a second call would fail) */
function refreshAccessToken(): Promise<string | null> {
  pendingRefresh ??= requestNewAccessToken().finally(() => {
    pendingRefresh = null
  })
  return pendingRefresh
}

export function intercept(instance: AxiosInstance): AxiosInstance {
  instance.interceptors.request.use(async (config) => {
    await authSession.load()
    let token = authSession.accessToken()
    if (!token && authSession.refreshToken()) {
      token = await refreshAccessToken()
    }
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  instance.interceptors.response.use(undefined, async (error: AxiosError) => {
    const config = error.config as RetriableRequestConfig | undefined
    const canRetry = config && !config.authRetried && config.headers.Authorization && error.response?.status === UNAUTHORIZED
    if (!canRetry) {
      throw error
    }
    config.authRetried = true
    const token = await refreshAccessToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    else {
      config.headers.delete('Authorization')
    }
    return instance(config)
  })

  return instance
}
