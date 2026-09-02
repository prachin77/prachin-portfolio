"use client"

import { useEffect, useState } from "react"

export default function CustomCursor() {
  const [point, setPoint] = useState({ x: -100, y: -100 })
  const [active, setActive] = useState(false)

  useEffect(() => {
    const move = (event: MouseEvent) => setPoint({ x: event.clientX, y: event.clientY })
    const overInteractive = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      setActive(Boolean(target?.closest("a, button, [role='button']")))
    }
    window.addEventListener("mousemove", move)
    window.addEventListener("mouseover", overInteractive)
    return () => {
      window.removeEventListener("mousemove", move)
      window.removeEventListener("mouseover", overInteractive)
    }
  }, [])

  return <div aria-hidden="true" className={`custom-cursor ${active ? "custom-cursor-active" : ""}`} style={{ transform: `translate3d(${point.x}px, ${point.y}px, 0)` }}><span /></div>
}
