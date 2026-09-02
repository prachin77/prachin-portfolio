"use client"

import { useEffect, useState } from "react"

const target = "PRACHIN NAYAK"
const pool = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"

export default function BootSequence() {
  const [visible, setVisible] = useState(true)
  const [display, setDisplay] = useState(() => target.replace(/[^ ]/g, "·"))

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false)
      return
    }

    const started = performance.now()
    const duration = 2500
    const timer = window.setInterval(() => {
      const elapsed = performance.now() - started
      const progress = Math.min(elapsed / duration, 1)
      const settled = Math.floor(progress * target.replace(/ /g, "").length)
      let settledCount = 0
      const next = Array.from(target).map((character) => {
        if (character === " ") return " "
        if (settledCount++ < settled) return character
        return pool[Math.floor(Math.random() * pool.length)]
      }).join("")
      setDisplay(next)
      if (progress === 1) {
        window.clearInterval(timer)
        window.setTimeout(() => setVisible(false), 700)
      }
    }, 85)

    return () => window.clearInterval(timer)
  }, [])

  if (!visible) return null

  return (
    <div className="boot-sequence" role="status" aria-live="polite" aria-label="Loading portfolio">
      <div className="boot-sequence__inner">
        <div className="boot-sequence__mark">{display}</div>
        <div className="boot-sequence__lines">
          <p className="boot-sequence__line--active">/ AI/ML + BACKEND</p>
          <p>/ PORTFOLIO / 2026</p>
          <p>/ LOADING SELECTED WORK</p>
        </div>
        <div className="boot-sequence__progress"><span /></div>
      </div>
    </div>
  )
}
