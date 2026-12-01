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
      "TransformerFromScratch is a from-scratch PyTorch implementation of the original encoder–decoder Transformer from Attention Is All You Need, trained for English → Hindi translation. There are no prebuilt transformer layers: embeddings, sinusoidal positional encoding, scaled dot-product multi-head attention, layer norm, residual blocks, masking, the encoder/decoder stacks, and the training loop are all written directly in the repository.",
      "The architecture follows the paper closely. Input embeddings are scaled by sqrt(d_model), and a fixed sinusoidal positional encoding is registered as a buffer rather than learned. Each attention block projects the input into queries, keys, and values, splits d_model into h heads of size d_model / h (64 for the paper-sized model), applies scaled dot-product attention with an optional mask, concatenates the heads, and projects back with W_o. The decoder uses a causal mask for self-attention and a padding mask for cross-attention over the encoder output. Every sublayer is wrapped in a residual connection; this implementation uses pre-norm residual blocks, while the original paper uses post-norm. The feed-forward block is Linear(d_model → d_ff) → ReLU → Dropout → Linear(d_ff → d_model), and the final projection returns raw logits because CrossEntropyLoss applies log-softmax internally.",
      "The model is assembled from small nn.Module building blocks: InputEmbeddings, PositionalEncoding, LayerNorm, FeedForwardBlock, MultiHeadAttentionBlock, ResidualConnection, EncoderBlock/Encoder, DecoderBlock/Decoder, ProjectionLayer, and a Transformer wrapper. The wrapper exposes encode, decode, and project separately so inference can encode the source once and reuse that output for every generated token, and so attention scores can be inspected later. A single forward() still chains the three steps for training, which keeps the whole pass inside one autocast block.",
      "At the paper-sized configuration (d_model = 512, N = 6 encoder and 6 decoder layers, h = 8 heads, d_ff = 512, dropout = 0.01) with a 30k word-level vocabulary, the model has 71,357,744 parameters — about 71.4M. The six encoder blocks account for 9.47M, the six decoder blocks for 15.78M, the two embeddings for 30.72M, and the output projection for 15.39M. Roughly 65% of the parameters sit in the vocabulary, which is why vocab size dominates both memory use and the cost of each step. The positional encoding is a fixed buffer with zero parameters.",
      "The data pipeline uses cfilt/iitb-english-hindi, the IIT Bombay English–Hindi parallel corpus (1,659,083 training pairs, CC BY-NC 4.0). The dataset is shuffled with seed 42 and capped at 50,000 pairs for the reference run, then split 90/10 into train and validation. Tokenization is WordLevel with a Whitespace pre-tokenizer, min_frequency = 2, and the special tokens [UNK], [PAD], [SOS], and [EOS]. Every sample is padded to seq_len: encoder input is [SOS] tokens [EOS] [PAD]…, decoder input is [SOS] tokens [PAD]…, and the label is the same target sequence shifted by one. The encoder receives a padding mask; the decoder receives a padding mask combined with a causal mask.",
      "Training uses CrossEntropyLoss with ignore_index set to [PAD] and label_smoothing = 0.1, Adam with eps = 1e-9 and foreach = False, and the paper's Noam learning-rate schedule: lr(step) = d_model^-0.5 · min(step^-0.5, step · warmup^-1.5), with 4,000 warmup steps. For d_model = 512 the peak learning rate is about 6.99e-4 at step 4,000, after which it decays with the inverse square root of the step. Mixed precision (fp16 autocast plus GradScaler) keeps the matmuls on the T4's tensor cores while leaving softmax, layer norm, and the loss in fp32; the measured throughput was about 4.5 iterations per second with AMP versus about 2.5 in fp32.",
      "The reference run trained on the 50k-pair subset for 20 epochs. With seq_len = 350, batch size 8, and the measured 4.54 iterations per second, that worked out to roughly 5,625 steps per epoch, about 20.7 minutes per epoch, and around 6.9 hours total on a single T4. Training loss moved from 5.44 to 3.86, but it remained noisy (roughly 3.86–5.53 across the run). After every epoch the model, optimizer state, epoch, and global step are checkpointed, so a crashed run can resume from the exact schedule position instead of restarting warmup.",
      "Inference is greedy: encode the source once, start the decoder with [SOS], project the last decoder state, take the argmax token, append it, and repeat until [EOS] or max_len. A repetition penalty of 2.0 is applied during validation because an undertrained model tends to loop on the most frequent token; it is a readability aid, not a training fix. Beam search is not implemented. Validation currently decodes only two samples per epoch, so the printed translations are a sanity check rather than a quality metric.",
      "This is a learning build, not a tuned translation system. The main limitations are the 50k-pair training subset (out of 1.66M), the 20-epoch budget, the lack of BLEU/chrF evaluation, and padding every sample to the full sequence length. The next steps are the full corpus, more epochs, a BPE tokenizer instead of word-level, full validation loss/perplexity, BLEU/chrF with sacrebleu, attention heatmaps for encoder self-attention and decoder cross-attention, gradient-norm logging, and a few source/target/prediction samples in TensorBoard. Working through the shapes, masks, and residual paths by hand is the part that made the paper click.",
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

