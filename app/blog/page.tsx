import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, BookOpen, Mail } from "lucide-react"
import { EMAIL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Writing — Prachin Nayak",
  description:
    "Notes on AI/ML systems, backend engineering, and the details behind building reliable software by Prachin Nayak.",
}

const planned = [
  "Transformer internals, from the tensor up",
  "Scaling a backend to 500K requests per minute without Kafka",
  "Speech-to-text for Indian-language clinical conversations",
]

export default function BlogPage() {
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
              Writing / 2026
            </p>

            <h1 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">
              Notes worth putting down.
            </h1>

            <p className="mt-5 max-w-xl text-pretty font-mono text-sm leading-relaxed text-gray-500">
              Essays on AI/ML systems, backend engineering, and the details behind building
              reliable software from the ground up. The first pieces are being written now.
            </p>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-gray-100 bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em]">
                    Status
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-emerald-600">
                    <span className="relative flex size-1.5">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
                    </span>
                    Live
                  </span>
                </div>
                <p className="mt-3 font-mono text-xs leading-relaxed text-gray-500">
                  Writing in progress. The first essays land here soon.
                </p>
              </div>

              <a
                href={`mailto:${EMAIL}?subject=Topic%20idea%20for%20your%20writing`}
                className="group flex flex-col justify-between rounded-lg border border-gray-100 bg-white p-4 shadow-sm transition-all duration-300 hover:border-blue-500/30 hover:shadow"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em]">
                    Suggest a topic
                  </span>
                  <Mail className="size-4 text-gray-400 transition-colors group-hover:text-blue-600" />
                </div>
                <div className="mt-6 flex items-end justify-between gap-3">
                  <p className="font-mono text-xs leading-relaxed text-gray-500">
                    Something you want written about? Send it over.
                  </p>
                  <ArrowUpRight className="size-4 shrink-0 text-gray-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600" />
                </div>
              </a>
            </div>

            <div className="mt-12">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400">
                Planned notes
              </p>
              <ul className="mt-3 border-y border-gray-100">
                {planned.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-4 border-b border-gray-100 py-3 last:border-b-0"
                  >
                    <span className="font-mono text-[10px] text-gray-300">
                      0{index + 1}
                    </span>
                    <span className="text-sm text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/"
              className="mt-10 inline-flex h-9 items-center gap-2 rounded-md border border-gray-200 bg-white px-4 text-sm font-medium shadow-sm transition-colors hover:bg-gray-50"
            >
              <ArrowLeft className="size-4" />
              Back to portfolio
            </Link>
          </section>

          <footer className="mt-16 border-t border-gray-100 pt-6">
            <div className="flex flex-col gap-3 font-mono text-[11px] text-gray-400 sm:flex-row sm:items-center sm:justify-between">
              <p>© 2026 Prachin Nayak</p>
              <a
                className="link-dash transition-colors hover:text-gray-950"
                href={`mailto:${EMAIL}`}
              >
                {EMAIL}
              </a>
            </div>
          </footer>
        </div>
      </div>
    </main>
  )
}
