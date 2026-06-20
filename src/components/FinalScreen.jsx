import { useEffect, useState } from 'react'
import './FinalScreen.css'

const HEARTS = ['💋', '🤍', '🤩', '🌸', '✨', '😘', '🌷', '🧚‍♀️']

function FinalScreen({ onRestart }) {
  const [hearts, setHearts]     = useState([])
  const [visible, setVisible]   = useState(false)
  const [showMsg, setShowMsg]   = useState(false)

  // Entrance animation trigger
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 50)
    return () => clearTimeout(t)
  }, [])

  // Spawn floating hearts continuously
  useEffect(() => {
    const spawn = () => {
      const h = {
        id: Date.now() + Math.random(),
        emoji: HEARTS[Math.floor(Math.random() * HEARTS.length)],
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
        duration: 3.5 + Math.random() * 3,
        size: 16 + Math.floor(Math.random() * 22),
      }
      setHearts(prev => [...prev.slice(-30), h])
    }
    const id = setInterval(spawn, 350)
    return () => clearInterval(id)
  }, [])

  // Fire confetti on mount
  useEffect(() => {
    const container = document.getElementById('confetti')
    if (!container) return
    container.innerHTML = ''
    const colors = ['#ff6b6b', '#ff9999', '#ffd700', '#ff69b4', '#c084fc', '#fff', '#fb923c']
    for (let i = 0; i < 120; i++) {
      const el = document.createElement('div')
      el.className = 'confetti'
      el.style.left = Math.random() * 100 + '%'
      el.style.background = colors[Math.floor(Math.random() * colors.length)]
      el.style.animationDuration = (Math.random() * 3 + 2) + 's'
      el.style.animationDelay = Math.random() * 3 + 's'
      el.style.borderRadius = Math.random() > 0.5 ? '50%' : '0'
      el.style.width = (Math.random() * 9 + 4) + 'px'
      el.style.height = (Math.random() * 9 + 4) + 'px'
      container.appendChild(el)
    }
    const clear = setTimeout(() => { if (container) container.innerHTML = '' }, 7000)
    return () => clearTimeout(clear)
  }, [])

  return (
    <div className={`final-screen${visible ? ' visible' : ''}`}>

      {/* Floating hearts */}
      <div className="final-hearts" aria-hidden="true">
        {hearts.map(h => (
          <span
            key={h.id}
            className="final-heart"
            style={{
              left: `${h.left}%`,
              fontSize: `${h.size}px`,
              animationDuration: `${h.duration}s`,
              animationDelay: `${h.delay}s`,
            }}
          >{h.emoji}</span>
        ))}
      </div>

      {/* Poster image */}
      <div className="final-poster-wrap">
        <div className="final-poster-glow" />
        <img
          src={`${import.meta.env.BASE_URL}final-poster.jpg`}
          alt="Happy Birthday"
          className="final-poster-img"
          draggable={false}
        />
        <div className="final-poster-shine" />
      </div>

      {/* Bottom buttons row */}
      <div className="final-btn-row">
        <button className="final-restart-btn" onClick={onRestart}>
          ↻ Restart
        </button>
        <button className="final-msg-btn" onClick={() => setShowMsg(true)}>
          💌 Message
        </button>
      </div>

      {/* Message image overlay */}
      {showMsg && (
        <div className="msg-overlay" onClick={() => setShowMsg(false)}>
          <div className="msg-overlay-card" onClick={e => e.stopPropagation()}>
            <button className="msg-close-btn" onClick={() => setShowMsg(false)}>×</button>
            <img src={`${import.meta.env.BASE_URL}msg-image.jpg`} alt="Message" className="msg-overlay-img" draggable={false} />
          </div>
        </div>
      )}
    </div>
  )
}

export default FinalScreen
