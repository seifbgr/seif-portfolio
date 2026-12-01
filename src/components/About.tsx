import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, ShieldCheck } from 'lucide-react'
import { about, nextSteps, profile } from '../data/portfolioData'
import { bookingHref, externalProps, isPlaceholder } from '../lib'
import photo from '../assets/seif-bouguerra.webp'

async function copyText(text: string) {
  try { await navigator.clipboard.writeText(text); return true } catch {
    const ta = document.createElement('textarea')
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'
    document.body.appendChild(ta); ta.select()
    const ok = document.execCommand('copy'); document.body.removeChild(ta); return ok
  }
}

export default function About() {
  const [copied, setCopied] = useState(false)
  const href = bookingHref(profile.bookingUrl)
  const linkedin = isPlaceholder(profile.linkedinUrl) ? '#contact' : profile.linkedinUrl
  const onCopy = async () => { if (await copyText(profile.email)) { setCopied(true); setTimeout(() => setCopied(false), 2000) } }
  return (
    <>
      <section id="about" className="px-4 pb-20 sm:px-6 sm:pb-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 rounded-[2rem] bg-mist p-6 sm:p-10 md:grid-cols-[220px_1fr]">
          <img src={photo} alt={profile.name} className="aspect-square w-40 rounded-3xl object-cover object-top md:w-full" />
          <div>
            <p className="font-display text-sm font-bold text-accent">About</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">{profile.name}</h2>
            <p className="mt-3 max-w-2xl text-lg text-slate-600">{about.bio}</p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              {about.facts.map((f) => <span key={f} className="flex items-center gap-2 text-sm font-medium"><Check size={16} className="text-accent" />{f}</span>)}
            </div>
            <p className="mt-6 flex items-start gap-2.5 rounded-2xl bg-white p-4 text-sm text-slate-600 ring-1 ring-slate-200"><ShieldCheck size={18} className="mt-0.5 shrink-0 text-accent" />{about.nda}</p>
          </div>
        </div>
      </section>
      <footer id="contact" className="bg-ink px-4 py-16 text-white sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Which report costs your team the most hours?</h2>
          <p className="mt-4 text-lg text-slate-400">15 minutes. You leave with a concrete pilot idea.</p>
          <ol className="mt-10 grid gap-3 md:grid-cols-3">
            {nextSteps.map((s, i) => (
              <li key={s.title} className="flex gap-3 rounded-2xl border border-white/10 p-4">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10 text-sm font-bold">{i + 1}</span>
                <div><p className="font-semibold">{s.title}</p><p className="text-sm text-slate-400">{s.text}</p></div>
              </li>
            ))}
          </ol>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            <a href={href} {...externalProps(href)} className="flex items-center justify-between rounded-2xl bg-accent-bright px-5 py-4 font-semibold text-ink transition hover:bg-emerald-400">Book a 15-min call <ArrowUpRight size={18} /></a>
            <div className="flex items-center justify-between gap-2 rounded-2xl bg-white/5 px-5 py-4 ring-1 ring-white/10">
              <a href={`mailto:${profile.email}`} className="flex min-w-0 items-center gap-2.5"><Mail size={18} className="shrink-0" /><span className="truncate">{profile.email}</span></a>
              <button onClick={onCopy} className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-sm hover:bg-white/20" aria-live="polite">{copied ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy</>}</button>
            </div>
            <a href={linkedin} {...externalProps(linkedin)} className="flex items-center justify-between rounded-2xl bg-white/5 px-5 py-4 font-semibold ring-1 ring-white/10 transition hover:bg-white/10">LinkedIn <ArrowUpRight size={18} /></a>
          </div>
          <div className="mt-14 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} {profile.name}</p>
            <p>{profile.location}</p>
          </div>
        </div>
      </footer>
    </>
  )
}
