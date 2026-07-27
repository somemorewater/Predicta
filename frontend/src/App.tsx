import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useEffect } from 'react'
import { AppRoutes } from './routes/AppRoutes'
import { SolanaProvider } from './providers/SolanaProvider'
import { useUIStore } from './store/uiStore'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
})

function ThemeSync() {
  const theme = useUIStore((s) => s.theme)
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])
  return null
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SolanaProvider>
        <BrowserRouter>
          <ThemeSync />
          <AppRoutes />
        </BrowserRouter>
      </SolanaProvider>
    </QueryClientProvider>
  )
}
