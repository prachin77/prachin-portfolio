"use client"

import { useEffect, useState } from "react"
import {
  Award,
  BookOpen,
  Briefcase,
  Code2,
  GraduationCap,
  Home,
  UserRound,
  Wrench,
} from "lucide-react"
import { SECTION_NAV } from "@/lib/site"

const ICONS = {
  top: Home,
  about: UserRound,
  work: Briefcase,
  projects: Code2,
  toolkit: Wrench,
  recognition: Award,
  education: GraduationCap,
} as const

export default function BottomNav() {
  const [active, setActive] = useState("top")

  useEffect(() => {
    let frame = 0

    const update = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const pivot = window.scrollY + window.innerHeight * 0.34
        let current = SECTION_NAV[0].id

        for (const item of SECTION_NAV) {
          const element = document.getElementById(item.id)
          if (!element) continue
          if (element.offsetTop <= pivot) current = item.id
        }

        if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 8) {
          current = SECTION_NAV[SECTION_NAV.length - 1].id
        }

        setActive(current)
      })
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  return (
    <div className="bottom-nav pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-3">
      <div className="bottom-nav__pill pointer-events-auto max-w-full rounded-full border border-gray-200 bg-white/80 shadow-lg backdrop-blur-md">
        <nav aria-label="Section navigation" className="flex items-center gap-0.5 p-1.5 lg:gap-1">
          {SECTION_NAV.map((item) => {
            const Icon = ICONS[item.id as keyof typeof ICONS] ?? Home
            const isActive = active === item.id

            return (
              <a
                key={item.id}
                href={item.href}
                aria-label={item.label}
                aria-current={isActive ? "location" : undefined}
                title={item.label}
                className={`flex h-8 min-w-8 shrink-0 items-center justify-center gap-2 rounded-full px-1.5 text-sm font-medium transition-colors hover:bg-gray-100 hover:text-gray-950 sm:h-9 sm:min-w-9 sm:px-2 lg:h-10 lg:min-w-10 lg:px-3.5 ${
                  isActive ? "bg-gray-100 text-gray-950" : "text-gray-500"
                }`}
              >
                <Icon className="size-[18px] shrink-0" strokeWidth={2} />
                <span className="hidden lg:inline">{item.label}</span>
              </a>
            )
          })}

          <span className="mx-0.5 h-5 w-px shrink-0 bg-gray-200" />

          <div className="group relative">
            <button
              type="button"
              aria-label="Writing"
              aria-disabled="true"
              aria-describedby="nav-writing-status"
              className="flex h-8 min-w-8 shrink-0 items-center justify-center gap-2 rounded-full px-1.5 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 sm:h-9 sm:min-w-9 sm:px-2 lg:h-10 lg:min-w-10 lg:px-3.5"
            >
              <BookOpen className="size-[18px] shrink-0" strokeWidth={2} />
              <span className="hidden lg:inline">Writing</span>
            </button>
            <span id="nav-writing-status" role="tooltip" className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-gray-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
              Coming Soon
              <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rotate-45 bg-gray-900" aria-hidden="true" />
            </span>
          </div>
        </nav>
      </div>
    </div>
  )
}
