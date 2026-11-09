import { GraduationCap } from "lucide-react"
import { education } from "@/lib/content"
import Reveal from "./Reveal"
import SectionHeading from "./SectionHeading"

export default function Education() {
  return (
    <section id="education" className="scroll-mt-20">
      <SectionHeading>Education</SectionHeading>

      <Reveal>
        <div className="rounded-lg border border-gray-100 bg-white p-4 shadow-sm transition-shadow hover:shadow">
          <div className="flex items-start gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-md border border-gray-200 bg-gray-50 text-gray-700">
              <GraduationCap className="size-4" strokeWidth={2} />
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-semibold leading-none text-gray-950">
                  {education.school}
                </h3>
                <div className="text-sm tabular-nums text-gray-500">
                  {education.period}
                </div>
              </div>

              <p className="mt-2 font-mono text-sm font-medium text-gray-950">
                {education.degree}
              </p>
              <p className="mt-2 font-mono text-xs leading-relaxed text-gray-500">
                {education.detail}
              </p>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-gray-400">
                {education.location}
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
