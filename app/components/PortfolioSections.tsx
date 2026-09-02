"use client"

import { useEffect, useState } from "react"
import type { ReactNode } from "react"

const projects = [
  {
    name: "10.8M PARAMETER TRANSFORMER",
    stack: "PYTORCH · CUDA · DEEP LEARNING · PYTHON",
    description: "Built a decoder-only Transformer from scratch with 6 multi-head attention layers, causal masking, Pre-LayerNorm residuals, and autoregressive generation over 80M+ tokens.",
    metric: "LOSS 4.53 → 0.48",
    github: "https://github.com/prachin77/LLM",
  },
  {
    name: "REPOJUDGE",
    stack: "PYTHON · LANGGRAPH · FASTAPI · DOCKER · REACT",
    description: "Autonomous multi-agent code due diligence system coordinating 6 specialized agents and deterministic AST, security, complexity, and test tooling.",
    metric: "SCAN LATENCY -65%",
    github: "https://github.com/prachin77/hack-micro1",
  },
  {
    name: "INSIGHT-HUB",
    stack: "GO · gRPC · FIREBASE · AWS · TYPESCRIPT",
    description: "Microservices blogging platform with real-time messaging, a concurrent WebSocket broker, and a retrieval-augmented generation pipeline.",
    metric: "10K+ CONNECTIONS",
    github: "https://github.com/prachin77/insight-hub",
  },
]

export function Summary() {
  const [position, setPosition] = useState({ x: -1000, y: -1000 })
  const [hovered, setHovered] = useState(false)
  const text = "Backend and systems engineer focused on scalable infrastructure, intelligent developer tools, and high-performance machine learning systems."

  return (
    <section id="summary" className="relative border-y-2 border-black bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex items-center gap-4 font-mono text-xs tracking-[0.25em] text-gray-500">
          <span className="h-2 w-2 animate-pulse bg-black" /> SYSTEM SUMMARY
        </div>
        <p
          className="summary-text max-w-5xl font-mono text-3xl font-light leading-relaxed tracking-tight md:text-5xl"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => {
            setHovered(false)
            setPosition({ x: -1000, y: -1000 })
          }}
          onMouseMove={(event) => setPosition({ x: event.clientX, y: event.clientY })}
          style={{ ["--cursor-x" as string]: `${position.x}px`, ["--cursor-y" as string]: `${position.y}px` }}
        >
          {text.split(" ").map((word, index) => (
            <span key={`${word}-${index}`} className={hovered ? "summary-word" : ""}>{word}{" "}</span>
          ))}
        </p>
        <p className="mt-10 font-mono text-xs uppercase tracking-widest text-gray-400">[ HOVER TO MAKE SPACE ]</p>
      </div>
    </section>
  )
}

