import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import SectionHeading from "./SectionHeading"
import WritingList from "./WritingList"

export default function Writing() {
  return (
    <section id="writing" className="scroll-mt-20">
      <div className="mb-5 flex items-end justify-between gap-4">
        <SectionHeading>Writing</SectionHeading>
        <Link
          href="/blog"
          className="mb-2 inline-flex shrink-0 items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-400 transition-colors hover:text-blue-600"
        >
          All writing
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>

      <WritingList />
    </section>
  )
}
