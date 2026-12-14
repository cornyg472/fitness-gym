import { Check } from 'lucide-react'
import { plans } from '../data'

export default function Membership({ onPick }) {
  return (
    <section id="membership" className="bg-coal py-24">
      <div className="wrap">
        <h2 className="h2">Membership plans</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <article key={p.name} className={`flex flex-col rounded-xl border-2 bg-black p-8 transition hover:-translate-y-1 ${p.featured ? 'border-volt' : 'border-white/10 hover:border-white/40'}`}>
              <h3 className="text-2xl font-black uppercase">{p.name}</h3>
              <p className="mt-4 text-4xl font-black text-volt">KES {p.price.toLocaleString('en-KE')}<span className="text-base font-semibold text-white/60"> / month</span></p>
              <ul className="my-8 flex-1 space-y-3">
                {p.perks.map((x) => <li key={x} className="flex gap-2"><Check className="shrink-0 text-volt" aria-hidden="true" />{x}</li>)}
              </ul>
              <a href="#contact" onClick={() => onPick(`I would like to join the ${p.name} plan.`)} className={p.featured ? 'btn' : 'btn-line'}>Join Now</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
