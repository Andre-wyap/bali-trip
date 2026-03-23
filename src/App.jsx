import './index.css'
import { AuthProvider, useAuth } from './context/AuthContext'
import LoginPage from './pages/LoginPage'
import AppShell from './pages/AppShell'

function AppRouter() {
  const { session } = useAuth()
  return session ? <AppShell /> : <LoginPage />
}

export default function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  )
}
