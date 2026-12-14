import { motion } from 'framer-motion'
import { photo } from '../data'
import { Photo } from './ui'

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-end pb-20 pt-28">
      <Photo className="absolute inset-0" src={photo('1534438327276-14e5300c3a48', 1800)} alt="" loading="eager" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
      <motion.div className="wrap relative w-full" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <h1 className="max-w-4xl text-4xl font-black uppercase italic leading-[1.05] sm:text-6xl lg:text-7xl">Build your body. Transform your life.</h1>
        <p className="mt-6 max-w-xl text-lg text-white/85">Your fitness journey starts here. Train harder, get stronger, and become the best version of yourself.</p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <a href="#membership" className="btn">Start Your Journey</a>
          <a href="#programs" className="btn-line">Explore Programs</a>
        </div>
      </motion.div>
    </section>
  )
}
