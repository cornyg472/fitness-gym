import { links } from '../data'
import { Logo, Socials } from './ui'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-coal py-12">
      <div className="wrap grid gap-8 md:grid-cols-3">
        <div><Logo /><p className="mt-3 text-white/70">Strength, confidence and healthier living for every body.</p></div>
        <nav aria-label="Footer" className="flex flex-wrap content-start gap-4">
          {links.map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-volt">{l}</a>)}
        </nav>
        <Socials />
      </div>
      <p className="wrap mt-10 text-sm text-white/50">© {new Date().getFullYear()} FITNESS. All rights reserved.</p>
    </footer>
  )
}
