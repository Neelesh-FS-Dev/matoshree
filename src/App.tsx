import { About } from './components/About'
import { Amenities } from './components/Amenities'
import { Booking } from './components/Booking'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Location } from './components/Location'
import { Reviews } from './components/Reviews'
import { useHashScroll } from './hooks/useHashScroll'
import { useScrollReveal } from './hooks/useScrollReveal'

function App() {
  useScrollReveal()
  useHashScroll()

  return (
    <>
      <a className="skip-link" href="#stay">
        Skip to content
      </a>
      <div id="header-sentinel" aria-hidden="true" />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Gallery />
        <Amenities />
        <Reviews />
        <Location />
        <Booking />
      </main>
      <Footer />
    </>
  )
}

export default App
