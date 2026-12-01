import { ArrowRight, Check, TriangleAlert } from 'lucide-react'
import { method, industries } from '../data/portfolioData'
import Logo from './Logo'

function Visual({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="space-y-1.5">
        {['1,284 duplicates removed', 'Currencies unified (EUR)', 'Customer IDs matched'].map((t) => (
          <p key={t} className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm ring-1 ring-slate-200"><Check size={15} className="text-accent" strokeWidth={3} />{t}</p>
        ))}
      </div>
    )
  if (i === 1)
    return (
      <div className="rounded-xl bg-white p-3 ring-1 ring-slate-200">
        <div className="flex items-baseline justify-between"><span className="text-xs text-slate-500">On-time delivery</span><span className="rounded bg-accent-soft px-1.5 text-xs font-semibold text-emerald-800">+3.4 pts</span></div>
        <p className="font-display text-2xl font-bold">94.2%</p>
        <div className="mt-2 flex h-14 items-end gap-1.5">
          {[50, 62, 45, 70, 66, 82, 78, 95].map((h, k) => <span key={k} className={`flex-1 rounded-sm ${k === 7 ? 'bg-accent' : 'bg-slate-200'}`} style={{ height: `${h}%` }} />)}
        </div>
      </div>
    )
  return (
    <div className="space-y-1.5">
      <p className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm ring-1 ring-slate-200"><Logo k="outlook" className="h-4 w-4" /> Invoice → Excel / CRM <Check size={15} className="ml-auto text-accent" strokeWidth={3} /></p>
      <p className="flex items-center gap-2 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800 ring-1 ring-rose-200"><TriangleAlert size={15} /> Margin below 28%: alert sent</p>
      <p className="ml-auto w-fit rounded-xl rounded-tr-sm bg-ink px-3 py-2 text-sm text-white">How did we do this week?</p>
    </div>
  )
}

export default function Method() {
  return (
    <section id="method" className="px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-display text-sm font-bold text-accent">How I work</p>
            <h2 className="mt-2 max-w-xl font-display text-3xl font-bold tracking-tight sm:text-[2.6rem] sm:leading-[1.1]">Reliable data first.<br />Then automation.</h2>
          </div>
          <div className="md:max-w-md">
            <p className="mb-2 text-sm text-slate-500 md:text-right">Built for</p>
            <div className="flex flex-wrap gap-2 md:justify-end">
              {industries.map((i) => <span key={i} className="rounded-full bg-mist px-3 py-1.5 text-sm font-medium text-slate-700">{i}</span>)}
            </div>
          </div>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {method.map((m, i) => (
            <div key={m.n} className="relative flex flex-col rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5">
              {i < 2 && <span className="absolute -right-[22px] top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-ink text-white md:grid"><ArrowRight size={16} /></span>}
              <div className="flex items-center justify-between">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-soft font-display text-sm font-bold text-accent">{m.n}</span>
                <div className="flex gap-1.5">{m.logos.map((k) => <span key={k} className="grid h-8 w-8 place-items-center rounded-lg bg-mist"><Logo k={k} className="h-4 w-4" alt={k} /></span>)}</div>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold">{m.title}</h3>
              <p className="mt-1.5 text-slate-600">{m.text}</p>
              <div className="mt-5 flex-1 rounded-2xl bg-mist p-3"><Visual i={i} /></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
