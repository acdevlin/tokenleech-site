import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const headerMessages = [
    { id: 0,text: 'Cringe' },
    { id: 1, text: 'Vulnerable' },
    { id: 2, text: 'Exploitable' },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [currentMessage, setCurrentMessage] = useState(headerMessages[currentIndex])

  useEffect(() => {
      setCurrentMessage(headerMessages[currentIndex])
    }, [currentIndex]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % headerMessages.length)
    }, 3 * 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <div className="App">
        <header className="App-header">
          Your AI Agents Are: {currentMessage.text}
        </header>
      </div>
    </>
  )
}

export default App
