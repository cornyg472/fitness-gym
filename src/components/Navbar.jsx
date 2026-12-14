import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { links } from '../data'
import { Logo } from './ui'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur">
      <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
        <Logo />
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
        <ul id="menu" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 flex-col gap-5 bg-black p-6 font-semibold lg:static lg:flex lg:flex-row lg:items-center lg:p-0`}>
          {links.map((l) => <li key={l}><a href={`#${l.toLowerCase()}`} onClick={close} className="hover:text-volt">{l}</a></li>)}
          <li><a href="#membership" onClick={close} className="btn !py-2">Join Now</a></li>
        </ul>
      </nav>
    </header>
  )
}
