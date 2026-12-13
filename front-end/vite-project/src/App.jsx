import { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

function App() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  useEffect(() => {
    if (!loading) {
      inputRef.current?.focus()
    }
  }, [loading])

  const sendMessage = async () => {
    const cleanText = input.trim()
    if (!cleanText || loading) return

    const userMessage = { sender: 'user', text: cleanText }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const response = await axios.post(`${API_URL}/chat`, {
        message: cleanText,
      })

      const botMessage = {
        sender: 'bot',
        text: response.data.reply || 'Sem resposta da IA',
      }

      setMessages((prev) => [...prev, botMessage])
    } catch (error) {
      console.error(error)
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: 'Erro ao se conectar com a IA' },
      ])
    } finally {
      setLoading(false)
    }
  }

  const clearChat = () => {
    if (loading) return
    setMessages([])
    inputRef.current?.focus()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <main className="chat-page">
      <section className="chat-card" aria-label="Chatbot com Inteligência Artificial">
        <header className="chat-header">
          <div className="chat-title-group">
            <h1>Chat da TipsCode com I.A</h1>
            <span className="chat-subtitle">Responsivo • React + Node.js</span>
          </div>

          {messages.length > 0 && (
            <button
              type="button"
              className="clear-button"
              onClick={clearChat}
              disabled={loading}
            >
              Limpar
            </button>
          )}
        </header>

        <div className="chat-messages" role="log" aria-live="polite">
          {messages.length === 0 && !loading && (
            <p className="chat-empty">Envie uma mensagem para começar a conversa.</p>
          )}

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`message-row ${msg.sender === 'user' ? 'is-user' : 'is-bot'}`}
            >
              <div className="message-bubble">
                <span className="message-author">
                  {msg.sender === 'user' ? 'Você' : 'I.A'}
                </span>
                <p className="message-text">{msg.text}</p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="message-row is-bot">
              <div className="message-bubble is-loading">Digitando...</div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <form
          className="chat-input-bar"
          onSubmit={(e) => {
            e.preventDefault()
            sendMessage()
          }}
        >
          <input
            ref={inputRef}
            type="text"
            className="chat-input"
            placeholder="Digite sua pergunta..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />

          <button
            type="submit"
            className="chat-button"
            disabled={loading || !input.trim()}
          >
            Enviar
          </button>
        </form>
      </section>
    </main>
  )
}

export default App