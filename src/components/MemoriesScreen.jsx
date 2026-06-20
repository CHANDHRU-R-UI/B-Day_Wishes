import { useState, useEffect, useRef } from 'react'
import './MemoriesScreen.css'

const BASE = import.meta.env.BASE_URL
const memories = [
  `${BASE}mem1.jpg`,
  `${BASE}mem2.jpg`,
  `${BASE}mem3.jpg`,
  `${BASE}mem4.jpg`,
  `${BASE}mem5.jpg`,
  `${BASE}mem6.jpg`,
  `${BASE}mem7.jpg`,
  `${BASE}mem8.jpg`,
  `${BASE}mem9.jpg`,
  `${BASE}mem10.jpg`,
  `${BASE}mem11.jpg`,
]

const TOTAL = memories.length

function MemoriesScreen({ onMessage }) {
  const [current, setCurrent] = useState(0)
  const touchStartX = useRef(null)

  // ── Guaranteed auto-play: functional updater avoids stale closure ──
  useEffect(() => {
    const id = setInterval(() => {
      setCurrent(prev => (prev + 1) % TOTAL)
    }, 1500)
    return () => clearInterval(id)
  }, []) // runs once, never resets

  const goTo = (index) => setCurrent((index + TOTAL) % TOTAL)
  const prev = (e) => { if (e) e.stopPropagation(); goTo(current - 1) }
  const next = (e) => { if (e) e.stopPropagation(); goTo(current + 1) }

  // Touch swipe
  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(dx) > 40) dx < 0 ? next() : prev()
    touchStartX.current = null
  }

  const getCardClass = (i) => {
    const diff = ((i - current) % TOTAL + TOTAL) % TOTAL
    if (diff === 0) return 'mem-card active'
    if (diff === 1 || diff === TOTAL - 1) return 'mem-card side'
    return 'mem-card far'
  }

  return (
    <div className="screen">
      <div className="memories-screen">

        <div className="mem-header">
          <div className="memories-title">Your's Special Memories</div>
        </div>

        {/* Carousel */}
        <div className="mem-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <div className="mem-track">
            {memories.map((src, i) => (
              <div key={i} className={getCardClass(i)}>
                <img src={src} alt={`Memory ${i + 1}`} draggable={false} />
                <div className="mem-card-overlay" />
              </div>
            ))}
          </div>
        </div>



        <button className="btn-glow" onClick={onMessage}>✎MESSAGE✎</button>
      </div>
    </div>
  )
}

export default MemoriesScreen
