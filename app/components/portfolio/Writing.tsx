import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { writing } from "@/lib/content"
import Reveal from "./Reveal"
import SectionHeading from "./SectionHeading"

export default function Writing() {
  return (
    <section id="writing" className="scroll-mt-20">
      <SectionHeading>Writing</SectionHeading>

      <Reveal>
        <Link
          href={writing.href}
          className="group flex flex-col justify-between gap-6 rounded-lg border border-gray-100 bg-white p-4 shadow-sm transition-all duration-300 hover:border-blue-500/30 hover:shadow sm:flex-row sm:items-end"
        >
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gray-400">
              {writing.meta}
            </p>
            <h3 className="mt-2 text-base font-semibold tracking-tight text-gray-950">
              {writing.title}
            </h3>
            <p className="mt-2 max-w-xl font-mono text-xs leading-relaxed text-gray-500">
              {writing.description}
            </p>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-gray-400 transition-colors group-hover:text-blue-600">
            Read notes
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </Link>
      </Reveal>
    </section>
  )
}
