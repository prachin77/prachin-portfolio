"use client"

import { useState } from "react"
import { BookOpen, FileDown, Github, Linkedin, Mail } from "lucide-react"
import { profile } from "@/lib/content"
import { EMAIL, GITHUB, LINKEDIN, RESUME_URL } from "@/lib/site"

const socials = [
  { label: "Email", href: `mailto:${EMAIL}`, Icon: Mail },
  { label: "GitHub", href: GITHUB, Icon: Github },
  { label: "LinkedIn", href: LINKEDIN, Icon: Linkedin },
]

export default function Header() {
  const [showComingSoon, setShowComingSoon] = useState(false)

  return (
    <header className="flex items-start justify-between gap-6">
      <div className="min-w-0 flex-1 space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">
          {profile.name}
        </h1>
        <p className="max-w-md text-pretty font-mono text-sm text-gray-500">
          {profile.tagline}
        </p>

        <nav
          aria-label="Contact and social links"
          className="flex flex-wrap gap-1.5 pt-1"
        >
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer me" : undefined}
              aria-label={label}
              title={label}
              className="inline-flex size-9 items-center justify-center rounded-md border border-gray-200 bg-white text-gray-950 shadow-sm transition-colors hover:bg-gray-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2"
            >
              <Icon className="size-4" strokeWidth={2} />
            </a>
          ))}

          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View resume"
            className="inline-flex h-9 items-center gap-2 rounded-md border border-gray-200 bg-white px-4 text-sm font-medium text-gray-950 shadow-sm transition-colors hover:bg-gray-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2"
          >
            <FileDown className="size-4" strokeWidth={2} />
            <span>CV</span>
          </a>

          <div
            className="relative"
            onMouseEnter={() => setShowComingSoon(true)}
            onMouseLeave={() => setShowComingSoon(false)}
          >
            <button
              type="button"
              className="inline-flex h-9 items-center gap-2 rounded-md border border-gray-200 bg-white px-4 text-sm font-medium text-gray-950 shadow-sm transition-colors hover:bg-gray-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2"
            >
              <BookOpen className="size-4" strokeWidth={2} />
              <span>Writing</span>
            </button>

            {showComingSoon && (
              <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-gray-900 px-3 py-1.5 text-xs font-medium text-white shadow-lg z-10">
                Coming Soon
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 size-2 rotate-45 bg-gray-900" />
              </span>
            )}
          </div>
        </nav>
      </div>

      <div className="hidden shrink-0 flex-col items-end gap-1.5 pt-1 text-right sm:flex">
        <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1 font-mono text-[11px] text-gray-600 shadow-sm">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
          </span>
          Building at Medscred
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-gray-400">
          Gujarat, India
        </span>
      </div>
    </header>
  )
}
