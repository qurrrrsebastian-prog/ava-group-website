import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Process from './sections/Process'
import Services from './sections/Services'
import Portfolio from './sections/Portfolio'
import CTABanner from './sections/CTABanner'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function Home() {
  return (
    <>
      <a
        href="#isi"
        className="btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-[60] focus:inline-flex focus:px-5"
      >
        Lewati ke isi
      </a>
      <Navbar />
      <main id="isi" tabIndex={-1} className="outline-none">
        <Hero />
        <div id="about">
          <About />
          <Process />
        </div>
        <Services />
        <Portfolio />
        <CTABanner />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
