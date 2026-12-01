import { Check, FileText, Mail, ScanText, ShieldCheck, UserRound, Zap } from 'lucide-react'
import type { ReactNode } from 'react'
import Player, { type Caption } from './Player'
import Logo from '../Logo'
import type { LogoKey } from '../../logos'
import { rise } from './kit'
import { ease, lerp, seg } from '../../lib'

const captions: Caption[] = [
  { at: 0, text: 'Step 1 · A supplier sends an invoice by email' },
  { at: 3.5, text: 'Step 2 · AI opens the PDF and reads every field' },
  { at: 7.5, text: 'Step 3 · Automatic checks catch errors and duplicates' },
  { at: 10.5, text: 'Step 4 · The data is filled in Excel, your CRM or ERP' },
  { at: 15, text: 'No typing. Runs 24/7 on every invoice.' },
]
const STEPS = [0, 3.5, 7.5, 10.5]
const X = [28, 254, 480, 706]
const W = 208

function Stage({ i, t, icon, title, children }: { i: number; t: number; icon: ReactNode; title: string; children: ReactNode }) {
  const on = t >= STEPS[i]
  const active = on && (i === 3 || t < STEPS[i + 1])
  const done = on && !active
  return (
    <div className="absolute top-[150px] flex h-[318px] flex-col rounded-2xl bg-white p-3.5 transition-all duration-300" style={{ left: X[i], width: W, opacity: on ? 1 : 0.4, boxShadow: active ? '0 0 0 2px #2f9e72, 0 16px 40px rgba(15,23,42,0.12)' : '0 1px 3px rgba(15,23,42,0.08)', transform: active ? 'translateY(-4px)' : undefined }}>
      <div className="flex items-center gap-2">
        <span className={`grid h-7 w-7 place-items-center rounded-full text-[12px] font-bold ${done ? 'bg-[#2f9e72] text-white' : active ? 'bg-[#111827] text-white' : 'bg-[#eef0f4] text-[#6b7280]'}`}>{done ? <Check size={14} strokeWidth={3} /> : i + 1}</span>
        <span className="text-[#2f9e72]">{icon}</span>
      </div>
      <p className="mt-2 text-[15px] font-semibold leading-tight">{title}</p>
      <div className="mt-3 flex-1">{children}</div>
    </div>
  )
}

function Dest({ logo, name, what, p }: { logo: LogoKey; name: string; what: ReactNode; p: number }) {
  return (
    <div className="rounded-xl border border-[#eceef1] p-2" style={{ opacity: lerp(0.35, 1, p) }}>
      <div className="flex items-center gap-1.5 text-[11px] font-semibold"><Logo k={logo} className="h-4 w-4" /> {name}{p >= 1 && <Check size={13} className="ml-auto text-[#2f9e72]" strokeWidth={3} />}</div>
      <div className="mt-1 text-[10px] text-[#374151]">{what}</div>
    </div>
  )
}

