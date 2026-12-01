export const profile = {
  name: "Prachin Nayak",
  role: "AI & ML",
  tagline:
    "AI & ML · Transformers, LLMs/SLMs, agentic systems, and the infrastructure beneath them",
  about:
    "I'm an AI/ML engineer who likes understanding systems from the ground up. At Medscred I'm working on AI applications for healthcare, exploring how machine learning can support real-world care. Before that, I scaled a high-load system from ~100K to 500K requests per minute at Axentra OS, and built secure authentication and REST APIs at Nuvion Technologies. My work sits between transformer internals, agentic systems, and the infrastructure that makes them reliable in production.",
  moreAbout: [
    {
      title: "The work",
      body: "Production-focused machine learning, scalable systems, and the infrastructure underneath them. I care about clean architecture, performance under load, and systems that behave predictably in the real world.",
    },
    {
      title: "The interests",
      body: "Deep learning, language models, inference optimisation, and building agentic systems that actually work end to end.",
    },
    {
      title: "The foundation",
      body: "B.Tech in Computer Science & Engineering with a specialisation in Big Data Analytics at Ganpat University, 2022 – 2026.",
    },
    {
      title: "Before code",
      body: "When I was 10 I was scouted by the Rajasthan Royals for their All India Youth Talent pool and spent years representing Gujarat in Under-14 national cricket. Competing against older athletes on a national stage taught me how to lead teams and make clear decisions when the stakes are high.",
    },
  ],
}

export type Experience = {
  company: string
  role: string
  period: string
  location: string
  summary: string
  logo: "medscred" | "axentra" | "nuvion"
  current?: boolean
}

export const experiences: Experience[] = [
  {
    company: "Medscred",
    role: "AI & ML Intern",
    period: "Oct 2026 – Present",
    location: "Ahmedabad, Gujarat",
    summary:
      "Contributing to healthcare-focused AI initiatives and helping turn promising ideas into practical, reliable tools for clinical settings.",
    logo: "medscred",
    current: true,
  },
  {
    company: "Axentra OS",
    role: "System Design Engineer Intern",
    period: "Feb 2026 – Apr 2026",
    location: "Remote",
    summary:
      "Improved system performance by introducing Redis caching, simplifying request processing, and removing bottlenecks. Helped scale the backend from ~100K to 500K requests per minute without Kafka, with reliability backed by comprehensive test cases.",
    logo: "axentra",
  },
  {
    company: "Nuvion Technologies",
    role: "Backend Engineer",
    period: "May 2024 – Oct 2024",
    location: "Gandhinagar, Gujarat",
    summary:
      "Designed a secure authentication system with Google OAuth, built maintainable RESTful APIs, and implemented high-availability logic for concurrent requests. Worked across token-based auth, session handling, and data protection in a fast-moving startup.",
    logo: "nuvion",
  },
]

export type Project = {
  name: string
  stack: string[]
  description: string
  metric: string
  href: string
}

export const projects: Project[] = [
  {
    name: "Gaia Agent",
    stack: ["LangGraph", "Groq", "Gemini", "Gradio", "Python"],
    description:
      "Autonomous multimodal ReAct agent solving GAIA benchmark tasks with web search, file processing, Python execution, vision, and audio transcription. Combined Groq, Whisper, and Gemini routing with payload pruning and deterministic answer normalisation. Earned the Hugging Face Agents Course certificate.",
    metric: "30% exact-match",
    href: "https://github.com/prachin77/GAIA-Benchmark-System",
  },
  {
    name: "TransformerFromScratch",
    stack: ["PyTorch", "AMP", "TensorBoard", "Python"],
    description:
      "71.4M-parameter encoder–decoder Transformer built from scratch for English–Hindi translation: multi-head attention, positional encoding, cross-attention, masking, and residual connections without prebuilt Transformer layers. Trained on 50K pairs for 20 epochs on a T4 in 6.9 hours.",
    metric: "Loss 5.44 → 3.86",
    href: "https://github.com/prachin77/TransformerFromScratch",
  },
  {
    name: "10.8M Parameter GPT",
    stack: ["PyTorch", "AdamW", "Deep Learning"],
    description:
      "Decoder-only Transformer with 6 layers, 6 attention heads, and 384-dimensional embeddings, trained on ~700K characters for 5,000 iterations. Full training and inference pipeline with causal self-attention and character-level generation.",
    metric: "Loss 4.53 → 0.48",
    href: "https://github.com/prachin77/LLM",
  },
  {
    name: "RepoJudge",
    stack: ["LangGraph", "FastAPI", "Docker", "Groq", "React"],
    description:
      "Autonomous multi-agent code due-diligence system coordinating six specialised agents with deterministic AST, Ruff, Radon, Pytest, and Bandit tooling. Cut scan latency from 140 seconds to 42 seconds.",
    metric: "Latency −65%",
    href: "https://github.com/prachin77/hack-micro1",
  },
]

