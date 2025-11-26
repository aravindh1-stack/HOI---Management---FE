import { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import '../App.css';

export type ChatMessage = {
  from: 'user' | 'bot'
  text: string
}

export type ChatbotWidgetProps = {
  // Add any props here if needed in the future
}

function ChatbotWidget({}: ChatbotWidgetProps) {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isSending, setIsSending] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const messagesEndRef = useRef<HTMLDivElement | null>(null)
  const n8nWebhookURL = 'https://aravindh-stack.app.n8n.cloud/webhook/chatbot'

  const markdownComponents = {
    table: (props: React.HTMLAttributes<HTMLTableElement>) => (
      <div className="w-full overflow-x-auto">
        <table
          {...props}
          className="w-full text-left border-collapse border border-gray-300 rounded-lg overflow-hidden my-4 shadow-sm"
        />
      </div>
    ),
    thead: (props: React.HTMLAttributes<HTMLTableSectionElement>) => (
      <thead {...props} className="bg-gray-100 text-gray-700" />
    ),
    th: (props: React.ThHTMLAttributes<HTMLTableCellElement>) => (
      <th
        {...props}
        className="py-3 px-4 font-semibold border-b border-gray-300 text-sm"
      />
    ),
    td: (props: React.TdHTMLAttributes<HTMLTableCellElement>) => (
      <td
        {...props}
        className="py-3 px-4 border-b border-gray-200 text-sm text-gray-700"
      />
    ),
    tr: (props: React.HTMLAttributes<HTMLTableRowElement>) => (
      <tr
        {...props}
        className="hover:bg-gray-50 transition-colors"
      />
    ),
  }

  const handleSend = async () => {
    const trimmed = input.trim()
    if (!trimmed || isSending) return

    const userMessage: ChatMessage = { from: 'user', text: trimmed }
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsSending(true)
    setIsTyping(true)

    try {
      const res = await fetch(n8nWebhookURL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: trimmed,
          userType: 'management',
          context: 'web',
          source: 'widget',
        }),
      })

      let replyText = 'No reply received. (Empty response from server)'
      const rawText = await res.text()

      if (!res.ok) {
        try {
          const err = JSON.parse(rawText)
          if (err && typeof err === 'object' && (err as any).message) {
            replyText = (err as any).message as string
          } else {
            replyText = rawText || `HTTP Error: ${res.status}`
          }
        } catch {
          replyText = rawText || `HTTP Error: ${res.status}`
        }

        setIsTyping(false)
        setMessages((prev) => [...prev, { from: 'bot', text: replyText }])
        return
      }
      if (rawText) {
        try {
          const data = JSON.parse(rawText)

          if (data && typeof data === 'object' && !Array.isArray(data) && data.output) {
            replyText = data.output
          } else if (Array.isArray(data) && data[0]?.output) {
            replyText = data[0].output
          } else if (data && typeof data === 'object' && !Array.isArray(data) && data.reply) {
            replyText = data.reply
          } else {
            replyText = typeof data === 'string' ? data : JSON.stringify(data)
          }
        } catch (_parseError) {
          replyText = rawText
        }
      }

      setIsTyping(false)
      setMessages((prev) => [...prev, { from: 'bot', text: replyText }])
    } catch (error) {
      console.error('Chatbot connection failed:', error)
      setMessages((prev) => [
        ...prev,
        {
          from: 'bot',
          text: "I'm having trouble reaching the server right now. Please check your connection or try again in a moment.",
        },
      ])
      setIsTyping(false)
    } finally {
      setIsSending(false)
    }
  }

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' })
    }
  }, [messages])

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      <button
        type="button"
        className="chatbot-widget-toggle"
        onClick={() => setIsChatOpen((prev) => !prev)}
      >
        {isChatOpen ? '×' : 'Chatbot'}
      </button>

      {isChatOpen && (
        <div className="chatbot-widget-panel">
          <div className="chatbot-widget-header">
            <div className="chatbot-widget-heading">
              <span className="chatbot-widget-title">Step into Sri Shanmugha</span>
              <span className="chatbot-widget-subtitle">Ask anything about your institution.</span>
            </div>
            <button
              type="button"
              className="chatbot-header-btn"
              onClick={() => setIsFullscreen(true)}
            >
              ⤢
            </button>
          </div>

          {(messages.length > 0 || isTyping) && (
            <div className="chatbot-messages">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={
                    m.from === 'user'
                      ? 'chatbot-msg chatbot-msg-user'
                      : 'chatbot-msg chatbot-msg-bot'
                  }
                >
                  {m.from === 'bot' ? (
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={markdownComponents as any}
                    >
                      {m.text}
                    </ReactMarkdown>
                  ) : (
                    m.text
                  )}
                </div>
              ))}
              {isTyping && (
                <div className="chatbot-msg chatbot-msg-bot chatbot-typing">
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}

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
        </div>
      )}

      {isFullscreen && (
        <div className="chatbot-fullscreen-overlay">
          <div className="chatbot-fullscreen-panel">
            <header className="chatbot-fullscreen-header">
              <div className="chatbot-widget-heading">
                <span className="chatbot-widget-title">Step into Sri Shanmugha</span>
                <span className="chatbot-widget-subtitle">Ask anything about your institution.</span>
              </div>
              <div className="chatbot-fullscreen-actions">
                <button
                  type="button"
                  className="chatbot-header-btn"
                  onClick={() => setIsFullscreen(false)}
                >
                  ×
                </button>
              </div>
            </header>

            <div className="chatbot-fullscreen-body">
              {(messages.length > 0 || isTyping) && (
                <div className="chatbot-messages">
                  {messages.map((m, idx) => (
                    <div
                      key={idx}
                      className={
                        m.from === 'user'
                          ? 'chatbot-msg chatbot-msg-user'
                          : 'chatbot-msg chatbot-msg-bot'
                      }
                    >
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={markdownComponents as any}
                      >
                        {m.text}
                      </ReactMarkdown>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="chatbot-msg chatbot-msg-bot chatbot-typing">
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              )}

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
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default ChatbotWidget
