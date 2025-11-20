import { useState } from 'react'
import '../App.css'

type LoginPageProps = {
  onForgotPassword: () => void
  onLoginSuccess: () => void
}

function LoginPage({ onForgotPassword, onLoginSuccess }: LoginPageProps) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = () => {
    setError('')
    onLoginSuccess()
  }

  return (
    <div className="login-page">
      <div className="overlay" />

      <header className="top-bar">
        <div className="top-left-logo">
          <img src="/clg-logo.png" alt="Sri Shanmugha Educational Institutions" />
        </div>
        <div className="top-right-logo">
          <img src="/aakam-logo.png" alt="aakam 360" />
        </div>
      </header>

      <main className="page-main">
        <div className="glass-card">
          <div className="logo-area">
            <h2 className="login-title">Unlock Access</h2>
            <p className="login-subtitle">Sign in with your institution credentials</p>

            <div className="field-block">
              <label className="field-label" htmlFor="username">
                Username
              </label>
              <div className="input-group">
                <input
                  id="username"
                  type="text"
                  name="username"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>

            <div className="field-block">
              <label className="field-label" htmlFor="password">
                Password
              </label>
              <div className="input-group">
                <input
                  id="password"
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="login-extra">
              <button type="button" className="forgot-text-btn" onClick={onForgotPassword}>
                Forgot Password ?
              </button>
              <label className="terms-row">
                <input type="checkbox" name="terms" />
                <span>I Agree to the Terms and Conditions</span>
              </label>
            </div>

            {error && <p style={{ color: 'red', marginTop: '8px' }}>{error}</p>}

            <button className="btn-login" type="button" onClick={handleLogin}>
              Unlock Access
            </button>
          </div>
        </div>
      </main>

      <div className="bottom-bar">
        <div className="bottom-bar-track">
          <img src="/college%20logos/engineering-logo.svg" alt="Engineering" />
          <img src="/college%20logos/pharmacy-logo.svg" alt="Pharmacy" />
          <img src="/college%20logos/nursing-logo.svg" alt="Nursing" />
          <img src="/college%20logos/medical-logo.svg" alt="Medical" />
          <img src="/college%20logos/ahs-logo.svg" alt="Allied Health" />
          <img src="/college%20logos/engineering-logo.svg" alt="Engineering" />
          <img src="/college%20logos/pharmacy-logo.svg" alt="Pharmacy" />
          <img src="/college%20logos/nursing-logo.svg" alt="Nursing" />
          <img src="/college%20logos/medical-logo.svg" alt="Medical" />
          <img src="/college%20logos/ahs-logo.svg" alt="Allied Health" />
          <img src="/college%20logos/engineering-logo.svg" alt="Engineering" />
          <img src="/college%20logos/pharmacy-logo.svg" alt="Pharmacy" />
          <img src="/college%20logos/nursing-logo.svg" alt="Nursing" />
          <img src="/college%20logos/medical-logo.svg" alt="Medical" />
          <img src="/college%20logos/ahs-logo.svg" alt="Allied Health" />
        </div>
      </div>
    </div>
  )
}

export default LoginPage
