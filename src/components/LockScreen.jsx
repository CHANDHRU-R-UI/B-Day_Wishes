import { useState, useEffect, useCallback } from 'react'
import './LockScreen.css'

const CORRECT_PASSKEY = '1911'

function LockScreen({ onUnlock }) {
  const [entered, setEntered] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [error, setError] = useState(false)

  const enterDigit = useCallback((digit) => {
    if (entered.length < 4) {
      const newEntered = entered + digit
      setEntered(newEntered)

      if (newEntered.length === 4) {
        setTimeout(() => {
          if (newEntered === CORRECT_PASSKEY) {
            onUnlock()
          } else {
            setError(true)
            setTimeout(() => {
              setError(false)
              setEntered('')
            }, 500)
          }
        }, 200)
      }
    }
  }, [entered, onUnlock])

  const backspace = useCallback(() => {
    setEntered(prev => prev.slice(0, -1))
  }, [])

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key >= '0' && e.key <= '9') enterDigit(e.key)
      if (e.key === 'Backspace') backspace()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [enterDigit, backspace])

  const showPasskey = () => setShowModal(true)

  useEffect(() => {
    if (!showModal) return
    const timer = setTimeout(() => setShowModal(false), 3000)
    return () => clearTimeout(timer)
  }, [showModal])

  useEffect(() => {
    const handleClick = (e) => {
      if (showModal && !e.target.closest('.passkey-reveal') && !e.target.closest('.profile-pic')) {
        setShowModal(false)
      }
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [showModal])

  return (
    <div className="screen">
      <div className="lock-card">
        <div className="lock-heart">❤️</div>
        <div className="profile-pic" onClick={showPasskey}>
          <img src={`${import.meta.env.BASE_URL}mem9.jpg`} alt="Profile" />
        </div>
        <div className="locked-title">LOCKED</div>
        <div className="hint-text">Hint - Click on picture to know passkey !</div>
        <div className="secure-line">
          <span className="secure-text">Secure Heart Entry</span>
        </div>
        <div className="passkey-dots">
          {[0, 1, 2, 3].map(i => (
            <div key={i} className={`dot ${i < entered.length ? 'filled' : ''} ${error ? 'error' : ''}`} />
          ))}
        </div>
        <div className="keypad">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
            <button key={n} className="key" onClick={() => enterDigit(String(n))}>{n}</button>
          ))}
          <button className="key backspace" onClick={backspace}>⌫</button>
          <button className="key" onClick={() => enterDigit('0')}>0</button>
          <button className="key" style={{ visibility: 'hidden' }} />
        </div>
      </div>

      <div className={`passkey-reveal ${showModal ? 'show' : ''}`}>
        <h3>🔐 Your Passkey</h3>
        <div className="code">{CORRECT_PASSKEY}</div>
        <div className="close-hint">Click anywhere to close</div>
      </div>
    </div>
  )
}

export default LockScreen
