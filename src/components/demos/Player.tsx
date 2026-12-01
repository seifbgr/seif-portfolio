import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Maximize2, Minimize2, Pause, Play, RotateCcw } from 'lucide-react'

export const STAGE_W = 960
export const STAGE_H = 600
/** Playback speed of all demo videos (1 = original timing). */
export const SPEED = 1.6

export type Caption = { at: number; text: string }

/**
 * A looping, auto-playing "video" built from React. `render(t)` draws the
 * frame at time t (seconds). Plays while visible; respects reduced motion.
 */
export default function Player({ duration, captions, render, label }: { duration: number; captions: Caption[]; render: (t: number) => ReactNode; label: string }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const [t, setT] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [visible, setVisible] = useState(false)
  const [fs, setFs] = useState(false)
  const [box, setBox] = useState({ w: 0, h: 0 })
  const [vp, setVp] = useState({ w: 0, h: 0 })
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const ro = new ResizeObserver(() => { setScale(el.clientWidth / STAGE_W); setBox({ w: el.clientWidth, h: el.clientHeight }) })
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => { ro.disconnect(); io.disconnect() }
  }, [])

  useEffect(() => {
    if (!fs) return
    const on = () => setVp({ w: window.innerWidth, h: window.innerHeight })
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setFs(false)
    on(); window.addEventListener('resize', on); window.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('resize', on); window.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [fs])

  useEffect(() => { if (reduced) { setPlaying(false); setT(duration * 0.97) } }, [reduced, duration])

  useEffect(() => {
    if (!playing || !visible) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = (now - last) / 1000
      last = now
      setT((x) => (x + dt * SPEED) % duration)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, visible, duration])

  const caption = [...captions].reverse().find((c) => t >= c.at)?.text ?? ''
  const fmt = (s: number) => `0:${String(Math.floor(s)).padStart(2, '0')}`

  // Fullscreen: fills the screen; on a phone held upright, the player turns sideways to use the full height.
  const portrait = fs && vp.h > vp.w
  const fsStyle = !fs ? undefined : portrait
    ? { position: 'fixed' as const, top: 0, left: vp.w, width: vp.h, height: vp.w, transform: 'rotate(90deg)', transformOrigin: 'top left', zIndex: 100 }
    : { position: 'fixed' as const, inset: 0, zIndex: 100 }
  const s2 = fs ? Math.min(box.w / STAGE_W, box.h / STAGE_H) || scale : scale
  const offX = fs ? (box.w - STAGE_W * s2) / 2 : 0
  const offY = fs ? (box.h - STAGE_H * s2) / 2 : 0

  return (
    <div className={`flex flex-col overflow-hidden bg-ink ${fs ? '' : 'rounded-2xl shadow-2xl shadow-slate-900/20 ring-1 ring-slate-900/10'}`} style={fsStyle} aria-label={label} role="region">
      <div ref={boxRef} className={`relative w-full overflow-hidden ${fs ? 'flex-1 bg-ink' : 'bg-white'}`} style={fs ? undefined : { height: STAGE_H * scale }}>
        <div className="absolute origin-top-left" style={{ left: offX, top: offY, width: STAGE_W, height: STAGE_H, transform: `scale(${s2})` }}>
          {render(t)}
        </div>
      </div>
      <div className="relative h-1.5 w-full cursor-pointer bg-white/15" onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); setT(((e.clientX - r.left) / r.width) * duration) }} aria-label="Seek">
        <div className="absolute inset-y-0 left-0 bg-accent-bright" style={{ width: `${(t / duration) * 100}%` }} />
        {captions.map((c) => <span key={c.at} className="absolute inset-y-0 w-0.5 bg-ink" style={{ left: `${(c.at / duration) * 100}%` }} />)}
      </div>
      <div className="flex items-center gap-3 px-3 py-2.5 text-white">
        <button onClick={() => setPlaying((p) => !p)} className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label={playing ? 'Pause' : 'Play'}>
          {playing ? <Pause size={14} className="fill-current" /> : <Play size={14} className="fill-current" />}
        </button>
        <p key={caption} className="min-w-0 flex-1 truncate text-sm font-medium">{caption}</p>
        <span className="hidden shrink-0 text-xs tabular-nums text-slate-400 sm:block">{fmt(t / SPEED)} / {fmt(duration / SPEED)}</span>
        <button onClick={() => { setT(0); setPlaying(true) }} className="grid h-8 w-8 shrink-0 place-items-center rounded-full hover:bg-white/10" aria-label="Restart"><RotateCcw size={14} /></button>
        <button onClick={() => { setFs((f) => !f); setPlaying(true) }} className="grid h-8 w-8 shrink-0 place-items-center rounded-full hover:bg-white/10" aria-label={fs ? 'Exit full screen' : 'Full screen'}>{fs ? <Minimize2 size={14} /> : <Maximize2 size={14} />}</button>
      </div>
    </div>
  )
}

export function Cursor({ x, y, click }: { x: number; y: number; click?: boolean }) {
  return (
    <div className="pointer-events-none absolute z-30" style={{ left: x, top: y }}>
      {click && <span className="absolute -left-3 -top-3 h-6 w-6 animate-ping rounded-full bg-sky-400/60" />}
      <svg width="18" height="22" viewBox="0 0 18 22"><path d="M1 1l15 9.5-6.5 1.5L6 20z" fill="#111" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>
    </div>
  )
}
