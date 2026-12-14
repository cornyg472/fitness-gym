import { Check } from 'lucide-react'
import { photo } from '../data'
import { Photo } from './ui'

export default function About() {
  return (
    <section id="about" className="bg-coal py-24">
      <div className="wrap grid items-center gap-12 md:grid-cols-2">
        <div>
          <h2 className="h2">More than just a gym</h2>
          <p className="mt-5 leading-relaxed text-white/75">FITNESS is where people build strength, confidence, discipline and healthier lifestyles. Whether this is your first workout or your thousandth, you will find the space and support to progress.</p>
          <ul className="mt-8 grid gap-4 font-semibold sm:grid-cols-2">
            {['Modern equipment', 'Professional trainers', 'Friendly fitness community', 'Flexible training programs'].map((t) => (
              <li key={t} className="flex gap-2"><Check className="shrink-0 text-volt" aria-hidden="true" />{t}</li>
            ))}
          </ul>
        </div>
        <Photo className="aspect-[4/5] rounded-2xl" src={photo('1540497077202-7c8a3999166f')} alt="Gym floor with training equipment" />
      </div>
    </section>
  )
}
