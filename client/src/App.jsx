import { useState, useRef, useEffect } from 'react'
import axios from 'axios'

// Helper function to format markdown-style text to HTML
const formatMessage = (text) => {
  return text
    // Bold: **text** -> <strong>text</strong>
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    // Italic: *text* -> <em>text</em>
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    // Line breaks
    .replace(/\n/g, '<br />')
}

function App() {
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      content: '🏥 Namaste! I am eSathi, your medical assistant from EUpchaar. I can help you with:\n\n• Booking appointments\n• Immediate first aid guidance\n• Medical and healthcare questions\n• Navigating the EUpchaar app\n\nHow can I assist you today?'
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setIsLoading(true)

    try {
      const response = await axios.post('/api/chat', { message: userMessage })
      setMessages(prev => [...prev, { role: 'bot', content: response.data.reply }])
    } catch (error) {
      console.error('Chat error:', error)
      setMessages(prev => [...prev, { 
        role: 'bot', 
        content: '⚠️ I apologize, but I\'m experiencing technical difficulties. Please try again in a moment or contact EUpchaar support if the issue persists.' 
      }])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const quickActions = [
    { icon: '📅', label: 'Book Appointment', query: 'How do I book an appointment?' },
    { icon: '🩹', label: 'First Aid', query: 'I need first aid guidance' },
    { icon: '💊', label: 'Medication Info', query: 'Tell me about medications' },
    { icon: '🏥', label: 'App Navigation', query: 'How do I use the EUpchaar app?' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-light to-blue-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-12 h-12 bg-medical-primary rounded-full flex items-center justify-center text-2xl">
            🏥
          </div>
          <div>
            <h1 className="text-2xl font-bold text-medical-dark">eSathi</h1>
            <p className="text-sm text-gray-600">EUpchaar Medical Assistant</p>
          </div>
          <div className="ml-auto">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Online
            </span>
          </div>
        </div>
      </header>

      {/* Chat Container */}
      <main className="flex-1 overflow-hidden flex flex-col max-w-4xl w-full mx-auto">
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`chat-message ${msg.role === 'user' ? 'user-message' : 'bot-message'} max-w-[80%]`}>
                {msg.role === 'bot' && (
                  <div className="flex items-center gap-2 mb-2 text-sm font-semibold text-medical-primary">
                    <span className="text-lg">🤖</span>
                    <span>eSathi</span>
                  </div>
                )}
                <div 
                  className="leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: formatMessage(msg.content) }}
                />
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex justify-start">
              <div className="chat-message bot-message max-w-[80%]">
                <div className="flex items-center gap-2 mb-2 text-sm font-semibold text-medical-primary">
                  <span className="text-lg">🤖</span>
                  <span>eSathi</span>
                </div>
                <div className="typing-indicator flex items-center gap-1">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        {messages.length <= 1 && (
          <div className="px-4 py-3 bg-white border-t">
            <p className="text-sm text-gray-600 mb-2 font-medium">Quick actions:</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {quickActions.map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => setInput(action.query)}
                  className="flex flex-col items-center gap-1 p-3 rounded-lg border-2 border-medical-accent/30 hover:border-medical-primary hover:bg-medical-light transition-all"
                >
                  <span className="text-2xl">{action.icon}</span>
                  <span className="text-xs text-center font-medium text-gray-700">{action.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="bg-white border-t px-4 py-4">
          <div className="flex gap-2 items-end">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about healthcare, appointments, or first aid..."
              className="flex-1 resize-none rounded-lg border-2 border-gray-300 focus:border-medical-primary focus:outline-none px-4 py-3 max-h-32 min-h-[48px]"
              rows="1"
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="bg-medical-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-medical-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <span>Send</span>
              <span>➤</span>
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center">
            eSathi provides general medical information. Always consult a healthcare professional for diagnosis.
          </p>
        </div>
      </main>
    </div>
  )
}

export default App
