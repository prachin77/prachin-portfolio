import { achievements } from "@/lib/content"
import BrandLogo from "./BrandLogo"
import Reveal from "./Reveal"
import SectionHeading from "./SectionHeading"

export default function Recognition() {
  return (
    <section id="recognition" className="scroll-mt-20">
      <SectionHeading>Recognition</SectionHeading>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {achievements.map((item, index) => (
          <Reveal key={item.title} delay={index * 55}>
            <div className="h-full rounded-lg border border-gray-100 bg-white p-4 shadow-sm transition-all duration-300 hover:border-blue-500/25 hover:shadow">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white shadow-md">
                  <BrandLogo brand={item.brand} className="size-5" />
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-semibold tracking-tight text-gray-950">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[11px] font-medium text-blue-600">
                    {item.meta}
                  </p>
                </div>

                <span className="font-mono text-[10px] text-gray-300">
                  0{index + 1}
                </span>
              </div>

              <p className="mt-3 font-mono text-xs leading-relaxed text-gray-500">
                {item.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
