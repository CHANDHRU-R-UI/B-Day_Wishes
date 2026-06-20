import { useEffect, useState, useCallback } from 'react'
import './LoadingScreen.css'

function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [isTouched, setIsTouched] = useState(false)
  const [sparks, setSparks] = useState([])
  const [dots, setDots] = useState('')

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        const next = prev + Math.random() * 12 + 4
        if (next >= 100) {
          clearInterval(interval)
          setTimeout(onComplete, 800)
          return 100
        }
        return next
      })
    }, 220)
    return () => clearInterval(interval)
  }, [onComplete])

  // Animated ellipsis
  useEffect(() => {
    const t = setInterval(() => setDots(d => d.length >= 3 ? '' : d + '.'), 500)
    return () => clearInterval(t)
  }, [])

  const handleTouch = useCallback(() => {
    setIsTouched(true)
    const newSparks = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      angle: (i / 12) * 360 + Math.random() * 20,
      dist: 110 + Math.random() * 60,
      size: 6 + Math.random() * 8,
    }))
    setSparks(newSparks)
    setTimeout(() => { setIsTouched(false); setSparks([]) }, 800)
  }, [])

  const pct = Math.min(Math.round(progress), 100)

  return (
    <div className="screen ls-screen">

      {/* ── Ambient floating orbs ───────────────── */}
      <div className="ls-orb ls-orb-1" />
      <div className="ls-orb ls-orb-2" />
      <div className="ls-orb ls-orb-3" />

      <div className="ls-scene">

        {/* ── 3-D rotating ring system ────────────── */}
        <div className="ls-rings">
          <div className="ls-ring ls-ring-1" />
          <div className="ls-ring ls-ring-2" />
          <div className="ls-ring ls-ring-3" />
        </div>

        {/* ── Panda card ──────────────────────────── */}
        <div
          className={`ls-card${isTouched ? ' touched' : ''}`}
          onMouseDown={handleTouch}
          onTouchStart={handleTouch}
        >
          <div className="ls-card-glow" />
          <div className="ls-card-face">
            <img src={`${import.meta.env.BASE_URL}panda-thinking.png`} alt="Thinking Panda" className="ls-panda-img" />
          </div>
          <div className="ls-card-shine" />

          {/* Sparks */}
          {sparks.map(s => (
            <div
              key={s.id}
              className="ls-spark"
              style={{
                width: s.size,
                height: s.size,
                transform: `rotate(${s.angle}deg) translateX(${s.dist}px)`,
              }}
            />
          ))}
        </div>

        {/* ── Text block ──────────────────────────── */}
        <div className="ls-text-block">
          <div className="ls-title">Loading something special{dots}</div>
          <div className="ls-subtitle">✦ Just For You ✦</div>
        </div>

        {/* ── 3-D progress bar ────────────────────── */}
        <div className="ls-progress-wrap">
          <div className="ls-progress-track">
            <div className="ls-progress-fill" style={{ width: `${pct}%` }}>
              <div className="ls-progress-glare" />
            </div>
          </div>
          <div className="ls-progress-pct">{pct}%</div>
        </div>

      </div>
    </div>
  )
}

export default LoadingScreen
