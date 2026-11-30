import About from "./components/portfolio/About"
import BottomNav from "./components/portfolio/BottomNav"
import Education from "./components/portfolio/Education"
import Experience from "./components/portfolio/Experience"
import Footer from "./components/portfolio/Footer"
import Header from "./components/portfolio/Header"
import IntroOverlay from "./components/portfolio/IntroOverlay"
import Projects from "./components/portfolio/Projects"
import Recognition from "./components/portfolio/Recognition"
import Toolkit from "./components/portfolio/Toolkit"
import Writing from "./components/portfolio/Writing"

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-950">
      <IntroOverlay />

      <div className="mx-auto w-full max-w-[992px] px-5 pb-32 pt-16 sm:px-8 lg:px-12">
        <div id="top" className="mx-auto w-full max-w-4xl space-y-12 sm:space-y-14">
          <Header />
          <About />
          <Experience />
          <Projects />
          <Toolkit />
          <Recognition />
          <Writing />
          <Education />
          <Footer />
        </div>
      </div>

      <BottomNav />
    </main>
  )
}
