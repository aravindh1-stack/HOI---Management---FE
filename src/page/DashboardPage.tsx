import { useState } from 'react'
import '../App.css'

type DashboardPageProps = {
  onLogout: () => void
}

type ChatMessage = {
  from: 'user' | 'bot'
  text: string
}

function DashboardPage({ onLogout }: DashboardPageProps) {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isSending, setIsSending] = useState(false)

  // Call n8n webhook through Vite dev proxy
  const n8nWebhookURL = '/api/chatbot'

  const handleSend = async () => {
    const trimmed = input.trim()
    if (!trimmed || isSending) return

    const userMessage: ChatMessage = { from: 'user', text: trimmed }
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsSending(true)

    try {
      const res = await fetch(n8nWebhookURL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: trimmed }),
      })

      if (!res.ok) {
        throw new Error(`HTTP Error: ${res.status}`)
      }

      let replyText = 'No reply received. (Empty response from server)'
      const rawText = await res.text()

      if (rawText) {
        try {
          const data = JSON.parse(rawText)
          replyText =
            typeof (data as any).reply === 'string'
              ? (data as any).reply
              : 'No reply received. (Check n8n Respond to Webhook node)'
        } catch (_parseError) {
          // plain text body – show it directly
          replyText = rawText
        }
      }

      setMessages((prev) => [...prev, { from: 'bot', text: replyText }])
    } catch (error) {
      console.error('Chatbot connection failed:', error)
      setMessages((prev) => [
        ...prev,
        { from: 'bot', text: 'Sorry, something went wrong while contacting the server.' },
      ])
    } finally {
      setIsSending(false)
    }
  }

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSend()
    }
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

      <main className="chatbot-main">
        <div className="chatbot-hero">
          <h1 className="chatbot-title">Step into Sri Shanmugha</h1>

          <div className="chatbot-messages">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={
                  m.from === 'user' ? 'chatbot-msg chatbot-msg-user' : 'chatbot-msg chatbot-msg-bot'
                }
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="chatbot-input-row">
            <input
              className="chatbot-input"
              type="text"
              placeholder="How can I help you?"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button
              className="chatbot-send-btn"
              type="button"
              onClick={handleSend}
              disabled={isSending}
            >
              ➤
            </button>
          </div>

          <button className="chatbot-logout" type="button" onClick={onLogout}>
            Logout
          </button>
        </div>
      </main>
    </div>
  )
}

export default DashboardPage