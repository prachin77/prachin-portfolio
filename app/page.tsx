import { Suspense } from "react"
import Hero from "./components/Hero"
import PortfolioSections from "./components/PortfolioSections"
import Navigation from "./components/Navigation"
import LoadingSpinner from "./components/LoadingSpinner"
import BootSequence from "./components/BootSequence"
import AudioControls from "./components/AudioControls"

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black overflow-hidden">
      <BootSequence />
      <AudioControls />
      <Navigation />
      <Suspense fallback={<LoadingSpinner />}>
        <Hero />
        <PortfolioSections />
        <footer id="contact" className="border-t-2 border-black bg-white py-20">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 md:flex-row md:items-end md:justify-between">
            <div><p className="mb-4 font-mono text-xs tracking-[0.25em] text-gray-500">05 / CONTACT</p><h2 className="font-mono text-4xl font-light">LET&apos;S BUILD.</h2></div>
            <div className="font-mono text-sm leading-8 md:text-right"><p>Prachin Nayak</p><a href="mailto:prachinnayak07@gmail.com" className="underline">prachinnayak07@gmail.com</a><p>+91 7359314779</p><div className="flex gap-5 md:justify-end"><a href="https://linkedin.com/in/prachin-nayak-635962256" target="_blank" rel="noreferrer" className="underline">LINKEDIN ↗</a><a href="https://github.com/prachin77" target="_blank" rel="noreferrer" className="underline">GITHUB ↗</a></div></div>
          </div>
        </footer>
      </Suspense>
    </main>
  )
}
