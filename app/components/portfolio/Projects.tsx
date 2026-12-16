import { ArrowUpRight, Github } from "lucide-react"
import { projects } from "@/lib/content"
import { GITHUB } from "@/lib/site"
import Reveal from "./Reveal"
import SectionHeading from "./SectionHeading"

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20">
      <SectionHeading>Selected Projects</SectionHeading>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.name} delay={index * 55}>
            <div className="flex h-full flex-col rounded-lg border border-gray-100 bg-white p-4 shadow-sm transition-all duration-300 hover:border-gray-200 hover:shadow">
              <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
                <div className="flex min-w-0 items-baseline gap-2">
                  <span className="font-mono text-[10px] text-gray-400">
                    0{index + 1}
                  </span>
                  <h3 className="text-base font-semibold tracking-tight text-gray-950">
                    {project.name}
                  </h3>
                </div>
                {(project.status || project.metric) && (
                  <span
                    className={`ml-auto shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      project.status === "in-progress"
                        ? "border-red-200 bg-red-50 text-red-700"
                        : "border-gray-200 text-gray-600"
                    }`}
                  >
                    {project.status === "in-progress" ? "In Progress" : project.metric}
                  </span>
                )}
              </div>

              <p className="mt-2 font-mono text-xs leading-relaxed text-gray-500">
                {project.description}
              </p>

              <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                <div className="flex flex-wrap gap-1">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center rounded-md bg-gray-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} — open repository on GitHub`}
                  className="group/repo inline-flex shrink-0 items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-gray-400 transition-colors hover:text-blue-600"
                >
                  Repo
                  <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/repo:-translate-y-0.5 group-hover/repo:translate-x-0.5" />
                </a>
              </div>
            </div>
          </Reveal>
        ))}

        <Reveal className="sm:col-span-2">
          <a
            href={`${GITHUB}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-lg border border-dashed border-gray-200 bg-gray-50/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/30 hover:bg-white hover:shadow-sm"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-gray-200 bg-white text-gray-500 shadow-sm transition-colors group-hover:border-blue-500/30 group-hover:text-blue-600">
                <Github className="size-4" strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold tracking-tight text-gray-950">
                  For more project references
                </p>
                <p className="mt-0.5 font-mono text-[11px] leading-relaxed text-gray-500">
                  Browse the rest of my repositories on GitHub.
                </p>
              </div>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-gray-400 transition-colors group-hover:text-blue-600">
              <span className="hidden sm:inline">Open&nbsp;GitHub</span>
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
