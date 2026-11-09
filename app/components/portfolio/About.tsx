"use client"

import { useState } from "react"
import { ChevronDown, FileText } from "lucide-react"
import { profile } from "@/lib/content"
import SectionHeading from "./SectionHeading"

export default function About() {
  const [open, setOpen] = useState(false)

  return (
    <section id="about" className="scroll-mt-20">
      <SectionHeading>About</SectionHeading>

      <p className="text-pretty font-mono text-sm leading-relaxed text-gray-500">
        I&apos;m an <span className="em-permanent text-gray-600" data-cursor="ring">AI/ML engineer</span> who
        likes understanding systems from the ground up. At{" "}
        <span className="em-permanent text-gray-600" data-cursor="ring">Medscred</span> I&apos;m
        building domain-specific speech-to-text models for Indian-language
        doctor–patient conversations, optimising CPU inference with ONNX Runtime.
        Before that, I scaled a high-load system from ~100K to 500K requests per
        minute at Axentra OS, and built secure authentication and REST APIs at
        Nuvion Technologies. My work sits between{" "}
        <span className="em-permanent text-gray-600" data-cursor="ring">transformer internals</span>,{" "}
        <span className="em-permanent text-gray-600" data-cursor="ring">agentic systems</span>, and
        the infrastructure that makes them reliable in production.
      </p>

      <div className="relative mt-4">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="about-more"
          className="inline-flex h-9 items-center gap-2 rounded-md border border-gray-200 bg-white px-4 text-sm font-medium text-gray-950 shadow-sm transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2"
        >
          <FileText className="size-4" strokeWidth={2} />
          <span>{open ? "Less About Me" : "More About Me"}</span>
          <ChevronDown
            className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            strokeWidth={2}
          />
        </button>

        <div id="about-more" className={`expand ${open ? "is-open" : ""}`}>
          <div>
            <div className="mt-5 space-y-6">
              {profile.moreAbout.map((item) => (
                <div key={item.title}>
                  <p className="text-sm leading-relaxed text-gray-600">
                    <span className="font-semibold text-gray-950">
                      {item.title}.
                    </span>{" "}
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
