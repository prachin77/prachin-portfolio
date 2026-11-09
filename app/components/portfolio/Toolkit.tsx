import { skillGroups } from "@/lib/content"
import Reveal from "./Reveal"
import SectionHeading from "./SectionHeading"

export default function Toolkit() {
  return (
    <section id="toolkit" className="scroll-mt-20">
      <SectionHeading>Toolkit</SectionHeading>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={index * 55}>
            <div className="h-full rounded-lg border border-gray-100 bg-white p-4 shadow-sm transition-all duration-300 hover:border-blue-500/25 hover:shadow">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-950">
                  {group.title}
                </h3>
                <span className="font-mono text-[10px] text-gray-300">
                  0{index + 1}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-md bg-gray-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
