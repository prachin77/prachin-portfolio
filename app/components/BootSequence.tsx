"use client"

import { useEffect, useState } from "react"

const bootLines = [
  "INITIALIZING PRACHIN NAYAK / SYSTEMS",
  "LOADING EXPERIENCE...",
  "LOADING PROJECTS...",
  "STATUS: READY",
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
      setLine((current) => Math.min(current + 1, bootLines.length - 1))
    }, 260)
    const exitTimer = window.setTimeout(() => setVisible(false), 1500)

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
          {bootLines.slice(0, line + 1).map((message, index) => (
            <p key={message} className={index === line ? "boot-sequence__line boot-sequence__line--active" : "boot-sequence__line"}>
              <span className="boot-sequence__prompt">&gt;</span> {message}
            </p>
          ))}
        </div>
        <div className="boot-sequence__progress"><span style={{ width: `${((line + 1) / bootLines.length) * 100}%` }} /></div>
      </div>
    </div>
  )
}
