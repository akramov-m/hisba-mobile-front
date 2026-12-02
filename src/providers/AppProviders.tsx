import { QueryClientProvider } from '@tanstack/react-query'
import { useEffect, type ReactNode } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { authSession } from '~/lib/auth-session'
import { queryClient } from '~/lib/query-client'
import { LocaleProvider } from './LocaleProvider'
import { ThemeProvider } from './ThemeProvider'

/** Every app-wide provider, in one place. Used only by src/app/_layout.tsx */
export function AppProviders({ children }: { children: ReactNode }) {
  useEffect(() => {
    authSession.load()
  }, [])

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <LocaleProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </LocaleProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  )
}
