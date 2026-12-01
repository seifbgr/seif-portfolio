import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { navLinks, profile } from '../data/portfolioData'
import { bookingHref, externalProps } from '../lib'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const href = bookingHref(profile.bookingUrl)
  return (
    <header className={`sticky top-0 z-40 transition ${scrolled ? 'border-b border-slate-200/70 bg-white/85 backdrop-blur-md' : 'bg-transparent'}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink font-display text-sm font-bold text-white">{profile.initials}</span>
          <span className="font-display text-[15px] font-bold tracking-tight">{profile.name}</span>
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-mist hover:text-ink">{l.label}</a>
          ))}
          <a href={href} {...externalProps(href)} className="ml-3 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
            Book a call <ArrowUpRight size={15} />
          </a>
        </div>
        <button className="rounded-lg p-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-slate-200 bg-white px-4 pb-4 md:hidden">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-3 font-medium text-slate-700">{l.label}</a>
          ))}
          <a href={href} {...externalProps(href)} className="mt-2 flex items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 font-semibold text-white">Book a 15-min call</a>
        </div>
      )}
    </header>
  )
}