function Frame(t: number) {
  // travelling document token
  const legs = [[1.8, 3.5], [6, 7.5], [9.2, 10.5]]
  let tx = X[0] + W / 2, ty = 128
  legs.forEach(([a, b], i) => { const p = ease(seg(t, a, b)); if (t >= a) tx = lerp(X[i] + W / 2, X[i + 1] + W / 2, p) })
  const fields = [['Supplier', 'Nordic Fasteners AB'], ['Invoice no.', 'INV-2026-0917'], ['Amount', '€18,420.00'], ['Due date', '15 Jan 2027']]
  const checks = ['Purchase order found', 'Amount matches the order', 'Not a duplicate']
  const typed = (s: string, a: number) => s.slice(0, Math.floor(seg(t, a, a + 0.7) * s.length))
  const fin = ease(seg(t, 15, 15.6))
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#eef1f4] text-[#111827]" style={{ backgroundImage: 'radial-gradient(#d9dde3 1px, transparent 1px)', backgroundSize: '22px 22px' }}>
      <div className="absolute left-7 top-6 flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[12px] font-semibold text-[#2f9e72] shadow-sm"><Zap size={13} /> Automated workflow</div>
      <p className="absolute left-7 top-[58px] text-[26px] font-bold tracking-tight">Invoice email <span className="text-[#9ca3af]">→</span> filled in automatically</p>
      <div className="absolute right-7 top-7 flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-[11px] text-[#6b7280] shadow-sm">Built with <Logo k="n8n" className="h-4 w-4" /> n8n <Logo k="make" className="h-4 w-4" /> Make</div>
      <svg className="absolute inset-0" width="960" height="600">
        {[0, 1, 2].map((i) => {
          const p = seg(t, legs[i][0], legs[i][1])
          const y = 300, x1 = X[i] + W, x2 = X[i + 1]
          return (
            <g key={i}>
              <line x1={x1} x2={x2} y1={y} y2={y} stroke="#c7ccd4" strokeWidth="2" strokeDasharray="4 4" />
              <line x1={x1} x2={x1 + (x2 - x1) * p} y1={y} y2={y} stroke="#2f9e72" strokeWidth="3" />
              <path d={`M${x2 - 8},${y - 6} L${x2},${y} L${x2 - 8},${y + 6}`} fill="none" stroke={p >= 1 ? '#2f9e72' : '#c7ccd4'} strokeWidth="2" />
            </g>
          )
        })}
      </svg>
      <div className="absolute z-10 flex items-center gap-1 rounded-lg bg-[#111827] px-2 py-1 text-[10px] font-semibold text-white shadow-lg" style={{ left: tx - 44, top: ty, opacity: t < 15 ? 1 : 1 - fin }}>
        <FileText size={12} className="text-red-400" /> invoice.pdf
      </div>

      <Stage i={0} t={t} icon={<Mail size={16} />} title="Email arrives">
        <div className="flex gap-1.5"><Logo k="outlook" className="h-5 w-5" /><Logo k="gmail" className="h-5 w-5" /></div>
        <div className="mt-2 rounded-xl border border-[#eceef1] p-2.5 text-[10.5px]" style={rise(t, 0.3)}>
          <p className="text-[#6b7280]">From</p><p className="font-semibold">Nordic Fasteners AB</p>
          <p className="mt-1.5 text-[#6b7280]">Subject</p><p className="font-semibold">Invoice for order 45012</p>
          <p className="mt-2 inline-flex items-center gap-1 rounded-md bg-[#fdecec] px-1.5 py-0.5 font-medium text-[#c0392b]"><FileText size={11} /> invoice.pdf</p>
        </div>
        <p className="mt-3 text-[11px] leading-snug text-[#6b7280]">The workflow watches your invoice inbox.</p>
      </Stage>

      <Stage i={1} t={t} icon={<ScanText size={16} />} title="AI reads the PDF">
        <div className="flex items-center gap-1.5 text-[10.5px] text-[#6b7280]"><Logo k="openai" className="h-4 w-4" /> OpenAI</div>
        <div className="relative mt-2 h-[38px] overflow-hidden rounded-lg border border-[#eceef1] bg-[#fafafa] p-2">
          {[70, 45, 85].map((w, k) => <div key={k} className="mb-1.5 h-1.5 rounded bg-[#e5e7eb]" style={{ width: `${w}%` }} />)}
          {t > 3.5 && t < 7.5 && <div className="absolute inset-x-0 h-0.5 bg-[#5b4fd6] shadow-[0_0_8px_#5b4fd6]" style={{ top: ((t - 3.5) % 1.2) / 1.2 * 38 }} />}
        </div>
        <div className="mt-2 space-y-1">
          {fields.map(([k, v], j) => (
            <div key={k} className="rounded-md bg-[#f4f6f8] px-2 py-[3px] text-[10px]" style={rise(t, 4.2 + j * 0.6, 0.3)}>
              <span className="text-[#6b7280]">{k}</span><p className="font-semibold">{typed(v, 4.2 + j * 0.6)}</p>
            </div>
          ))}
        </div>
      </Stage>

      <Stage i={2} t={t} icon={<ShieldCheck size={16} />} title="Automatic checks">
        <div className="space-y-2">
          {checks.map((c, j) => {
            const ok = t > 8 + j * 0.6
            return (
              <div key={c} className="flex items-center gap-2 rounded-lg border border-[#eceef1] px-2 py-2 text-[11px]">
                <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${ok ? 'bg-[#2f9e72] text-white' : 'bg-[#eef0f4]'}`}>{ok && <Check size={12} strokeWidth={3} />}</span>{c}
              </div>
            )
          })}
        </div>
        <div className="mt-3 flex gap-2 rounded-lg bg-[#fdf3dc] p-2 text-[10.5px] leading-snug text-[#7a5300]" style={rise(t, 9.8)}>
          <UserRound size={14} className="mt-0.5 shrink-0" /> If something looks wrong, a person gets a message to check it.
        </div>
      </Stage>

      <Stage i={3} t={t} icon={<Check size={16} strokeWidth={3} />} title="Filled in for you">
        <div className="space-y-2">
          <Dest logo="excel" name="Excel" p={seg(t, 11, 12)} what={
            <div className="grid grid-cols-3 gap-px overflow-hidden rounded bg-[#d1d5db] text-[9px]">
              {['Supplier', 'Invoice', 'Amount'].map((h) => <span key={h} className="bg-[#f3f2f1] px-1 py-0.5 font-semibold">{h}</span>)}
              {['Nordic F.', 'INV-0917', '€18,420'].map((c, k) => <span key={c} className="bg-[#e3f6ec] px-1 py-0.5">{t > 11.2 + k * 0.25 ? c : ''}</span>)}
            </div>} />
          <Dest logo="hubspot" name="CRM · HubSpot / Salesforce" p={seg(t, 12.3, 13.3)} what={t > 12.5 ? <>Invoice added to <b>Nordic Fasteners AB</b></> : '…'} />
          <Dest logo="sap" name="ERP · SAP / Odoo" p={seg(t, 13.6, 14.6)} what={t > 13.8 ? <>Ready to pay · due <b>15 Jan</b></> : '…'} />
        </div>
      </Stage>

      <div className="absolute bottom-[34px] left-7 right-7 flex items-center justify-center gap-10 rounded-2xl bg-[#111827] py-3.5 text-white" style={{ opacity: fin, transform: `translateY(${(1 - fin) * 16}px)` }}>
        {[['0', 'manual typing'], ['14 s', 'per invoice'], ['24/7', 'every invoice']].map(([v, l]) => <p key={l} className="flex items-baseline gap-2"><span className="text-[24px] font-bold text-[#34d399]">{v}</span><span className="text-[13px] text-[#cbd5e1]">{l}</span></p>)}
      </div>
    </div>
  )
}

export default function FlowDemo() {
  return <Player duration={18} captions={captions} render={Frame} label="Animated workflow: invoice email read by AI and filled into Excel, CRM and ERP" />
}
