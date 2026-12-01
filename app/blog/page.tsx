import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, BookOpen, FileText } from "lucide-react"
import { posts } from "@/lib/content"

const REPO_URL = "https://github.com/prachin77/TransformerFromScratch"

export const metadata: Metadata = {
  title: "Posts — Prachin Nayak",
  description:
    "Posts on AI, machine learning, and ideas explored through code by Prachin Nayak.",
}

type PostsPageProps = {
  searchParams: Promise<{ filter?: string }>
}

export default async function PostsPage({ searchParams }: PostsPageProps) {
  const { filter } = await searchParams
  const activeFilter = filter === "posts" ? "posts" : "all"

  return (
    <main className="min-h-screen bg-white text-gray-950">
      <div className="mx-auto w-full max-w-[992px] px-5 pb-24 pt-16 sm:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-4xl">
          <header className="flex items-center justify-between gap-4">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 font-mono text-sm text-gray-500 transition-colors hover:text-gray-950"
            >
              <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
              Back to portfolio
            </Link>

            <Link href="/" className="flex items-center gap-2.5">
              <span className="size-2 rounded-full bg-blue-600" />
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-gray-500">
                Prachin Nayak
              </span>
            </Link>
          </header>

          <section className="mt-20 sm:mt-28">
            <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-gray-400">
              <BookOpen className="size-3.5" />
              Writing / Posts
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">
              Posts
            </h1>

            <div className="mt-5 max-w-2xl space-y-4 text-pretty font-mono text-sm leading-relaxed text-gray-500">
              <p>
                I built TransformerFromScratch as a from-scratch PyTorch
                implementation of the original encoder–decoder Transformer from{" "}
                <span className="italic">Attention Is All You Need</span>, trained
                for English → Hindi translation. Attention, sinusoidal positional
                encoding, layer norm, residual blocks, masking, and the training
                loop are written directly — no prebuilt transformer layers.
              </p>
              <p>
                The paper-sized configuration (d_model 512, 6 layers, 8 heads,
                d_ff 512) comes to 71.4M parameters with a 30k word-level
                vocabulary. The reference run trained on a 50k-pair subset of the
                IIT Bombay English–Hindi corpus for 20 epochs — about 6.9 hours on
                a single T4 — and brought the loss from 5.44 down to 3.86.
              </p>
              <p>
                It&apos;s a learning build rather than a tuned translation system:
                full BLEU/chrF evaluation is still on the list, along with the full
                1.66M-pair corpus and a BPE tokenizer. I&apos;ll write up the parts
                that were most useful to work through here.
              </p>
            </div>

            <nav aria-label="Post categories" className="mt-8 flex items-center gap-5 border-b border-gray-200">
              <Link
                href="/blog"
                aria-current={activeFilter === "all" ? "page" : undefined}
                className={`relative pb-3 text-sm transition-colors ${activeFilter === "all" ? "text-gray-950" : "text-gray-500 hover:text-gray-950"}`}
              >
                All
                {activeFilter === "all" && <span className="absolute inset-x-0 bottom-0 h-px bg-gray-950" />}
              </Link>
              <Link
                href="/blog?filter=posts"
                aria-current={activeFilter === "posts" ? "page" : undefined}
                className={`relative inline-flex items-center gap-2 pb-3 text-sm transition-colors ${activeFilter === "posts" ? "text-gray-950" : "text-gray-500 hover:text-gray-950"}`}
              >
                <span className="size-2 rounded-full bg-blue-500" aria-hidden="true" />
                Posts
                {activeFilter === "posts" && <span className="absolute inset-x-0 bottom-0 h-px bg-gray-950" />}
              </Link>
            </nav>

            {posts.length === 0 ? (
              <div className="mt-8 rounded-lg border border-dashed border-gray-200 bg-gray-50/50 px-6 py-14 text-center">
                <FileText className="mx-auto size-5 text-gray-300" strokeWidth={1.75} />
                <p className="mt-4 text-sm font-medium text-gray-950">No posts yet.</p>
                <p className="mx-auto mt-2 max-w-sm font-mono text-xs leading-relaxed text-gray-500">
                  The first write-ups are in progress. For now, the code behind them
                  lives on GitHub.
                </p>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-gray-400 transition-colors hover:text-blue-600"
                >
                  TransformerFromScratch
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            ) : (
              <ul className="mt-0 border-y border-gray-200">
                {posts.map((post, index) => (
                  <li key={post.slug} className="border-b border-gray-100 last:border-b-0">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="group grid grid-cols-[10px_minmax(0,1fr)_auto] items-baseline gap-x-3 py-4 transition-colors hover:text-blue-700 sm:gap-x-4"
                    >
                      <span className="relative top-[-1px] size-2 rounded-full bg-blue-500" aria-hidden="true" />
                      <span className="min-w-0 text-sm leading-relaxed">
                        <span className="mr-1 font-mono text-[10px] text-gray-300">0{index + 1}</span>
                        <span className="font-medium text-gray-950 group-hover:text-blue-700">
                          {post.title}
                        </span>
                        <span className="text-gray-500"> — {post.excerpt}</span>
                      </span>
                      <span className="hidden items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-gray-400 sm:inline-flex">
                        {post.date}
                        <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            <Link
              href="/"
              className="mt-10 inline-flex h-9 items-center gap-2 rounded-md border border-gray-200 bg-white px-4 text-sm font-medium shadow-sm transition-colors hover:bg-gray-50"
            >
              <ArrowLeft className="size-4" />
              Back to portfolio
            </Link>
          </section>

          <footer className="mt-16 border-t border-gray-100 pt-6">
            <p className="font-mono text-[11px] text-gray-400">© 2026 Prachin Nayak</p>
          </footer>
        </div>
      </div>
    </main>
  )
}
