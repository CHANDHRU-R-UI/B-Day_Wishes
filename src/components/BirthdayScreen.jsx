import { useEffect, useState } from 'react'
import './BirthdayScreen.css'

function BirthdayScreen({ onNext }) {
  const [years, setYears] = useState(0)
  const [months, setMonths] = useState(0)
  const [days, setDays] = useState(0)

  useEffect(() => {
    const targets = { years: 14, months: 0, days: 0 }
    const steps = { years: 14 / 30, months: 0 / 30, days: 0 / 30 }

    let current = { years: 0, months: 0, days: 0 }

    const interval = setInterval(() => {
      current.years += steps.years
      current.months += steps.months
      current.days += steps.days

      setYears(Math.min(Math.floor(current.years), targets.years))
      setMonths(Math.min(Math.floor(current.months), targets.months))
      setDays(Math.min(Math.floor(current.days), targets.days))

      if (current.years >= targets.years && current.months >= targets.months && current.days >= targets.days) {
        clearInterval(interval)
        setYears(targets.years)
        setMonths(targets.months)
        setDays(targets.days)
      }
    }, 30)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="screen">
      <div className="birthday-screen">
        <div className="birthday-avatar">
          <img src={`${import.meta.env.BASE_URL}mem9.jpg`} alt="Birthday Girl" />
        </div>
        <div className="birthday-title">Happy Birthday My<br />Girl 🤌🏻🤍</div>
        <div className="birthday-subtitle">Start Your Journey</div>
        <div className="age-stats">
          <div className="stat">
            <div className="stat-number">{years}</div>
            <div className="stat-label">Years</div>
          </div>
          <div className="stat">
            <div className="stat-number">{months}</div>
            <div className="stat-label">Months</div>
          </div>
          <div className="stat">
            <div className="stat-number">{days}</div>
            <div className="stat-label">Days</div>
          </div>
        </div>
        <button className="btn-glow" onClick={onNext}>CONTINUE ✂️↷</button>
      </div>
    </div>
  )
}

export default BirthdayScreen
