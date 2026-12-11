import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import Services from './sections/Services'
import Projects from './sections/Projects'
import { useReveal } from './hooks/useReveal'

function App() {
  useReveal()

  return (
    <>
      <a href="#acerca" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-zinc-50 focus:px-4 focus:py-2 focus:text-ink-950">
        Saltar al contenido
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Services />
      </main>
      <Footer />
    </>
  )
}

export default App