export const skillGroups = [
  {
    title: "Languages & DBs",
    items: [
      "Go",
      "Python",
      "C/C++",
      "MySQL",
      "MongoDB",
      "SQLite",
      "Hive",
      "Firebase",
    ],
  },
  {
    title: "Libraries / Frameworks",
    items: [
      "FastAPI",
      "Flask",
      "PyTorch",
      "Pandas",
      "Numpy",
      "Langgraph",
      "LlamaIndex",
      "Smolagents",
    ],
  },
  {
    title: "Developer Tools",
    items: ["Git", "Linux", "AWS", "Postman"],
  },
  {
    title: "AI / ML",
    items: [
      "PyTorch",
      "Transformers",
      "PEFT",
      "SFT",
      "HuggingFace Libraries",
      "LangFuse",
    ],
  },
]

export type Achievement = {
  title: string
  meta: string
  description: string
  brand: "ibm" | "amd"
}

export const achievements: Achievement[] = [
  {
    title: "IBM National Hackathon 2025",
    meta: "National Finalist · Team Leader",
    description:
      "Cleared the coding round among 6,000+ candidates across India, led the team through the national finals in Bengaluru, and was selected by IBM as a testimonial speaker to address 500+ people and nearly 50 industry veterans.",
    brand: "ibm",
  },
  {
    title: "AMD AI Contest 2026",
    meta: "43rd Rank Nationwide",
    description:
      "Placed in the top 0.5% of 10,000+ participants in Bangalore, optimising edge-AI inference pipelines under strict memory constraints.",
    brand: "amd",
  },
  {
    title: "IBM Swap Code Competition 2022",
    meta: "2nd Position",
    description:
      "Refactored complex architectures under tight time constraints and built reliable logic around an unknown code environment and problem statement.",
    brand: "ibm",
  },
  {
    title: "IBM SDE Role",
    meta: "Final Interview Round",
    description:
      "Cleared every technical round from coding through interviews, reaching IBM's final SDE interview round.",
    brand: "ibm",
  },
]

export type WritingPost = {
  slug: string
  title: string
  excerpt: string
  date: string
  sourceUrl: string
  sourceLabel?: string
  paragraphs: string[]
}

export const posts: WritingPost[] = [
  {
    slug: "transformer-from-scratch",
    title: "Building the Transformer from Scratch in PyTorch",
    excerpt:
      "A from-scratch encoder–decoder Transformer for English → Hindi translation — attention, positional encoding, masking, and training written directly in PyTorch.",
    date: "01 Dec 2026",
    sourceUrl: "https://github.com/prachin77/TransformerFromScratch",
    sourceLabel: "View the project on GitHub",
    paragraphs: [
      "TransformerFromScratch is a from-scratch PyTorch implementation of the original encoder–decoder Transformer from Attention Is All You Need, trained for English → Hindi translation. Attention, sinusoidal positional encoding, layer norm, residual blocks, masking, and the training loop are written directly — no prebuilt transformer layers.",
      "The paper-sized configuration (d_model 512, 6 layers, 8 heads, d_ff 512) comes to 71.4M parameters with a 30k word-level vocabulary. The reference run trained on a 50k-pair subset of the IIT Bombay English–Hindi corpus for 20 epochs — about 6.9 hours on a single T4 — and brought the loss from 5.44 down to 3.86.",
      "It's a learning build rather than a tuned translation system: full BLEU/chrF evaluation is still on the list, along with the full 1.66M-pair corpus and a BPE tokenizer.",
    ],
  },
]

export const education = {
  school: "Ganpat University",
  period: "2022 – 2026",
  degree: "B.Tech in Computer Science & Engineering",
  detail:
    "Specialisation in Big Data Analytics, with a focus on machine learning & deep learning.",
  location: "Gujarat, India",
}

