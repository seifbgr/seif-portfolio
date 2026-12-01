import { ArrowRight, Play, TrendingDown } from 'lucide-react'
import { hero, profile } from '../data/portfolioData'
import { bookingHref, externalProps } from '../lib'
import photo from '../assets/seif-bouguerra.webp'
import Logo from './Logo'

export default function Hero() {
  const href = bookingHref(profile.bookingUrl)
  return (
    <section id="top" className="relative -mt-16 overflow-hidden px-4 pb-16 pt-28 sm:px-6 sm:pt-32">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-emerald-200/40 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-40 top-60 h-[420px] w-[420px] rounded-full bg-sky-100/60 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-accent-bright" /> {profile.eyebrow}
          </span>
          <h1 className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.03em] sm:text-6xl lg:text-[4.1rem]">
            {hero.headline[0]}<br />{hero.headline[1]}<br /><span className="text-accent">{hero.headline[2]}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">{hero.subheadline}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={href} {...externalProps(href)} className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-slate-800">
              {hero.primaryCta} <ArrowRight size={18} className="transition group-hover:translate-x-0.5" />
            </a>
            <a href="#demos" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 font-semibold transition hover:border-slate-400">
              <Play size={16} className="fill-current" /> {hero.secondaryCta}
            </a>
          </div>
          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-2">
              {(['sap', 'odoo', 'salesforce', 'hubspot', 'powerbi', 'openai'] as const).map((k) => (
                <span key={k} className="grid h-10 w-10 place-items-center rounded-full border-2 border-white bg-white shadow-sm ring-1 ring-slate-200"><Logo k={k} className="h-5 w-5" alt={k} /></span>
              ))}
            </div>
            <p className="text-sm text-slate-500">SAP · Odoo · Salesforce · HubSpot<br />Power BI · n8n · OpenAI · Azure</p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[420px]">
          <div className="overflow-hidden rounded-[2rem] bg-slate-200 shadow-2xl shadow-slate-900/15 ring-1 ring-slate-900/5">
            <img src={photo} alt={profile.name} className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="floaty absolute -left-4 bottom-10 w-52 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-slate-900/5 sm:-left-12">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500"><Logo k="powerbi" className="h-4 w-4" /> Weekly reporting</div>
            <p className="mt-1 flex items-center gap-1.5 font-display text-2xl font-bold">−5 h <TrendingDown size={18} className="text-accent" /></p>
            <svg viewBox="0 0 120 28" className="mt-1 w-full"><polyline points="0,6 20,8 40,7 60,14 80,18 100,22 120,24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
          <div className="floaty absolute -right-3 top-8 rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-slate-900/5 [animation-delay:1.2s] sm:-right-8">
            <p className="text-xs font-medium text-slate-500">Pilot delivered in</p>
            <p className="font-display text-xl font-bold">14 days</p>
          </div>
          <div className="absolute bottom-4 right-4 rounded-xl bg-ink/80 px-3 py-2 text-white backdrop-blur">
            <p className="text-sm font-semibold">{profile.name}</p>
            <p className="text-xs text-slate-300">{profile.role}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
