import { ArrowUp } from "lucide-react"
import { EMAIL, GITHUB, LINKEDIN } from "@/lib/site"

export default function Footer() {
  return (
    <footer className="mt-14 border-t border-gray-100 pt-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[11px] text-gray-400">
          © 2026 Prachin Nayak <span className="px-1 text-gray-300">·</span> Built from
          first principles
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-gray-500">
          <a className="link-dash transition-colors hover:text-gray-950" href={`mailto:${EMAIL}`}>
            Email
          </a>
          <a
            className="link-dash transition-colors hover:text-gray-950"
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            className="link-dash transition-colors hover:text-gray-950"
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="group inline-flex items-center gap-1 transition-colors hover:text-gray-950"
            href="#top"
          >
            Back to top
            <ArrowUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
