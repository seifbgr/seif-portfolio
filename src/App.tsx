import Navbar from './components/Navbar'
import Hero from './components/Hero'
import LogoStrip from './components/LogoStrip'
import Method from './components/Method'
import Demos from './components/Demos'
import Pilot from './components/Pilot'
import About from './components/About'
import Faq from './components/Faq'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoStrip />
        <Demos />
        <Method />
        <Pilot />
        <Faq />
        <About />
      </main>
    </>
  )
}
