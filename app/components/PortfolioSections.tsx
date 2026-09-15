"use client"

import { useEffect, useRef, useState } from "react"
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
  const surfaceRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointer = useRef({ x: 0, y: 0, active: false })
  const ripples = useRef<Array<{ x: number; y: number; age: number }>>([])
  const frame = useRef<number | null>(null)
  const text = "My engineering philosophy is simple: understand the stack from the ground up. I don't just string together APIs or rely on heavy abstractions. I prefer to build from the metal up—whether that means constructing custom machine learning models from scratch in numpy/PyTorch, managing zero-allocation memory pools in Go, or architecting efficient backend pipelines. My focus is entirely on writing rigorous, highly optimized code that ensures production systems run as cleanly and efficiently as possible."

  useEffect(() => {
    const surface = surfaceRef.current
    const canvas = canvasRef.current
    if (!surface || !canvas || !window.matchMedia("(pointer: fine)").matches) return
    const context = canvas.getContext("2d")
    if (!context) return
    const resize = () => { const rect = surface.getBoundingClientRect(); const ratio = window.devicePixelRatio || 1; canvas.width = rect.width * ratio; canvas.height = rect.height * ratio; canvas.style.width = `${rect.width}px`; canvas.style.height = `${rect.height}px`; context.setTransform(ratio, 0, 0, ratio, 0, 0) }
    const draw = () => {
      const rect = surface.getBoundingClientRect()
      context.clearRect(0, 0, rect.width, rect.height)
      const now = performance.now()
      ripples.current = ripples.current.filter((ripple) => now - ripple.age < 1100)
      ripples.current.forEach((ripple) => {
        const progress = (now - ripple.age) / 1100
        const radius = 20 + progress * 155
        const opacity = (1 - progress) * 0.22
        context.beginPath(); context.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2); context.strokeStyle = `rgba(0, 0, 0, ${opacity})`; context.lineWidth = 1; context.stroke()
        context.beginPath(); context.arc(ripple.x, ripple.y, radius * 0.62, 0, Math.PI * 2); context.strokeStyle = `rgba(0, 0, 0, ${opacity * 0.45})`; context.stroke()
      })
      if (pointer.current.active || ripples.current.length) frame.current = requestAnimationFrame(draw); else frame.current = null
    }
    const move = (event: PointerEvent) => { const rect = surface.getBoundingClientRect(); pointer.current = { x: event.clientX - rect.left, y: event.clientY - rect.top, active: true }; if (Math.random() > 0.72) ripples.current.push({ x: pointer.current.x, y: pointer.current.y, age: performance.now() }); if (!frame.current) frame.current = requestAnimationFrame(draw) }
    const leave = () => { pointer.current.active = false; ripples.current.push({ x: pointer.current.x, y: pointer.current.y, age: performance.now() }); if (!frame.current) frame.current = requestAnimationFrame(draw) }
    resize(); window.addEventListener("resize", resize); surface.addEventListener("pointermove", move); surface.addEventListener("pointerleave", leave)
    return () => { window.removeEventListener("resize", resize); surface.removeEventListener("pointermove", move); surface.removeEventListener("pointerleave", leave); if (frame.current) cancelAnimationFrame(frame.current) }
  }, [])

  return <section id="summary" className="border-y-2 border-black bg-white py-20 md:py-24"><div className="mx-auto max-w-7xl px-6"><div className="mb-12 flex items-center gap-4 font-mono text-xs tracking-[0.25em] text-gray-500"><span className="h-2 w-2 bg-black" /> PROFILE / FOUNDATIONS</div><div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16"><div ref={surfaceRef} className="summary-surface relative lg:border-r lg:border-gray-300 lg:pr-16"><canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" /><p className="relative z-10 max-w-3xl cursor-default font-mono text-xl font-light leading-relaxed tracking-tight text-gray-900 md:text-2xl">{text}</p></div><article id="education" className="border border-gray-300 bg-gray-50 p-7 md:p-8"><div className="mb-8 flex flex-wrap justify-between gap-3 font-mono text-xs text-gray-500"><span>2022 — 2026</span><span>GANPAT UNIVERSITY · INDIA</span></div><h3 className="font-mono text-xl font-bold leading-snug">B.TECH IN COMPUTER SCIENCE &amp; ENGINEERING</h3><p className="mt-4 font-mono text-sm leading-relaxed text-gray-600">Specialization in Big Data Analytics, with a focus on machine learning, data systems, and the backend foundations that bring intelligent products into production.</p></article></div></div></section>
}

