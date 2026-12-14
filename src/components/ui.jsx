import { Dumbbell, Instagram, Facebook, Youtube } from 'lucide-react'
import { social } from '../data'

export const Logo = () => (
  <a href="#home" className="flex items-center gap-2 text-2xl font-black italic">
    <Dumbbell className="text-volt" aria-hidden="true" />FITNESS
  </a>
)

export const Photo = ({ className = '', ...props }) => (
  <div className={`overflow-hidden bg-coal ${className}`}>
    <img loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      onError={(e) => (e.currentTarget.style.visibility = 'hidden')} {...props} />
  </div>
)

export const Socials = () => (
  <div className="flex gap-3">
    {Object.entries(social).map(([name, url]) => {
      const Icon = { Instagram, Facebook, Youtube }[name]
      return <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name} className="rounded-md border border-white/20 p-3 hover:border-volt hover:text-volt"><Icon size={20} /></a>
    })}
  </div>
)
