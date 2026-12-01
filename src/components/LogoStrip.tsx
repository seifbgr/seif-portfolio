import { tools } from '../data/portfolioData'
import Logo from './Logo'

export default function LogoStrip() {
  const row = [...tools, ...tools]
  return (
    <div className="border-y border-slate-200 bg-mist/60 py-6">
      <div className="mx-auto max-w-6xl overflow-hidden px-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] sm:px-6">
        <div className="marquee flex w-max gap-12">
          {row.map((t, i) => (
            <div key={i} className="flex items-center gap-2.5 text-slate-600" aria-hidden={i >= tools.length}>
              <Logo k={t.logo} className="h-7 w-7" alt={t.name} />
              <span className="whitespace-nowrap font-semibold">{t.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
