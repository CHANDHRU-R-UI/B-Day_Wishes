import { useState, useCallback } from 'react'
import './StartScreen.css'

function StartScreen({ onStart }) {
  const [isTouched, setIsTouched] = useState(false)
  const [blinks, setBlinks] = useState([])

  const handleTouch = useCallback(() => {
    setIsTouched(true)
    const newBlinks = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      angle: (i / 8) * 360 + Math.random() * 30,
      dist: 90 + Math.random() * 50,
    }))
    setBlinks(newBlinks)
    setTimeout(() => {
      setIsTouched(false)
      setBlinks([])
    }, 700)
  }, [])

  return (
    <div className="screen">
      <div className="start-screen">
        <div className="start-title">
          It's Your Special<br />Day <span className="flower">🌸</span>
        </div>
        <div className="start-divider" />
        <div
          className={`start-panda-container${isTouched ? ' touched' : ''}`}
          onMouseDown={handleTouch}
          onTouchStart={handleTouch}
        >
          <div className="panda-aura" />
          <div className="panda-ring" />
          {blinks.map(b => (
            <div
              key={b.id}
              className="panda-spark"
              style={{
                transform: `rotate(${b.angle}deg) translateX(${b.dist}px)`,
              }}
            />
          ))}
          <img src={`${import.meta.env.BASE_URL}panda-sleeping.png`} alt="Sleeping Panda" />
        </div>
        <div className="start-subtitle">I made something special for you...</div>
        <button className="btn-glow" onClick={onStart}>START ◕‿◕</button>
      </div>
    </div>
  )
}

export default StartScreen
