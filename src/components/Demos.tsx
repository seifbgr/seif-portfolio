import { ArrowRight, PlayCircle } from 'lucide-react'
import { profile, services } from '../data/portfolioData'
import { bookingHref, externalProps } from '../lib'
import Logo from './Logo'
import BiDemo from './demos/BiDemo'
import FlowDemo from './demos/FlowDemo'
import AssistantDemo from './demos/AssistantDemo'

const players = { bi: BiDemo, docs: FlowDemo, exec: AssistantDemo }

export default function Demos() {
  return (
    <section id="demos" className="bg-mist px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="font-display text-sm font-bold text-accent">3 services · 3 live demos</p>
        <h2 className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-[2.6rem] sm:leading-[1.1]">From your ERP and CRM to decisions.</h2>
        <div className="mt-14 space-y-16 sm:space-y-20">
          {services.map((s, i) => {
            const Video = players[s.id]
            return (
              <article key={s.id} className={`grid items-center gap-8 lg:gap-12 ${i % 2 ? 'lg:grid-cols-[1fr_320px]' : 'lg:grid-cols-[320px_1fr]'}`}>
                <div className={i % 2 ? 'lg:order-2' : ''}>
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink font-display text-sm font-bold text-white">0{i + 1}</span>
                    <span className="font-display text-sm font-bold uppercase tracking-wide text-accent">{s.service}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold leading-snug tracking-tight sm:text-[1.7rem]">{s.title}</h3>
                  <p className="mt-3 text-slate-600">{s.pitch}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {s.sources.map((k) => <span key={k} className="grid h-9 w-9 place-items-center rounded-xl bg-white shadow-sm ring-1 ring-slate-200"><Logo k={k} className="h-5 w-5" alt={k} /></span>)}
                  </div>
                  <div className="mt-5 flex items-baseline gap-2 border-t border-slate-200 pt-5">
                    <span className="font-display text-3xl font-extrabold text-accent">{s.metric.value}</span>
                    <span className="text-sm text-slate-600">{s.metric.label}</span>
                  </div>
                  {s.loomUrl && <a href={s.loomUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4"><PlayCircle size={17} className="text-accent" /> Full walkthrough on Loom</a>}
                </div>
                <div className={`min-w-0 ${i % 2 ? 'lg:order-1' : ''}`}><Video /></div>
              </article>
            )
          })}
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-5 rounded-3xl bg-ink p-7 text-white sm:flex-row sm:p-9">
          <div>
            <p className="font-display text-2xl font-bold">Want one of these on your own data?</p>
            <p className="mt-1 text-slate-400">Pick one workflow. It runs in production in 14 days.</p>
          </div>
          <a href={bookingHref(profile.bookingUrl)} {...externalProps(bookingHref(profile.bookingUrl))} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent-bright px-6 py-3.5 font-semibold text-ink transition hover:bg-emerald-400">Book a 15-min call <ArrowRight size={18} /></a>
        </div>
        <p className="mt-6 text-center text-xs text-slate-400">Demos use fictional companies and data. Logos show the tools each workflow connects to.</p>
      </div>
    </section>
  )
}
