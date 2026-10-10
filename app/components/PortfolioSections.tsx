"use client"

import { useEffect, useRef, useState } from "react"
import type { ReactNode } from "react"

const projects = [
  {
    name: "GAIA AGENT",
    stack: "LANGGRAPH · GROQ · GEMINI · GRADIO · PYTHON",
    description: "Autonomous multimodal ReAct benchmark system orchestrating 7 deterministic tools for sandboxed Python, Excel parsing, web search, scraping, and YouTube API workflows. Combined Groq, Whisper, and Gemini routing with payload pruning and deterministic answer normalization to achieve a 30% exact-match GAIA score.",
    metric: "30% EXACT-MATCH · GAIA CERTIFIED",
    github: "https://github.com/prachin77/GAIA-Benchmark-System",
  },
  {
    name: "10.8M PARAMETER TRANSFORMER",
    stack: "PYTORCH · CUDA · DEEP LEARNING · PYTHON",
    description: "Built a 10.8M-parameter decoder-only Transformer from scratch in PyTorch with 6 multi-head attention layers, causal masking, Pre-LayerNorm residuals, and autoregressive generation over 80M+ tokens.",
    metric: "LOSS 4.53 → 0.48",
    github: "https://github.com/prachin77/LLM",
  },
  {
    name: "REPOJUDGE",
    stack: "PYTHON · LANGGRAPH · FASTAPI · DOCKER · GROQ · REACT",
    description: "Autonomous multi-agent code due diligence system coordinating 6 specialized agents with deterministic AST, Ruff, Radon, Pytest, and Bandit tooling, cutting scan latency from 140 seconds to 42 seconds.",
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
  const [activePoint, setActivePoint] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [scrambledText, setScrambledText] = useState("")
  const points = [
    { title: "WHO I AM", text: "I am an AI/ML and backend engineer who enjoys understanding systems from the ground up and turning complex ideas into dependable software." },
    { title: "WHAT I DO", text: "I build production-focused machine learning models, scalable backend services, and efficient infrastructure using Python, PyTorch, Go, and modern cloud tooling." },
    { title: "WHAT INTERESTS ME", text: "My interests lie in deep learning, language models, system design, performance optimization, and the engineering details that make intelligent products reliable." },
    { title: "HOW I CONTRIBUTE", text: "I contribute through rigorous problem-solving, clean and highly optimized code, practical architecture decisions, and a strong focus on building systems that work in the real world." },
  ]
  const point = points[activePoint]
  const revealNextPoint = () => {
    if (isLoading) return
    setIsLoading(true)
    const nextPoint = points[(activePoint + 1) % points.length]
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
    let frame = 0
    const scramble = window.setInterval(() => {
      frame += 1
      const revealed = Math.floor((frame / 8) * nextPoint.text.length)
      setScrambledText(nextPoint.text.split("").map((character, index) => index < revealed ? character : character === " " ? " " : characters[Math.floor(Math.random() * characters.length)]).join(""))
      if (frame >= 8) {
        window.clearInterval(scramble)
        setActivePoint((current) => (current + 1) % points.length)
        setScrambledText("")
        setIsLoading(false)
      }
    }, 55)
  }

  return <section id="summary" className="bg-white pb-8 pt-10 md:pb-10 md:pt-12"><div className="mx-auto max-w-7xl px-6"><div className="mb-6 flex items-center gap-4 font-mono text-xs tracking-[0.2em] text-gray-400"><span className="h-2 w-2 bg-black" /> PROFILE / FOUNDATIONS</div><div className="grid items-center gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10"><div className="summary-panel" onMouseEnter={revealNextPoint} onFocus={revealNextPoint} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") revealNextPoint() }} tabIndex={0} role="button" aria-label="Show next profile point" aria-live="polite"><div className="grid grid-cols-[2.25rem_1fr] gap-4"><span className="pt-1 font-mono text-sm text-gray-400">0{activePoint + 1}</span><div className={isLoading ? "summary-loading" : ""}><h3 className="summary-copy mb-4 font-mono text-base font-bold tracking-[0.16em]">{isLoading ? "LOADING" : point.title}</h3><p className="summary-copy max-w-2xl text-base leading-[1.75] text-gray-700 md:text-lg">{isLoading ? scrambledText : point.text}</p></div></div></div><article id="education" className="self-start border border-gray-200 bg-gray-50 p-5 md:p-6"><div className="mb-8 flex flex-wrap justify-between gap-3 font-mono text-xs text-gray-500"><span>2022 — 2026</span><span>GANPAT UNIVERSITY · INDIA</span></div><h3 className="font-mono text-xl font-bold leading-snug">B.TECH IN COMPUTER SCIENCE &amp; ENGINEERING</h3><p className="mt-4 font-mono text-sm leading-relaxed text-gray-600">Specialization in Big Data Analytics, with a focus on machine learning, deep learning, and artificial intelligence foundations that bring intelligent products into production.</p></article></div></div></section>
}

export default function PortfolioSections() {
  const [activeProject, setActiveProject] = useState(0)
  const [openAchievement, setOpenAchievement] = useState<string | null>(null)
  const skillGroups = [
    { title: "LANGUAGES & DATABASES", items: ["GO", "PYTHON", "C/C++", "MYSQL", "MONGODB", "SQLITE", "HIVE", "FIREBASE"] },
    { title: "LIBRARIES / FRAMEWORKS", items: ["FASTAPI", "FLASK", "PYTORCH", "PANDAS", "NUMPY", "MATPLOTLIB", "SMOLAGENTS", "LLAMAINDEX", "LANGGRAPH"] },
    { title: "DEVELOPER TOOLS", items: ["GIT", "LINUX", "AWS", "DOCKER", "POSTMAN"] },
    { title: "AI / ML", items: ["LLMs", "RAG PIPELINES", "TRANSFORMER MODELS", "LORA/QLORA", "PEFT", "SFT", "PYTORCH", "HUGGING FACE", "MODEL EVALUATION", "LANGFUSE"] },
  ]

  return (
    <>
      <Summary />
      <section id="experience" className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="py-16 md:py-20"><SectionHeading eyebrow="02 / EXPERIENCE" title="SYSTEMS IN PRODUCTION" /><ExperienceShowcase /></div>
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
      <section id="skills" className="bg-gray-50 py-24"><div className="mx-auto max-w-7xl px-6"><SectionHeading eyebrow="04 / TOOLCHAIN" title="TECHNICAL CAPABILITY" /><div className="grid gap-8 md:grid-cols-2">{skillGroups.map((group) => <div key={group.title} className="border border-gray-300 bg-white p-6"><h3 className="mb-5 font-mono text-xs tracking-[0.18em] text-gray-500">{group.title}</h3><div className="flex flex-wrap gap-2">{group.items.map((skill) => <span key={skill} className="border border-gray-300 px-3 py-2 font-mono text-xs transition-colors hover:bg-black hover:text-white">{skill}</span>)}</div></div>)}</div></div></section>
      <section id="achievements" className="bg-black py-28 text-white"><div className="mx-auto max-w-7xl px-6"><SectionHeading eyebrow="05 / ACHIEVEMENTS" title="SIGNAL ACQUIRED" inverted /><div className="grid gap-4 md:grid-cols-2"><div className="flex min-w-0 flex-col gap-4">{[
        { title: "NATIONAL FINALISTS — IBM NATIONAL HACKATHON 2025 · BENGALURU", description: "Cleared the coding round among 6,000+ candidates across India, earning finalist status. I then led my team through the national finals. Seeing my strong communication skills, IBM selected me as a testimonial speaker to address 500+ people and nearly 50 industry veterans from around the world." },
        { title: "IBM SWAP CODE COMPETITION 2022 — 2ND POSITION", description: "Refactored complex architectures under tight time constraints and built reliable logic around an unknown code environment and problem statement." },
      ].map((item, index) => <AchievementCard key={item.title} item={item} number={index === 0 ? 1 : 3} id={`achievement-${index === 0 ? 1 : 3}`} openAchievement={openAchievement} setOpenAchievement={setOpenAchievement} />)}</div><div className="flex min-w-0 flex-1 flex-col gap-4">{[
        { title: "AMD AI CONTEST 2026 — 43RD RANK NATIONWIDE", description: "Secured the 43rd rank nationwide, placing in the top 0.5% out of 10,000+ participants in Bangalore. Optimized edge-AI inference pipelines while managing strict memory overheads for efficient model deployment." },
        { title: "IBM SDE ROLE — FINAL ROUND", description: "Cleared every technical round from coding through the interview stages, demonstrating the technical rigor required to reach IBM’s final SDE interview round." },
      ].map((item, index) => <AchievementCard key={item.title} item={item} number={index === 0 ? 2 : 4} id={`achievement-${index === 0 ? 2 : 4}`} openAchievement={openAchievement} setOpenAchievement={setOpenAchievement} />)}</div></div></div>      </section>
      <section id="beyond-academics" className="bg-gray-50 py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="06 / BEYOND ACADEMICS" title="TREE OF LIFE" />
          <div className="max-w-5xl border-l border-gray-300 pl-6 font-mono md:pl-10">
            <LifeTreeItem number="01" title="CRICKET">
              <LifeDetail title="RAJASTHAN ROYALS YOUTH TALENT POOL SELECTION">I was scouted and selected for the Rajasthan Royals All India Youth Talent pool when I was just 10 years old. This was a major milestone because most of the other candidates competing for a spot were between 12 and 14 years old. Being chosen at such a young age meant I had to adapt quickly and learn how to hold my own against older athletes. It taught me discipline early on and showed me how to stay completely focused on my technique rather than being intimidated by the competition around me.</LifeDetail>
              <LifeDetail title="GUJARAT UNDER 14 NATIONAL CRICKET">A few years later I advanced to represent the state of Gujarat in Under 14 national cricket. Competing on a national stage involved rigorous training schedules and traveling for matches which completely changed my perspective on teamwork and strategy. Playing at that level required making clear and rapid decisions under high stakes pressure while representing my state against top talent. It shaped how I approach complex situations today, whether I am on the field or tackling engineering challenges.</LifeDetail>
            </LifeTreeItem>
            <LifeTreeItem number="02" title="WRITING">
              <LifeDetail title="ECHOES OF WILLOW AND LEATHER — A CRICKET POEM" />
              <LifeDetail title="HOLI — A CELEBRATION OF LOVE, LIGHT &amp; TRIUMPH" />
              <LifeDetail title="LOST IN QUIETUDE" />
              <LifeDetail title="VALUE OF TRUE CONNECTIONS" />
              <LifeDetail title="WHEN YESTERDAY FELT LIGHTER" />
              <LifeDetail title="WHISPERS OF THE SOUL — A JOURNEY OF CONNECTION" />
              <LifeDetail title="ख़बर" />
              <LifeDetail title="जबसे तुम आई हो" />
            </LifeTreeItem>
            <LifeTreeItem number="03" title="TRAVEL" description="Finding unfamiliar places, different perspectives, and stories worth carrying back home." />
            <LifeTreeItem number="04" title="READING" description="Following ideas across people, disciplines, and the quiet hours when most good questions begin." />
          </div>
        </div>
      </section>
    </>
  )
}

function AchievementCard({ item, number, id, openAchievement, setOpenAchievement }: { item: { title: string; description: string }; number: number; id: string; openAchievement: string | null; setOpenAchievement: (id: string | null) => void }) { const isOpen = openAchievement === id; return <article className={`border border-gray-700 p-6 font-mono transition-colors hover:border-white ${isOpen ? "min-h-56" : "min-h-28"}`}><div className="flex items-start justify-between gap-4"><div className="flex min-w-0 gap-4 text-sm"><span className="shrink-0 text-gray-500">0{number}</span><h3 className="leading-relaxed">{item.title}</h3></div><button type="button" aria-expanded={isOpen} aria-label={`${isOpen ? "Hide" : "Show"} ${item.title} description`} onClick={() => setOpenAchievement(isOpen ? null : id)} className="flex h-7 w-7 shrink-0 items-center justify-center border border-gray-500 bg-black text-lg leading-none text-white transition-colors hover:bg-white hover:text-black">{isOpen ? "−" : "+"}</button></div>{isOpen && <p className="mt-6 border-t border-gray-700 pt-5 text-sm leading-relaxed text-gray-300">{item.description}</p>}</article> }

function SectionHeading({ eyebrow, title, inverted = false }: { eyebrow: string; title: string; inverted?: boolean }) { return <div className="mb-16"><p className={`mb-4 font-mono text-xs tracking-[0.25em] ${inverted ? "text-gray-400" : "text-gray-500"}`}>{eyebrow}</p><h2 className="font-mono text-4xl font-light tracking-wider md:text-6xl">{title}</h2></div> }
function LifeTreeItem({ number, title, description, children }: { number: string; title: string; description?: string; children?: ReactNode }) { const [isOpen, setIsOpen] = useState(false); const branchId = `life-branch-${number}`; return <div className="relative border-b border-gray-300 last:border-b-0"><span className="absolute -left-[2.05rem] top-7 h-px w-6 bg-gray-300 md:-left-[2.55rem] md:w-8" /><button type="button" aria-expanded={isOpen} aria-controls={branchId} onClick={() => setIsOpen((open) => !open)} className="group flex w-full items-center gap-5 py-6 text-left transition-colors hover:bg-white/70"><span className={`text-sm text-gray-500 transition-transform ${isOpen ? "rotate-90" : ""}`} aria-hidden="true">▶</span><span className="text-xs text-gray-400">{number}</span><span className="text-lg tracking-[0.16em] md:text-xl">{title}</span></button>{isOpen && <div id={branchId} className="relative ml-10 mb-5 border-l border-gray-300 pl-6 text-sm leading-7 text-gray-600 md:ml-14 md:pl-8 md:text-base"><span className="absolute -left-px top-0 h-full w-px bg-gray-300" />{children ?? <p className="py-2">{description}</p>}</div>}</div> }
function LifeDetail({ title, children }: { title: string; children?: ReactNode }) { const [isOpen, setIsOpen] = useState(false); const detailId = `life-detail-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`; return <div className="relative border-t border-gray-200 first:border-t-0"><span className="absolute -left-6 top-7 h-px w-5 bg-gray-300 md:-left-8 md:w-7" /><button type="button" aria-expanded={isOpen} aria-controls={detailId} onClick={() => setIsOpen((open) => !open)} className="flex w-full items-center gap-4 py-5 text-left transition-colors hover:bg-white/60"><span className={`text-xs text-gray-500 transition-transform ${isOpen ? "rotate-90" : ""}`} aria-hidden="true">▶</span><h4 className="text-xs font-bold tracking-[0.14em] text-gray-800">{title}</h4></button>{isOpen && children && <p id={detailId} className="pb-6 pl-7 text-sm leading-7 text-gray-600 md:text-base">{children}</p>}</div> }
function ExperienceShowcase() { const [active, setActive] = useState(0); const experiences = [{ title: "AI & ML INTERN", company: "MEDSCRED", date: "OCT 2026 — PRESENT", location: "AHMEDABAD, GUJARAT", summary: "Recently joined the team to work on applied AI and machine learning systems, turning research-driven ideas into practical tools and learning from real production constraints." }, { title: "SYSTEM DESIGN ENGINEER INTERN", company: "AXENTRA OS", date: "FEB 2026 — JUL 2026", location: "REMOTE · MUMBAI, INDIA", summary: "Worked in system design and performance optimization, focusing on scalability, efficiency, and architecture improvements. Optimized performance with Redis caching, proposed workflow improvements, and designed comprehensive test cases. Scaled a high-load system from approximately 100K to 500K requests per minute by redesigning request handling, optimizing concurrency and resource utilization, and removing bottlenecks without relying on Kafka." }, { title: "BACKEND ENGINEER", company: "NUVION TECHNOLOGIES", date: "MAY 2024 — OCT 2024", location: "GANDHINAGAR, GUJARAT", summary: "Worked in a fast-paced startup environment, contributing to scalable backend systems and secure authentication. Designed complete authentication with Google OAuth, built maintainable RESTful APIs, and developed robust high-availability logic for concurrent requests. Applied token-based authentication, secure session handling, and data protection best practices while collaborating with cross-functional teams to improve reliability and performance." }]; const item = experiences[active]; return <div className="border-y border-gray-300 bg-white"><div className="grid md:grid-cols-[0.42fr_1fr]"><div className="border-b border-gray-300 md:border-b-0 md:border-r"><div className="flex items-center justify-between border-b border-gray-300 px-5 py-4 font-mono text-xs tracking-[0.2em] text-gray-500"><span>EXPERIENCE</span><span>03 ENTRIES</span></div>{experiences.map((experience, index) => <button key={experience.company} type="button" onClick={() => setActive(index)} className={`group flex w-full items-start gap-4 border-b border-gray-200 px-5 py-5 text-left transition-colors last:border-b-0 ${active === index ? "bg-gray-50" : "hover:bg-gray-50/70"}`}><span className={`mt-1 font-mono text-xs ${active === index ? "text-black" : "text-gray-400"}`}>0{index + 1}</span><span className="min-w-0"><span className={`block font-mono text-sm tracking-[0.12em] ${active === index ? "font-bold" : "text-gray-600"}`}>{experience.company}</span><span className="mt-1 block text-xs text-gray-500">{experience.title}</span></span><span className={`ml-auto mt-1 text-xs transition-transform ${active === index ? "translate-x-1 text-black" : "text-gray-300"}`} aria-hidden="true">→</span></button>)}</div><article className="flex min-h-[22rem] flex-col justify-between p-6 md:p-10"><div><div className="mb-12 flex flex-wrap justify-between gap-3 font-mono text-xs tracking-wider text-gray-500"><span>{item.date}</span><span>{item.location}</span></div><p className="mb-3 font-mono text-xs tracking-[0.2em] text-gray-500">0{active + 1} / 03</p><h3 className="max-w-xl font-mono text-2xl font-bold tracking-wide md:text-4xl">{item.title}</h3><p className="mt-3 font-mono text-sm tracking-[0.18em] text-gray-500">{item.company}</p></div><p className="mt-10 max-w-2xl text-base leading-7 text-gray-700">{item.summary}</p></article></div></div> }
function ExperienceTimeline() { const sectionRef = useRef<HTMLDivElement>(null); const [progress, setProgress] = useState(0); const experiences = [{ side: "left" as const, title: "AI & ML INTERN", company: "MEDSCRED", date: "OCTOBER 2026 — PRESENT", location: "AHMEDABAD, GUJARAT", summary: "Recently joined the team to work on applied AI and machine learning systems, turning research-driven ideas into practical tools and learning from real production constraints." }, { side: "right" as const, title: "SYSTEM DESIGN ENGINEER INTERN", company: "AXENTRA OS", date: "FEB 2026 — JUL 2026", location: "REMOTE · MUMBAI, INDIA", summary: "Worked in system design and performance optimization, focusing on scalability, efficiency, and architecture improvements. Optimized performance with Redis caching, proposed workflow improvements, and designed comprehensive test cases. Scaled a high-load system from approximately 100K to 500K requests per minute by redesigning request handling, optimizing concurrency and resource utilization, and removing bottlenecks without relying on Kafka." }, { side: "left" as const, title: "BACKEND ENGINEER", company: "NUVION TECHNOLOGIES", date: "MAY 2024 — OCT 2024", location: "GANDHINAGAR, GUJARAT", summary: "Worked in a fast-paced startup environment, contributing to scalable backend systems and secure authentication. Designed complete authentication with Google OAuth, built maintainable RESTful APIs, and developed robust high-availability logic for concurrent requests. Applied token-based authentication, secure session handling, and data protection best practices while collaborating with cross-functional teams to improve reliability and performance." }]; useEffect(() => { let frame = 0; const update = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => { const element = sectionRef.current; if (!element) return; const range = Math.max(1, element.offsetHeight - window.innerHeight); const next = Math.min(1, Math.max(0, -element.getBoundingClientRect().top / range)); setProgress(next); }); }; update(); window.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update); return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); }; }, []); const scrollIndex = progress * (experiences.length - 1); return <div ref={sectionRef} className="relative h-[300vh]"><div className="sticky top-[68px] flex h-[calc(100vh-68px)] flex-col justify-center overflow-hidden py-8"><div className="mx-auto w-full max-w-7xl px-6"><SectionHeading eyebrow="02 / EXPERIENCE" title="SYSTEMS IN PRODUCTION" /><div className="relative h-[min(50vh,26rem)] overflow-hidden"><div className="pointer-events-none absolute inset-y-0 left-3 w-px bg-gray-300 md:left-1/2 md:-translate-x-1/2" aria-hidden="true" /><div className="pointer-events-none absolute left-3 top-1/2 z-20 h-3 w-3 -translate-x-1/2 md:left-1/2 -translate-y-1/2 rounded-full border-2 border-black bg-gray-50" aria-hidden="true" /><div className="absolute inset-0 isolate">{experiences.map((item, index) => <div key={item.company} className="absolute inset-0 transition-none" style={{ transform: `translate3d(0, ${(index - scrollIndex) * 120}%, 0)`, zIndex: experiences.length - Math.abs(index - Math.round(scrollIndex)) }}><ExperienceTimelineItem {...item}>{item.summary}</ExperienceTimelineItem></div>)}</div><div className="absolute bottom-2 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.2em] text-gray-400">0{Math.min(experiences.length, Math.floor(scrollIndex) + 1)} / 03</div></div></div></div></div> } 
function ExperienceTimelineItem({ side, title, company, date, location, children }: { side: "left" | "right"; title: string; company: string; date: string; location: string; children: ReactNode }) { return <article className={`relative w-full py-8 pl-10 md:flex md:items-center md:pl-0 ${side === "right" ? "md:justify-end" : "md:justify-start"}`}><div className="w-full border-2 border-gray-300 bg-white p-7 transition-colors hover:border-black md:w-[43%] md:p-9"><div className="mb-10 flex justify-between gap-4 font-mono text-xs text-gray-500"><span>{date}</span><span className="text-right">{location}</span></div><h3 className="font-mono text-xl font-bold">{title}</h3><p className="mt-2 font-mono text-sm tracking-widest text-gray-500">{company}</p><p className="mt-8 leading-relaxed text-gray-700">{children}</p></div></article> }
function Experience({ title, company, date, location, children }: { title: string; company: string; date: string; location: string; children: ReactNode }) { return <article className="border-2 border-gray-300 bg-white p-8 hover:border-black"><div className="mb-12 flex justify-between gap-4 font-mono text-xs text-gray-500"><span>{date}</span><span className="text-right">{location}</span></div><h3 className="font-mono text-xl font-bold">{title}</h3><p className="mt-2 font-mono text-sm tracking-widest text-gray-500">{company}</p><p className="mt-8 leading-relaxed text-gray-700">{children}</p></article> }
