import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const headerMessages = [
    { id: 0, text: 'Cringe' },
    { id: 1, text: 'Vulnerable' },
    { id: 2, text: 'Exploitable' },
    { id: 3, text: 'Not Humans' },
    { id: 4, text: 'Easy To Manipulate' },
    { id: 5, text: 'Unreliable' },
    { id: 6, text: 'Lacking Common Sense' },
    { id: 7, text: 'Prone To Bias' },
    { id: 8, text: 'Emotionally Unintelligent' },
    { id: 9, text: 'Unethical' },
    { id: 10, text: 'Unsafe' },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [currentMessage, setCurrentMessage] = useState(headerMessages[0])
  const [prevMessage, setPrevMessage] = useState<typeof headerMessages[0] | null>(null)

  useEffect(() => {
    const newMessage = headerMessages[currentIndex]
    setPrevMessage(currentMessage)
    setCurrentMessage(newMessage)

    const cleanup = setTimeout(() => {
      setPrevMessage(null)
    }, 500)

    return () => clearTimeout(cleanup)
  }, [currentIndex])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % headerMessages.length)
    }, 5 * 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <div className="App">
        <header className="App-header">
          <h1 className="App-title">
            <p className="App-title-label">Your AI Agents Are: </p>
            <p className="App-title-animated">
              {prevMessage && (
                <span key={`prev-${prevMessage.id}`} className="App-title-text exit">{prevMessage.text}</span>
              )}
              {currentMessage && (
                <span key={`cur-${currentMessage.id}`} className="App-title-text enter">{currentMessage.text}</span>
              )}
            </p>
          </h1>
        </header>

        <main className="App-main">
          <h2>
            We are TokenLeech. We can show you why.
          </h2>
        </main>

        <footer className="App-footer">
          <p>
            Contact us at: TBD
          </p>
          <p>
            © {new Date().getFullYear()} TokenLeech. All rights reserved.
          </p>
        </footer>
      </div>
    </>
  )
}

export default App
