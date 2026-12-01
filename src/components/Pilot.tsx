import { Check, ArrowRight } from 'lucide-react'
import { pilotOffers, profile } from '../data/portfolioData'
import { bookingHref, externalProps } from '../lib'

export default function Pilot() {
  const href = bookingHref(profile.bookingUrl)
  return (
    <section id="pilot" className="px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="font-display text-sm font-bold text-accent">Pilot offer</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-[2.6rem]">Start small. See results in 2 weeks.</h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          {pilotOffers.map((o) => (
            <div key={o.name} className={`flex flex-col rounded-3xl p-8 ${o.featured ? 'bg-ink text-white' : 'border border-slate-200 bg-white'}`}>
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl font-bold">{o.name}</h3>
                {o.featured && <span className="rounded-full bg-accent-bright px-3 py-1 text-xs font-bold text-ink">Start here</span>}
              </div>
              <p className={`mt-2 ${o.featured ? 'text-slate-300' : 'text-slate-600'}`}>{o.text}</p>
              <p className="mt-6 font-display text-3xl font-extrabold">{o.price}</p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {o.includes.map((i) => <li key={i} className="flex items-center gap-2.5"><Check size={17} className={o.featured ? 'text-accent-bright' : 'text-accent'} /><span className={o.featured ? 'text-slate-200' : 'text-slate-700'}>{i}</span></li>)}
              </ul>
              <a href={href} {...externalProps(href)} className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-semibold transition ${o.featured ? 'bg-accent-bright text-ink hover:bg-emerald-400' : 'border border-slate-300 hover:border-slate-400'}`}>
                {o.cta} <ArrowRight size={17} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
