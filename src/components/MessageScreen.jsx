import { useCallback } from 'react'
import './MessageScreen.css'

function MessageScreen({ onClose, onContinue }) {
  const celebrate = useCallback(() => {
    const container = document.getElementById('confetti')
    if (!container) return
    container.innerHTML = ''
    const colors = ['#ff6b6b', '#ff9999', '#ffd700', '#ff69b4', '#ff1493', '#fff']

    for (let i = 0; i < 100; i++) {
      const confetti = document.createElement('div')
      confetti.className = 'confetti'
      confetti.style.left = Math.random() * 100 + '%'
      confetti.style.background = colors[Math.floor(Math.random() * colors.length)]
      confetti.style.animationDuration = (Math.random() * 2 + 2) + 's'
      confetti.style.animationDelay = Math.random() * 2 + 's'
      confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0'
      confetti.style.width = (Math.random() * 8 + 4) + 'px'
      confetti.style.height = (Math.random() * 8 + 4) + 'px'
      container.appendChild(confetti)
    }

    setTimeout(() => {
      if (container) container.innerHTML = ''
    }, 5000)
  }, [])

  return (
    <div className="screen">
      <div className="message-card">
        <div className="message-header">
          <button className="message-close" onClick={onClose}>×</button>
          <div className="message-title">JUST FOR YOU ✨</div>
          <div className="message-subtitle">From my heart to yours</div>
        </div>
        <div className="message-content">
          <p>Happy Birthday Mah Queen ❤️</p>
          <p>You are the most beautiful part of my life, and I'm so lucky to have you. Your smile makes my days better, and your presence makes everything feel special. I hope your birthday is filled with happiness, love, and endless smiles.But Now a Days Missing Your Presence Mah</p>
        </div>
        <div className="message-buttons">
          <button className="btn-celebrate" onClick={celebrate}>CELEBRATE ✨</button>
          <button className="btn-restart" onClick={onContinue}>CONTINUE ↷</button>
        </div>
      </div>
    </div>
  )
}

export default MessageScreen
