import { useEffect } from 'react'

function Particles() {
  useEffect(() => {
    const container = document.getElementById('particles')
    if (!container || container.children.length > 0) return

    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div')
      p.className = 'particle'
      p.style.left = Math.random() * 100 + '%'
      p.style.animationDuration = (Math.random() * 10 + 10) + 's'
      p.style.animationDelay = Math.random() * 10 + 's'
      p.style.opacity = Math.random() * 0.5 + 0.2
      container.appendChild(p)
    }
  }, [])

  return <div className="particles" id="particles" />
}

export default Particles
