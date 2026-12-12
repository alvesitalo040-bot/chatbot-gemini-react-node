import { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const userMessage = { sender: 'user', text: input.trim() }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const response = await axios.post('http://localhost:3000/chat', {
        message: userMessage.text,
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

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <main className="chat-page">
      <section className="chat-card" aria-label="Chatbot com Inteligência Artificial">
        <header className="chat-header">
          <h1>Chat da TipsCode com I.A</h1>
        </header>

        <div className="chat-messages">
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

        <div className="chat-input-bar">
          <input
            type="text"
            className="chat-input"
            placeholder="Digite sua pergunta"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            disabled={loading}
          />

          <button
            type="button"
            className="chat-button"
            onClick={sendMessage}
            disabled={loading || !input.trim()}
          >
            enviar
          </button>
        </div>
      </section>
    </main>
  )
}

export default App