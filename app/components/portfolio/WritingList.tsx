"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { posts } from "@/lib/content"
import Reveal from "./Reveal"

const TABS = ["All", "Writing"] as const
type Tab = (typeof TABS)[number]

export default function WritingList() {
  const [active, setActive] = useState<Tab>("All")
  const visible = posts

  return (
    <div>
      <div
        role="tablist"
        aria-label="Writing categories"
        className="flex items-center gap-5 border-b border-gray-200"
      >
        {TABS.map((tab, index) => (
          <div key={tab} className="flex items-center gap-5">
            {index > 0 && (
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-blue-500"
              />
            )}
            <button
              type="button"
              role="tab"
              aria-selected={active === tab}
              onClick={() => setActive(tab)}
              className={`relative pb-3 text-sm transition-colors ${
                active === tab
                  ? "text-gray-950"
                  : "text-gray-500 hover:text-gray-950"
              }`}
            >
              {tab}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-px bg-gray-950 transition-opacity ${
                  active === tab ? "opacity-100" : "opacity-0"
                }`}
              />
            </button>
          </div>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="mt-6 rounded-lg border border-dashed border-gray-200 bg-gray-50/50 px-5 py-8 text-center">
          <p className="text-sm font-medium text-gray-950">No writing yet.</p>
          <p className="mt-1 font-mono text-xs text-gray-500">
            The first write-ups are in progress.
          </p>
        </div>
      ) : (
        <ul className="border-y border-gray-200">
          {visible.map((post, index) => (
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
                <span
                  className="relative top-[-1px] size-2 rounded-full bg-blue-500"
                  aria-hidden="true"
                />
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
    </div>
  )
}