export default function PortfolioSections() {
  const [activeProject, setActiveProject] = useState(0)
  const [openAchievement, setOpenAchievement] = useState<string | null>(null)
  const skills = ["GO", "PYTHON", "C/C++", "LINUX", "NUMPY", "PYTORCH", "TENSORFLOW", "LORA", "SFT", "PEFT", "FINE-TUNING", "MACHINE LEARNING", "AWS", "DOCKER", "RAG", "LLMs", "VECTOR DB"]

  return (
    <>
      <Summary />
      <section id="experience" className="bg-gray-50 py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="02 / EXPERIENCE" title="SYSTEMS IN PRODUCTION" />
          <div className="grid gap-6 md:grid-cols-2">
            <Experience title="BACKEND ENGINEER" company="NUVION TECHNOLOGIES" date="MAY 2024 — OCT 2024" location="GANDHINAGAR, GUJARAT">Worked in a fast-paced startup environment, contributing to scalable backend systems and secure authentication. Designed complete authentication with Google OAuth, built maintainable RESTful APIs, and developed robust high-availability logic for concurrent requests. Applied token-based authentication, secure session handling, and data protection best practices while collaborating with cross-functional teams to improve reliability and performance.</Experience>
            <Experience title="SYSTEM DESIGN ENGINEER INTERN" company="AXENTRA OS" date="FEB 2026 — JUL 2026" location="REMOTE · MUMBAI, INDIA">Worked in system design and performance optimization, focusing on scalability, efficiency, and architecture improvements. Optimized performance with Redis caching, proposed workflow improvements, and designed comprehensive test cases. Scaled a high-load system from approximately 100K to 500K requests per minute by redesigning request handling, optimizing concurrency and resource utilization, and removing bottlenecks without relying on Kafka.</Experience>
          </div>
        </div>
      </section>
      <section id="projects" className="bg-white py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="03 / PROJECTS" title="BUILT FROM FIRST PRINCIPLES" />
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="space-y-2">{projects.map((project, index) => <button key={project.name} onClick={() => setActiveProject(index)} className={`w-full border-b border-gray-300 p-5 text-left font-mono text-sm tracking-wider ${activeProject === index ? "bg-black text-white" : "hover:bg-gray-100"}`}><span className="mr-4 text-xs opacity-50">0{index + 1}</span>{project.name}</button>)}</div>
            <article className="border-2 border-black p-8 md:p-12"><div className="mb-16 flex justify-between font-mono text-xs text-gray-500"><span>PROJECT_{String(activeProject + 1).padStart(3, "0")}</span><a href={projects[activeProject].github} target="_blank" rel="noreferrer" className="underline hover:text-black">GITHUB ↗</a></div><h3 className="mb-5 font-mono text-3xl font-bold">{projects[activeProject].name}</h3><p className="mb-8 font-mono text-xs tracking-wider text-gray-500">{projects[activeProject].stack}</p><p className="max-w-2xl text-lg leading-relaxed text-gray-700">{projects[activeProject].description}</p><div className="mt-12 border-t border-gray-300 pt-5 font-mono text-sm">{projects[activeProject].metric}</div></article>
          </div>
        </div>
      </section>
      <section id="skills" className="border-y-2 border-black bg-gray-50 py-24"><div className="mx-auto max-w-7xl px-6"><SectionHeading eyebrow="04 / TOOLCHAIN" title="TECHNICAL CAPABILITY" /><div className="flex flex-wrap gap-3">{skills.map((skill) => <span key={skill} className="border border-black px-4 py-3 font-mono text-sm hover:bg-black hover:text-white">{skill}</span>)}</div></div></section>
      <section id="achievements" className="bg-black py-28 text-white"><div className="mx-auto max-w-7xl px-6"><SectionHeading eyebrow="05 / ACHIEVEMENTS" title="SIGNAL ACQUIRED" inverted /><div className="flex flex-col gap-4 md:flex-row md:items-start"><div className="flex min-w-0 flex-1 flex-col gap-4">{[
        { title: "NATIONAL FINALISTS — IBM NATIONAL HACKATHON 2025 · BENGALURU", description: "Cleared the coding round among 6,000+ candidates across India, earning finalist status. I then led my team through the national finals. Seeing my strong communication skills, IBM selected me as a testimonial speaker to address 500+ people and nearly 50 industry veterans from around the world." },
        { title: "IBM SWAP CODE COMPETITION 2022 — 2ND POSITION", description: "Refactored complex architectures under tight time constraints and built reliable logic around an unknown code environment and problem statement." },
      ].map((item, index) => <AchievementCard key={item.title} item={item} number={index === 0 ? 1 : 3} id={`achievement-${index === 0 ? 1 : 3}`} openAchievement={openAchievement} setOpenAchievement={setOpenAchievement} />)}</div><div className="flex min-w-0 flex-1 flex-col gap-4">{[
        { title: "AMD AI CONTEST 2026 — 43RD RANK NATIONWIDE", description: "Secured the 43rd rank nationwide, placing in the top 0.5% out of 10,000+ participants in Bangalore. Optimized edge-AI inference pipelines while managing strict memory overheads for efficient model deployment." },
        { title: "IBM SDE ROLE — FINAL ROUND", description: "Cleared every technical round from coding through the interview stages, demonstrating the technical rigor required to reach IBM’s final SDE interview round." },
      ].map((item, index) => <AchievementCard key={item.title} item={item} number={index === 0 ? 2 : 4} id={`achievement-${index === 0 ? 2 : 4}`} openAchievement={openAchievement} setOpenAchievement={setOpenAchievement} />)}</div></div></div></section>
    </>
  )
}

