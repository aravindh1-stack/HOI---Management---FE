import { useEffect, useState } from 'react'
import './App.css'
import LoginPage from './page/LoginPage'
import ForgotPasswordPage from './page/ForgotPasswordPage'
import DashboardPage from './page/DashboardPage'

function App() {
  const [showForgot, setShowForgot] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.localStorage.getItem('isLoggedIn') === 'true'
  })

  useEffect(() => {
    if (isLoggedIn) {
      window.localStorage.setItem('isLoggedIn', 'true')
    } else {
      window.localStorage.removeItem('isLoggedIn')
    }
  }, [isLoggedIn])

  if (isLoggedIn) {
    return (
      <DashboardPage
        onLogout={() => {
          setIsLoggedIn(false)
          window.localStorage.removeItem('isLoggedIn')
        }}
      />
    )
  }

  if (showForgot) {
    return <ForgotPasswordPage onBackToLogin={() => setShowForgot(false)} />
  }

  return (
    <LoginPage
      onForgotPassword={() => setShowForgot(true)}
      onLoginSuccess={() => setIsLoggedIn(true)}
    />
  )
}

export default App
