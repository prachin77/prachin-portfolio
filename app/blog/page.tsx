import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Blog | Prachin Nayak",
  description: "Writing on AI/ML, backend systems, and engineering practice by Prachin Nayak.",
}

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <header className="border-b-2 border-black bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-mono text-xl font-bold tracking-wider">
            PN<span className="font-light">/SYSTEMS</span>
          </Link>
          <Link href="/" className="font-mono text-xs tracking-[0.2em] text-gray-500 transition-colors hover:text-black">
            BACK TO HOME ↗
          </Link>
        </div>
      </header>

      <section
        className="relative flex min-h-[calc(100vh-73px)] items-center justify-center overflow-hidden px-6 py-24 text-black"
        style={{
          backgroundImage: "radial-gradient(circle,currentColor 1px,transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      >
        <div className="absolute inset-0 bg-white/80" aria-hidden="true" />
        <div className="relative z-10 w-full max-w-4xl border-2 border-black bg-white px-7 py-16 text-center shadow-[12px_12px_0_#000] md:px-16 md:py-24">
          <p className="mb-8 font-mono text-xs tracking-[0.3em] text-gray-500">06 / BLOG</p>
          <h1 className="font-mono text-5xl font-light tracking-tight md:text-8xl">COMING SOON</h1>
          <div className="mx-auto my-10 h-px w-24 bg-black" />
          <p className="mx-auto max-w-xl font-mono text-sm leading-7 text-gray-600 md:text-base">
            Notes on AI/ML systems, backend engineering, and the details behind building reliable software from the ground up.
          </p>
          <Link href="/" className="mt-12 inline-flex border-2 border-black bg-black px-7 py-4 font-mono text-xs tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-black">
            RETURN TO PORTFOLIO ↗
          </Link>
        </div>
      </section>
    </main>
  )
}