function AchievementCard({ item, number, id, openAchievement, setOpenAchievement }: { item: { title: string; description: string }; number: number; id: string; openAchievement: string | null; setOpenAchievement: (id: string | null) => void }) { const isOpen = openAchievement === id; return <article className="border border-gray-700 p-6 font-mono hover:border-white"><div className="flex items-start justify-between gap-4"><div className="flex gap-4 text-sm"><span className="text-gray-500">0{number}</span><h3>{item.title}</h3></div><button type="button" aria-expanded={isOpen} aria-label={`${isOpen ? "Hide" : "Show"} ${item.title} description`} onClick={() => setOpenAchievement(isOpen ? null : id)} className="flex h-7 w-7 shrink-0 items-center justify-center border border-gray-500 bg-black text-lg leading-none text-white transition-colors hover:bg-white hover:text-black">{isOpen ? "−" : "+"}</button></div>{isOpen && <p className="mt-6 border-t border-gray-700 pt-5 text-sm leading-relaxed text-gray-300">{item.description}</p>}</article> }

function SectionHeading({ eyebrow, title, inverted = false }: { eyebrow: string; title: string; inverted?: boolean }) { return <div className="mb-16"><p className={`mb-4 font-mono text-xs tracking-[0.25em] ${inverted ? "text-gray-400" : "text-gray-500"}`}>{eyebrow}</p><h2 className="font-mono text-4xl font-light tracking-wider md:text-6xl">{title}</h2><div className={`mt-8 h-px w-32 ${inverted ? "bg-white" : "bg-black"}`} /></div> }
function Experience({ title, company, date, location, children }: { title: string; company: string; date: string; location: string; children: ReactNode }) { return <article className="border-2 border-gray-300 bg-white p-8 hover:border-black"><div className="mb-12 flex justify-between gap-4 font-mono text-xs text-gray-500"><span>{date}</span><span className="text-right">{location}</span></div><h3 className="font-mono text-xl font-bold">{title}</h3><p className="mt-2 font-mono text-sm tracking-widest text-gray-500">{company}</p><p className="mt-8 leading-relaxed text-gray-700">{children}</p></article> }
