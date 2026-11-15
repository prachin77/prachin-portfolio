"use client"

import { useEffect, useRef } from "react"

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, label, [data-cursor="ring"]'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return

    const dot = dotRef.current
    if (!dot) return

    document.body.classList.add("live-cursor")
    dot.style.opacity = "0"

    const move = (event: MouseEvent) => {
      dot.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`
      dot.style.opacity = "1"
    }

    const over = (event: MouseEvent) => {
      const target = event.target as Element | null
      if (target?.closest?.(INTERACTIVE_SELECTOR)) dot.classList.add("is-link")
    }

    const out = (event: MouseEvent) => {
      const target = event.target as Element | null
      if (target?.closest?.(INTERACTIVE_SELECTOR)) dot.classList.remove("is-link")
    }

    const leave = () => {
      dot.style.opacity = "0"
    }

    const enter = () => {
      dot.style.opacity = "1"
    }

    window.addEventListener("mousemove", move, { passive: true })
    window.addEventListener("mouseover", over, { passive: true })
    window.addEventListener("mouseout", out, { passive: true })
    document.addEventListener("mouseleave", leave)
    document.addEventListener("mouseenter", enter)

    return () => {
      document.body.classList.remove("live-cursor")
      window.removeEventListener("mousemove", move)
      window.removeEventListener("mouseover", over)
      window.removeEventListener("mouseout", out)
      document.removeEventListener("mouseleave", leave)
      document.removeEventListener("mouseenter", enter)
    }
  }, [])

  return (
    <div ref={dotRef} className="cursor-dot" aria-hidden="true">
      <svg className="cursor-arrow" width="20" height="20" viewBox="0 0 24 24">
        <path
          d="M5 3l14 7-6 2-2 6-6-15z"
          fill="#2F6BFF"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
      <svg className="cursor-hand" width="18" height="18" viewBox="0 0 24 24">
        <path
          d="M9 13V5a2 2 0 1 1 4 0v6l1.05-1.05a1.75 1.75 0 0 1 2.47 0l3.13 3.13a3.5 3.5 0 0 1 1.03 2.47V16a5.5 5.5 0 0 1-5.5 5.5h-1.2a5.2 5.2 0 0 1-3.8-1.65l-3.4-3.72a1.7 1.7 0 0 1 2.45-2.35L9 15V13z"
          fill="#2F6BFF"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
