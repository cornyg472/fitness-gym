import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Programs from './components/Programs'
import WhyUs from './components/WhyUs'
import Membership from './components/Membership'
import CallToAction from './components/CallToAction'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [message, setMessage] = useState('')
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs onPick={setMessage} />
        <WhyUs />
        <Membership onPick={setMessage} />
        <CallToAction />
        <Contact message={message} />
      </main>
      <Footer />
    </MotionConfig>
  )
}