export default function PortfolioSections() {
  const [activeProject, setActiveProject] = useState(0)
  const [openAchievement, setOpenAchievement] = useState<number | null>(null)
  const skills = ["JAVA", "GO", "PYTHON", "C/C++", "JAVASCRIPT", "MYSQL", "MONGODB", "FASTAPI", "FLASK", "PYTORCH", "TENSORFLOW", "FINE-TUNING", "MACHINE LEARNING", "AWS", "DOCKER", "RAG", "LLMs", "VECTOR DB"]

  return (
    <>
      <Summary />
      <section id="experience" className="bg-gray-50 py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="01 / EXPERIENCE" title="SYSTEMS IN PRODUCTION" />
          <div className="grid gap-6 md:grid-cols-2">
            <Experience title="BACKEND ENGINEER" company="NUVION TECHNOLOGIES" date="MAY 2024 — OCT 2024" location="GANDHINAGAR, GUJARAT">Developed secure authentication with Google OAuth, integrated RESTful APIs, and implemented scalable backend logic under strict security principles.</Experience>
            <Experience title="SYSTEM DESIGN ENGINEER INTERN" company="AXENTRA OS" date="FEB 2026 — APR 2026" location="REMOTE · MUMBAI, INDIA">Scaled capacity from 100K to 500K requests per minute through Redis caching, concurrency re-architecture, and optimized request workflows.</Experience>
          </div>
        </div>
      </section>
      <section id="projects" className="bg-white py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="02 / PROJECTS" title="BUILT FROM FIRST PRINCIPLES" />
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="space-y-2">{projects.map((project, index) => <button key={project.name} onClick={() => setActiveProject(index)} className={`w-full border-b border-gray-300 p-5 text-left font-mono text-sm tracking-wider ${activeProject === index ? "bg-black text-white" : "hover:bg-gray-100"}`}><span className="mr-4 text-xs opacity-50">0{index + 1}</span>{project.name}</button>)}</div>
            <article className="border-2 border-black p-8 md:p-12"><div className="mb-16 flex justify-between font-mono text-xs text-gray-500"><span>PROJECT_{String(activeProject + 1).padStart(3, "0")}</span><a href={projects[activeProject].github} target="_blank" rel="noreferrer" className="underline hover:text-black">GITHUB ↗</a></div><h3 className="mb-5 font-mono text-3xl font-bold">{projects[activeProject].name}</h3><p className="mb-8 font-mono text-xs tracking-wider text-gray-500">{projects[activeProject].stack}</p><p className="max-w-2xl text-lg leading-relaxed text-gray-700">{projects[activeProject].description}</p><div className="mt-12 border-t border-gray-300 pt-5 font-mono text-sm">{projects[activeProject].metric}</div></article>
          </div>
        </div>
      </section>
      <section id="skills" className="border-y-2 border-black bg-gray-50 py-24"><div className="mx-auto max-w-7xl px-6"><SectionHeading eyebrow="03 / TOOLCHAIN" title="TECHNICAL CAPABILITY" /><div className="flex flex-wrap gap-3">{skills.map((skill) => <span key={skill} className="border border-black px-4 py-3 font-mono text-sm hover:bg-black hover:text-white">{skill}</span>)}</div></div></section>
      <section id="achievements" className="bg-black py-28 text-white"><div className="mx-auto max-w-7xl px-6"><SectionHeading eyebrow="04 / ACHIEVEMENTS" title="ACHIEVEMENTS" inverted /><div className="grid items-start gap-4 md:grid-cols-2">{[
        { title: "NATIONAL FINALISTS — IBM NATIONAL HACKATHON 2025 · BENGALURU", description: "Led my team to the final round, outranking 6,000+ candidates nationwide. Seeing my strong communication skills, IBM selected me as a testimonial speaker to address 500+ people and nearly 50 industry veterans from around the world." },
        { title: "AMD AI CONTEST 2026 — 43RD RANK NATIONWIDE", description: "Secured the 43rd rank nationwide, placing in the top 0.5% out of 10,000+ participants in Bangalore. Optimized edge-AI inference pipelines while managing strict memory overheads for efficient model deployment." },
        { title: "IBM SWAP CODE COMPETITION 2022 — 2ND POSITION", description: "Refactored complex architectures under tight time constraints and built reliable logic around an unknown code environment and problem statement." },
        { title: "IBM SDE ROLE — FINAL ROUND", description: "Cleared every technical round from coding through the interview stages, demonstrating the technical rigor required to reach IBM’s final SDE interview round." },
      ].map((item, index) => <article key={item.title} className="border border-gray-700 p-6 font-mono hover:border-white"><div className="flex items-start justify-between gap-4"><div className="flex gap-4 text-sm"><span className="text-gray-500">0{index + 1}</span><h3>{item.title}</h3></div><button type="button" aria-expanded={openAchievement === index} aria-label={`${openAchievement === index ? "Hide" : "Show"} ${item.title} description`} onClick={() => setOpenAchievement(openAchievement === index ? null : index)} className="flex h-7 w-7 shrink-0 items-center justify-center border border-gray-500 bg-black text-lg leading-none text-white transition-colors hover:bg-white hover:text-black">{openAchievement === index ? "−" : "+"}</button></div>{openAchievement === index && <p className="mt-6 border-t border-gray-700 pt-5 text-sm leading-relaxed text-gray-300">{item.description}</p>}</article>)}</div></div></section>
    </>
  )
}

function SectionHeading({ eyebrow, title, inverted = false }: { eyebrow: string; title: string; inverted?: boolean }) { return <div className="mb-16"><p className={`mb-4 font-mono text-xs tracking-[0.25em] ${inverted ? "text-gray-400" : "text-gray-500"}`}>{eyebrow}</p><h2 className="font-mono text-4xl font-light tracking-wider md:text-6xl">{title}</h2><div className={`mt-8 h-px w-32 ${inverted ? "bg-white" : "bg-black"}`} /></div> }
function Experience({ title, company, date, location, children }: { title: string; company: string; date: string; location: string; children: ReactNode }) { return <article className="border-2 border-gray-300 bg-white p-8 hover:border-black"><div className="mb-12 flex justify-between gap-4 font-mono text-xs text-gray-500"><span>{date}</span><span className="text-right">{location}</span></div><h3 className="font-mono text-xl font-bold">{title}</h3><p className="mt-2 font-mono text-sm tracking-widest text-gray-500">{company}</p><p className="mt-8 leading-relaxed text-gray-700">{children}</p></article> }
