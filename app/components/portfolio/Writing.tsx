import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { posts } from "@/lib/content"
import Reveal from "./Reveal"
import SectionHeading from "./SectionHeading"

export default function Writing() {
  return (
    <section id="writing" className="scroll-mt-20">
      <div className="mb-5 flex items-end justify-between gap-4">
        <SectionHeading>Writing</SectionHeading>
        <Link
          href="/blog"
          className="mb-2 inline-flex shrink-0 items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-400 transition-colors hover:text-blue-600"
        >
          All posts
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-200 bg-gray-50/50 px-5 py-8 text-center">
          <p className="text-sm font-medium text-gray-950">No posts yet.</p>
          <p className="mt-1 font-mono text-xs text-gray-500">
            The first write-ups are in progress.
          </p>
        </div>
      ) : (
        <ul className="border-y border-gray-200">
          {posts.map((post, index) => (
            <Reveal
              as="li"
              key={post.slug}
              delay={index * 55}
              className="border-b border-gray-100 last:border-b-0"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="group grid grid-cols-[10px_minmax(0,1fr)_auto] items-baseline gap-x-3 py-3.5 transition-colors hover:text-blue-700 sm:gap-x-4"
              >
                <span className="relative top-[-1px] size-2 rounded-full bg-blue-500" aria-hidden="true" />
                <span className="min-w-0 text-sm leading-relaxed">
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
            </Reveal>
          ))}
        </ul>
      )}
    </section>
  )
}
