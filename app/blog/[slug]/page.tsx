import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react"
import { notFound } from "next/navigation"
import { posts } from "@/lib/content"

type PostPageProps = {
  params: Promise<{ slug: string }>
}

async function getPost(slug: string) {
  return posts.find((post) => post.slug === slug)
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    return { title: "Writing not found — Prachin Nayak" }
  }

  return {
    title: `${post.title} — Prachin Nayak`,
    description: post.excerpt,
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) notFound()

  return (
    <main className="min-h-screen bg-white text-gray-950">
      <div className="mx-auto w-full max-w-[992px] px-5 pb-24 pt-16 sm:px-8 lg:px-12">
        <div className="mx-auto w-full max-w-4xl">
          <header className="flex items-center justify-between gap-4">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 font-mono text-sm text-gray-500 transition-colors hover:text-gray-950"
            >
              <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
              All writing
            </Link>

            <Link href="/" className="flex items-center gap-2.5">
              <span className="size-2 rounded-full bg-blue-600" />
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-gray-500">
                Prachin Nayak
              </span>
            </Link>
          </header>

          <article className="mx-auto mt-20 max-w-2xl sm:mt-28">
            <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-gray-400">
              <BookOpen className="size-3.5" />
              Writing / {post.date}
            </p>
            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-gray-950 sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 font-mono text-sm leading-relaxed text-gray-500">
              {post.excerpt}
            </p>

            <div className="mt-10 space-y-6 border-t border-gray-200 pt-8 text-base leading-8 text-gray-700">
              {post.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <a
              href={post.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-2 border-b border-gray-200 pb-1 font-mono text-xs text-gray-500 transition-colors hover:border-blue-500 hover:text-blue-700"
            >
              {post.sourceLabel ?? "View the original"}
              <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </article>

          <footer className="mt-20 border-t border-gray-100 pt-6">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 font-mono text-sm text-gray-500 transition-colors hover:text-gray-950"
            >
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
              All writing
            </Link>
          </footer>
        </div>
      </div>
    </main>
  )
}
