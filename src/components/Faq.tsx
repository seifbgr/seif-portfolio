import { Plus } from 'lucide-react'
import { faq } from '../data/portfolioData'

export default function Faq() {
  return (
    <section id="faq" className="px-4 pb-20 sm:px-6 sm:pb-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[320px_1fr]">
        <div>
          <p className="font-display text-sm font-bold text-accent">FAQ</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-[2.4rem] sm:leading-[1.1]">Questions before we talk</h2>
        </div>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {faq.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus size={18} className="shrink-0 text-slate-400 transition group-open:rotate-45" />
              </summary>
              <p className="mt-2 max-w-2xl text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
