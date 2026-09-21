import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Scopeline from './components/Scopeline'
import Work from './components/Work'
import Services from './components/Services'
import Stack from './components/Stack'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CanvasBg from './components/CanvasBg'
import './App.css'

export default function App() {
  return (
    <>
      <CanvasBg />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Scopeline />
        <Work />
        <Services />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
