import type { CSSProperties, ReactNode } from 'react'
import { Bell, ChevronsRight, CircleHelp, MessageSquare, Moon, Search, Sun, type LucideIcon } from 'lucide-react'
import Logo from '../Logo'
import type { LogoKey } from '../../logos'
import { ease, seg } from '../../lib'

export const C = { green: '#2f9e72', violet: '#5b4fd6', amber: '#f0a724', blue: '#4f7df3', purple: '#9b3dff', red: '#e5484d', ink: '#111827', mute: '#6b7280', line: '#eceef1' }

/** Fade + rise-in helper: style for an element appearing between a and a+0.5s */
export const rise = (t: number, a: number, d = 0.5): CSSProperties => {
  const p = ease(seg(t, a, a + d))
  return { opacity: p, transform: `translateY(${(1 - p) * 10}px)` }
}

export function Shell({ brand, nav, active, children, zoom = 1 }: { brand: string; nav: [LucideIcon, string][]; active: number; children: ReactNode; zoom?: number }) {
  return (
    <div className="h-full w-full overflow-hidden bg-[#eef1f4] p-3 text-[#111827]">
      <div className="flex h-full origin-center overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_rgba(15,23,42,0.08)]" style={{ transform: `scale(${zoom})` }}>
        <aside className="flex w-[168px] shrink-0 flex-col border-r border-[#eceef1] bg-[#fbfbfc] px-3 py-4">
          <div className="flex items-center gap-2 px-1">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#2f9e72] text-white"><ChevronsRight size={18} strokeWidth={3} /></span>
            <span className="text-[16px] font-semibold tracking-tight">{brand}</span>
          </div>
          <nav className="mt-6 space-y-1">
            {nav.map(([I, l], i) => (
              <div key={l} className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px] ${i === active ? 'bg-[#eceef1] font-medium' : 'text-[#4b5563]'}`}><I size={15} />{l}</div>
            ))}
          </nav>
          <div className="mt-auto space-y-2.5 px-1 text-[12px] text-[#4b5563]">
            <div className="flex items-center gap-2"><CircleHelp size={14} /> Get support</div>
            <div className="flex items-center gap-2"><MessageSquare size={14} /> Give feedback</div>
            <div className="flex rounded-lg border border-[#eceef1] p-0.5 text-[11px]">
              <span className="flex flex-1 items-center justify-center gap-1 rounded-md bg-white py-1 font-medium shadow-sm">Light <Sun size={11} /></span>
              <span className="flex flex-1 items-center justify-center gap-1 py-1">Dark <Moon size={11} /></span>
            </div>
          </div>
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-3 px-5 pt-3.5">
            <div className="flex w-[230px] items-center gap-2 rounded-lg border border-[#eceef1] px-3 py-1.5 text-[12px] text-[#9ca3af] shadow-sm"><Search size={13} /> Search anything…</div>
            <div className="ml-auto flex items-center gap-2">
              <span className="rounded-lg border border-[#e5e7eb] px-3 py-1.5 text-[12px] font-medium shadow-sm">Support</span>
              <span className="rounded-lg bg-[#2f9e72] px-3 py-1.5 text-[12px] font-medium text-white">Share</span>
              <span className="grid h-7 w-7 place-items-center rounded-full border border-[#e5e7eb] text-[#2f9e72]"><Bell size={13} /></span>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#111827] text-[10px] font-bold text-white">SB</span>
            </div>
          </div>
          <div className="relative min-h-0 flex-1 px-5 pb-4 pt-3">{children}</div>
        </div>
      </div>
    </div>
  )
}

export function Card({ title, right, children, className = '', style }: { title?: ReactNode; right?: ReactNode; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`rounded-xl border border-[#eceef1] bg-[#fcfcfd] p-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${className}`} style={style}>
      {(title || right) && <div className="mb-1.5 flex items-center justify-between gap-2"><p className="text-[12.5px] font-semibold">{title}</p>{right}</div>}
      {children}
    </div>
  )
}

const tones = { green: 'bg-[#e3f6ec] text-[#1f7a55]', red: 'bg-[#fdecec] text-[#c0392b]', amber: 'bg-[#fdf3dc] text-[#9a6a00]', gray: 'bg-[#eef0f4] text-[#4b5563]', violet: 'bg-[#ecebfb] text-[#4a3fc4]', blue: 'bg-[#e8effd] text-[#2b59c3]' }
export type Tone = keyof typeof tones
export function Pill({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-0.5 text-[10.5px] font-medium ${tones[tone]}`}>{children}</span>
}

/** Sparkline / area line drawn progressively with p (0→1). */
export function Line({ values, w, h, color, p = 1, area = false, min, max, dot }: { values: number[]; w: number; h: number; color: string; p?: number; area?: boolean; min?: number; max?: number; dot?: number }) {
  const lo = min ?? Math.min(...values), hi = max ?? Math.max(...values)
  const pts = values.map((v, i) => [(i / (values.length - 1)) * w, h - 3 - ((v - lo) / (hi - lo || 1)) * (h - 6)])
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const id = `g${color.slice(1)}${w}`
  return (
    <svg width={w} height={h} className="overflow-visible">
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={color} stopOpacity="0.22" /><stop offset="1" stopColor={color} stopOpacity="0" /></linearGradient></defs>
      {area && <path d={`${d} L${w},${h} L0,${h} Z`} fill={`url(#${id})`} style={{ clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }} />}
      <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
      {dot !== undefined && p >= 1 && (
        <g>
          <line x1={pts[dot][0]} x2={pts[dot][0]} y1={0} y2={h} stroke={color} strokeOpacity="0.5" />
          <circle cx={pts[dot][0]} cy={pts[dot][1]} r="12" fill={color} fillOpacity="0.15" />
          <circle cx={pts[dot][0]} cy={pts[dot][1]} r="4.5" fill={color} stroke="#fff" strokeWidth="2" />
        </g>
      )}
    </svg>
  )
}

export function Kpi({ label, value, pill, tone, spark, color, p, sub }: { label: string; value: string; pill: string; tone: Tone; spark: number[]; color: string; p: number; sub?: ReactNode }) {
  return (
    <Card className="flex flex-col !py-2.5">
      <p className="truncate text-[11.5px] font-medium text-[#374151]">{label}</p>
      <div className="mt-1 flex items-end justify-between gap-2">
        <p className="whitespace-nowrap text-[22px] font-semibold leading-none tracking-tight tabular-nums">{value}</p>
        <Line values={spark} w={58} h={24} color={color} p={p} />
      </div>
      <div className="mt-2 flex items-center justify-between gap-2 text-[10px] text-[#6b7280]"><span className="truncate">{sub}</span><Pill tone={tone}>{pill}</Pill></div>
    </Card>
  )
}

export function Donut({ parts, p, center, sub, size = 120 }: { parts: { v: number; c: string }[]; p: number; center: string; sub: string; size?: number }) {
  const total = parts.reduce((a, b) => a + b.v, 0)
  const r = size / 2 - 12, circ = 2 * Math.PI * r
  let acc = 0
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {parts.map((s, i) => {
          const len = (s.v / total) * circ * p
          const off = acc * circ * p
          acc += s.v / total
          return <circle key={i} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={s.c} strokeWidth="20" strokeDasharray={`${Math.max(0, len - 2)} ${circ}`} strokeDashoffset={-off} />
        })}
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center"><div><p className="text-[19px] font-semibold leading-none">{center}</p><p className="text-[10px] text-[#6b7280]">{sub}</p></div></div>
    </div>
  )
}

export function SourceChips({ keys, label = 'Sources' }: { keys: LogoKey[]; label?: string }) {
  return (
    <div className="flex items-center gap-1.5 rounded-lg border border-[#eceef1] bg-white px-2 py-1 text-[10.5px] text-[#6b7280]">
      {label}
      {keys.map((k) => <Logo key={k} k={k} className="h-3.5 w-3.5" />)}
    </div>
  )
}

export function Toast({ show, logo, title, sub }: { show: number; logo: LogoKey; title: string; sub: string }) {
  if (show <= 0) return null
  return (
    <div className="absolute right-5 top-2 z-20 flex items-center gap-2.5 rounded-xl border border-[#eceef1] bg-white px-3.5 py-2.5 shadow-xl" style={{ opacity: show, transform: `translateY(${(1 - show) * -12}px)` }}>
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#f4f6f8]"><Logo k={logo} className="h-5 w-5" /></span>
      <div><p className="text-[12px] font-semibold">{title}</p><p className="text-[10.5px] text-[#6b7280]">{sub}</p></div>
    </div>
  )
}
