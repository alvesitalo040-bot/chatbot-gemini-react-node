import { useState } from 'react'
import axios from 'axios'

function App() {
  const [messages, setMessages] = useState([])
  const [input, setinput] = useState('')
  const [loading, setloading] = useState(false)

  const sendMessage = async () => {
    if (!input.trim()) return

    const userMessage = { sender: 'user', text: input }

    setMessages((prev) => [...prev, userMessage])
    setinput('')
    setloading(true)

    try {
      const response = await axios.post('http://localhost:3000/chat', {
        message: userMessage.text
      })

      const botMessage = {
        sender: 'bot',
        text: response.data.reply || 'Sem resposta da IA'
      }

      setMessages((prev) => [...prev, botMessage])
    } catch (error) {
      console.error(error)
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: 'Erro ao se conectar com a IA' }
      ])
    } finally {
      setloading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') sendMessage()
  }

  return (
    <>
      <div>
        <h1>Chat da TipsCode com I.A</h1>

        <div>
          {messages.map((msg, i) => (
            <div key={i}>
              <p>
                {msg.sender === 'user' ? 'Você: ' : 'I.A: '}
                {msg.text}
              </p>
            </div>
          ))}

          {loading && <div>Digitando...</div>}
        </div>

        <input
          type="text"
          placeholder="Digite sua pergunta"
          value={input}
          onChange={(e) => setinput(e.target.value)}
          onKeyDown={handleKeyPress}
        />

        <button onClick={sendMessage}>enviar</button>
      </div>
    </>
  )
}

export default App