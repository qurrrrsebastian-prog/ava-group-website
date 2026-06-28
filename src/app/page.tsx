import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import Stats from './sections/Stats'
import About from './sections/About'
import Team from './sections/Team'
import Services from './sections/Services'
import Portfolio from './sections/Portfolio'
import Partners from './sections/Partners'
import CTABanner from './sections/CTABanner'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import CustomCursor from './components/CustomCursor'
import LoadingScreen from './components/LoadingScreen'

export default function Home() {
  return (
    <main className="relative">
      <LoadingScreen />
      <CustomCursor />
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Team />
      <Services />
      <Portfolio />
      <Partners />
      <CTABanner />
      <Contact />
      <Footer />
    </main>
  )
}
