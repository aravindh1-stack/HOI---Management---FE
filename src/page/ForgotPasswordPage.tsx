import '../App.css'

type ForgotPasswordPageProps = {
  onBackToLogin: () => void
}

function ForgotPasswordPage({ onBackToLogin }: ForgotPasswordPageProps) {
  return (
    <div className="forgot-page">
      <div className="overlay" />

      <header className="top-bar">
        <div className="top-left-logo">
          <img src="/clg-logo.png" alt="Sri Shanmugha Educational Institutions" />
        </div>
        <div className="top-right-logo">
          <img src="/aakam-logo.png" alt="aakam 360" />
        </div>
      </header>

      <main className="forgot-main">
        <div className="forgot-glass-card">
          <h2 className="forgot-title">Forgot Password</h2>
          <p className="forgot-subtitle">Enter your college email to receive reset instructions</p>

          <label className="forgot-field-label" htmlFor="collegeEmail">
            College Mail
          </label>
          <input
            id="collegeEmail"
            type="email"
            name="email"
            className="forgot-input"
            placeholder="yourname@sris.shanmugha.edu.in"
          />

          <button type="button" className="forgot-submit-btn">
            Send Reset Link
          </button>

          <button type="button" className="forgot-back-btn" onClick={onBackToLogin}>
            Back to Login
          </button>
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

export default ForgotPasswordPage
