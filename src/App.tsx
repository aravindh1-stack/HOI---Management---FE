import { useState } from 'react'
import './App.css'
import LoginPage from './page/LoginPage'
import ForgotPasswordPage from './page/ForgotPasswordPage'
import DashboardPage from './page/DashboardPage'

function App() {
  const [showForgot, setShowForgot] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  if (isLoggedIn) {
    return <DashboardPage onLogout={() => setIsLoggedIn(false)} />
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
