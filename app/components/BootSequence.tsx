"use client"

import { useEffect, useState } from "react"

const entryLines = [
  "AI/ML + BACKEND",
  "PORTFOLIO / 2026",
  "AVAILABLE TO CONNECT",
]

export default function BootSequence() {
  const [visible, setVisible] = useState(true)
  const [line, setLine] = useState(0)

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reducedMotion) {
      setVisible(false)
      return
    }

    const lineTimer = window.setInterval(() => {
      setLine((current) => Math.min(current + 1, entryLines.length - 1))
    }, 360)
    const exitTimer = window.setTimeout(() => setVisible(false), 1450)

    return () => {
      window.clearInterval(lineTimer)
      window.clearTimeout(exitTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div className="boot-sequence" role="status" aria-live="polite" aria-label="Loading portfolio">
      <div className="boot-sequence__inner">
        <div className="boot-sequence__mark">PN<span>/SYSTEMS</span></div>
        <div className="boot-sequence__lines">
          {entryLines.slice(0, line + 1).map((message, index) => (
            <p key={message} className={index === line ? "boot-sequence__line boot-sequence__line--active" : "boot-sequence__line"}>
              <span className="boot-sequence__prompt">/</span> {message}
            </p>
          ))}
        </div>
        <div className="boot-sequence__progress"><span style={{ width: `${((line + 1) / entryLines.length) * 100}%` }} /></div>
      </div>
    </div>
  )
}
