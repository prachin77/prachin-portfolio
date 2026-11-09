import { experiences } from "@/lib/content"
import BrandLogo from "./BrandLogo"
import Reveal from "./Reveal"
import SectionHeading from "./SectionHeading"

export default function Experience() {
  return (
    <section id="work" className="scroll-mt-20">
      <SectionHeading>Work Experience</SectionHeading>

      <div className="mt-6">
        {experiences.map((experience, index) => (
          <Reveal
            key={experience.company}
            className="relative"
            delay={index * 70}
          >
            {index < experiences.length - 1 ? (
              <div className="absolute left-5 top-10 h-[calc(100%-2.5rem)] w-px bg-gray-200" />
            ) : null}

            <div className="group flex gap-4">
              <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white shadow-md">
                <BrandLogo brand={experience.logo} className="size-5" />
                {experience.current ? (
                  <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-white bg-emerald-500" />
                ) : null}
              </div>

              <div className="min-w-0 flex-1 pb-2">
                <div className="rounded-lg border border-gray-100 bg-white p-4 shadow-sm transition-all duration-300 group-hover:border-blue-500/25 group-hover:shadow">
                  <div className="mb-1 flex flex-col justify-between gap-2 md:flex-row md:items-center">
                    <h3 className="text-base font-semibold text-gray-950">
                      {experience.company}
                    </h3>
                    <div className="text-sm tabular-nums text-gray-500">
                      {experience.period}
                    </div>
                  </div>

                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-sm font-medium text-gray-950">
                      {experience.role}
                    </span>
                    <span className="ml-auto inline-flex items-center rounded-md border border-gray-200 px-2 py-0.5 font-mono text-xs font-semibold text-gray-600">
                      {experience.location}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-gray-500">
                    {experience.summary}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
