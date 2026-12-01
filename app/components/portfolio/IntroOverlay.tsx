"use client"

import { useEffect, useState } from "react"

function hasSeen() {
  try {
    return window.sessionStorage.getItem("intro-seen") === "1"
  } catch {
    return false
  }
}

function markSeen() {
  try {
    window.sessionStorage.setItem("intro-seen", "1")
  } catch {
    // session storage can be blocked; the visual state still resets on reload.
  }
  document.documentElement.dataset.introSeen = "1"
}

export default function IntroOverlay() {
  const [leaving, setLeaving] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    if (document.documentElement.dataset.introSeen || hasSeen()) {
      markSeen()
      setHidden(true)
      return
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      markSeen()
      setHidden(true)
      return
    }

    const leaveTimer = window.setTimeout(() => setLeaving(true), 1350)
    const hideTimer = window.setTimeout(() => {
      markSeen()
      setHidden(true)
    }, 1900)

    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(hideTimer)
    }
  }, [])

  if (hidden) return null

  const skip = () => {
    markSeen()
    setLeaving(true)
    window.setTimeout(() => setHidden(true), 380)
  }

  return (
    <div
      className={`intro-overlay ${leaving ? "intro-overlay--leaving" : ""}`}
      aria-hidden="true"
      onClick={skip}
    >
      <div className="intro-overlay__dots" />
      <div className="relative flex flex-col items-center px-6 text-center">
        <span className="relative flex size-2.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-blue-500 opacity-40" />
          <span className="relative inline-flex size-2.5 rounded-full bg-blue-600" />
        </span>
        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.24em] text-gray-400">
          Portfolio / 2026
        </p>
        <p className="mt-2 text-2xl font-bold tracking-tight text-gray-950">Prachin Nayak</p>
        <p className="mt-1 font-mono text-xs text-gray-500">AI &amp; ML</p>
        <div className="intro-overlay__bar">
          <span />
        </div>
      </div>
    </div>
  )
}
