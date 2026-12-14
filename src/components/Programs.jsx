import { motion } from 'framer-motion'
import { programs, photo } from '../data'
import { Photo } from './ui'

export default function Programs({ onPick }) {
  return (
    <section id="programs" className="py-24">
      <div className="wrap">
        <h2 className="h2">Fitness programs</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map(([name, text, img]) => (
            <motion.article key={name} whileHover={{ y: -6 }} className="group overflow-hidden rounded-xl bg-coal">
              <Photo className="aspect-[4/3]" src={photo(img)} alt={`${name} at FITNESS`} />
              <div className="p-5">
                <h3 className="text-xl font-extrabold">{name}</h3>
                <p className="mt-2 text-white/70">{text}</p>
                <a href="#contact" onClick={() => onPick(`Please tell me more about ${name}.`)} className="mt-4 inline-block font-extrabold text-volt hover:underline" aria-label={`Learn more about ${name}`}>Learn More</a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
