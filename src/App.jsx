import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Philosophy from './components/Philosophy'
import Process from './components/Process'
import WhyUs from './components/WhyUs'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <Process />
        <WhyUs />
      </main>
      <Contact />
    </div>
  )
}
