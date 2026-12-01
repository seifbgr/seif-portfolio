import type React from 'react'
import { BellRing, Bot, Check, MessageCircle, TriangleAlert } from 'lucide-react'
import Player, { type Caption } from './Player'
import Logo from '../Logo'
import { C, Line, rise } from './kit'
import { ease, seg } from '../../lib'

const captions: Caption[] = [
  { at: 0, text: 'Part 1 · Your KPIs are watched automatically, every hour' },
  { at: 3.6, text: 'A KPI crosses its limit…' },
  { at: 5, text: '…and the right people get an alert, with the reason' },
  { at: 10, text: 'Part 2 · A chatbot explains your numbers in plain words' },
  { at: 15.5, text: 'No dashboard, no SQL. Just ask.' },
]
const margin = [31.2, 30.8, 31.0, 30.4, 30.6, 29.9, 30.1, 29.4, 29.0, 28.6, 28.9, 28.3, 27.6]
const rules = [
  ['Gross margin below 28%', true],
  ['More than 5 products about to run out', false],
  ['More than 10 late deliveries', false],
  ['A key customer orders 30% less', false],
] as const

function Alerts(t: number) {
  const draw = ease(seg(t, 0.4, 3.8))
  const fired = t > 3.8
  const n1 = ease(seg(t, 5, 5.5)), n2 = ease(seg(t, 6.6, 7.1))
  return (
    <div className="relative h-full w-full bg-[#eef1f4] text-[#111827]">
      <div className="absolute left-7 top-6 flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[12px] font-semibold text-[#c0392b] shadow-sm"><BellRing size={13} /> Part 1 · Automatic alerts</div>
      <p className="absolute left-7 top-[58px] text-[26px] font-bold tracking-tight">Be told the moment a KPI goes wrong</p>
      <div className="absolute left-7 top-[118px] w-[560px] rounded-2xl bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between"><p className="text-[14px] font-semibold">Gross margin, DACH region</p><span className="flex items-center gap-1 text-[10.5px] text-[#6b7280]"><Logo k="sap" className="h-3.5 w-3.5" /> Checked every hour</span></div>
        <div className="relative mt-3 h-[170px]">
          <div className="absolute inset-x-0 border-t-2 border-dashed border-[#e5484d]" style={{ top: 170 - ((28 - 26.5) / 5.5) * 170 }}>
            <span className="absolute -top-[22px] left-0 rounded-md bg-[#fdecec] px-1.5 py-0.5 text-[10.5px] font-semibold text-[#c0392b]">Alert limit: 28%</span>
          </div>
          <Line values={margin} w={528} h={170} color={fired ? C.red : C.green} p={draw} area min={26.5} max={32} />
          {fired && <span className="absolute rounded-md bg-[#111827] px-2 py-1 text-[11px] font-semibold text-white" style={{ left: 420, top: 120 }}>Today: 27.6%</span>}
        </div>
        <div className="mt-4 space-y-1.5">
          {rules.map(([r, hit]) => {
            const on = hit && fired
            return (
              <div key={r} className={`flex items-center justify-between rounded-lg px-3 py-2 text-[12px] ${on ? 'bg-[#fdecec] font-semibold text-[#c0392b]' : 'bg-[#f6f7f9]'}`}>
                <span className="flex items-center gap-2">{on ? <TriangleAlert size={14} /> : <Check size={14} className="text-[#2f9e72]" />}{r}</span>
                <span className="text-[10.5px]">{on ? 'ALERT SENT' : 'OK'}</span>
              </div>
            )
          })}
        </div>
      </div>
      <div className="absolute right-7 top-[100px] h-[470px] w-[300px] rounded-[38px] bg-[#111827] p-2.5 shadow-2xl">
        <div className="relative h-full overflow-hidden rounded-[30px] bg-gradient-to-b from-[#3b4a6b] to-[#1e293b] px-3 pt-9">
          <p className="text-center text-[44px] font-light leading-none text-white">09:14</p>
          <p className="text-center text-[11px] text-white/70">Tuesday 1 December</p>
          <div className="mt-6 space-y-2.5">
            <div className="rounded-2xl bg-white/90 p-2.5 backdrop-blur" style={{ opacity: n1, transform: `translateY(${(1 - n1) * -14}px)` }}>
              <p className="flex items-center gap-1.5 text-[10px] text-[#6b7280]"><Logo k="slack" className="h-3.5 w-3.5" /> SLACK · #sales-dach · now</p>
              <p className="mt-1 text-[12px] font-semibold">⚠ Margin alert: DACH at 27.6%</p>
              <p className="text-[11px] leading-snug text-[#374151]">Below your 28% limit. Main reason: freight costs +18% this month.</p>
            </div>
            <div className="rounded-2xl bg-white/90 p-2.5 backdrop-blur" style={{ opacity: n2, transform: `translateY(${(1 - n2) * -14}px)` }}>
              <p className="flex items-center gap-1.5 text-[10px] text-[#6b7280]"><Logo k="outlook" className="h-3.5 w-3.5" /> OUTLOOK · now</p>
              <p className="mt-1 text-[12px] font-semibold">Daily KPI alert summary</p>
              <p className="text-[11px] leading-snug text-[#374151]">1 alert, 3 KPIs OK. Suggested action: review freight contract.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Bubble({ me, children, style }: { me?: boolean; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div className={`flex gap-2.5 ${me ? 'flex-row-reverse' : ''}`} style={style}>
      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[11px] font-bold text-white ${me ? 'bg-sky-600' : 'bg-[#2f9e72]'}`}>{me ? 'MK' : <Bot size={16} />}</span>
      <div className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug ${me ? 'rounded-tr-sm bg-[#111827] text-white' : 'rounded-tl-sm bg-white shadow-sm'}`}>{children}</div>
    </div>
  )
}

function Chat(t: number) {
  const q1 = 'How did we do this week?'
  const q2 = 'Which customers should I call?'
  const typing = (q: string, a: number, b: number) => q.slice(0, Math.floor(seg(t, a, b) * q.length))
  const draft = t < 11.4 ? typing(q1, 10.3, 11.3) : t > 14.4 && t < 15.6 ? typing(q2, 14.4, 15.4) : ''
  const thinking = (t > 11.5 && t < 12.3) || (t > 15.7 && t < 16.5)
  return (
    <div className="relative h-full w-full bg-[#eef1f4] text-[#111827]">
      <div className="absolute left-7 top-6 flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[12px] font-semibold text-[#2f9e72] shadow-sm"><MessageCircle size={13} /> Part 2 · KPI chatbot</div>
      <p className="absolute left-7 top-[58px] text-[26px] font-bold tracking-tight">Ask your numbers in plain words</p>
      <div className="absolute left-7 top-[116px] w-[230px] space-y-3" style={rise(t, 10.2)}>
        {[['For non-technical teams', 'Sales, purchasing, plant managers'], ['Answers in simple words', 'No dashboard to learn'], ['Always the right numbers', 'Connected to ERP + CRM']].map(([a, b]) => (
          <div key={a} className="rounded-xl bg-white p-3 shadow-sm"><p className="flex items-center gap-1.5 text-[12.5px] font-semibold"><Check size={14} className="text-[#2f9e72]" strokeWidth={3} />{a}</p><p className="mt-0.5 pl-5 text-[11px] text-[#6b7280]">{b}</p></div>
        ))}
        <div className="flex items-center gap-2 px-1 text-[11px] text-[#6b7280]">Works in <Logo k="slack" className="h-4 w-4" /> Slack <Logo k="microsoft" className="h-4 w-4" /> Teams</div>
      </div>
      <div className="absolute right-7 top-[106px] flex h-[468px] w-[630px] flex-col overflow-hidden rounded-2xl bg-[#f6f7f9] shadow-lg ring-1 ring-black/5">
        <div className="flex items-center gap-2 border-b border-[#eceef1] bg-white px-4 py-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#2f9e72] text-white"><Bot size={16} /></span>
          <div><p className="text-[13px] font-semibold">Data Assistant</p><p className="flex items-center gap-1 text-[10px] text-[#2f9e72]"><span className="h-1.5 w-1.5 rounded-full bg-[#2f9e72]" /> Online · <Logo k="sap" className="h-3 w-3" /><Logo k="hubspot" className="h-3 w-3" /><Logo k="openai" className="h-3 w-3" /></p></div>
        </div>
        <div className="flex flex-1 flex-col justify-end gap-3 overflow-hidden p-4">
          {t > 11.4 && <Bubble me>{q1}</Bubble>}
          {t > 12.3 && (
            <Bubble style={rise(t, 12.3, 0.4)}>
              <p>Good week 👍 Here are your 3 key numbers:</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {[['Sales', '€1.2M', '+6%'], ['Orders', '412', '+3%'], ['On time', '96%', 'best this year']].map(([l, v, d]) => (
                  <div key={l} className="rounded-lg bg-[#f4f6f8] p-2"><p className="text-[10px] text-[#6b7280]">{l}</p><p className="text-[17px] font-bold">{v}</p><p className="text-[10px] font-semibold text-[#1f7a55]">{d}</p></div>
                ))}
              </div>
              <p className="mt-2">One thing to watch: <b>margin in Germany/Austria is down</b> because transport got more expensive.</p>
            </Bubble>
          )}
          {t > 15.6 && <Bubble me>{q2}</Bubble>}
          {t > 16.5 && (
            <Bubble style={rise(t, 16.5, 0.4)}>
              <p>These 3 customers are ordering much less than usual:</p>
              <div className="mt-1.5 space-y-1">
                {[['Baltic Agri Supply', '−38%'], ['Vistula Machinery', '−24%'], ['Danube Parts GmbH', '−19%']].map(([c, d], i) => (
                  <p key={c} className="flex justify-between rounded-md bg-[#f4f6f8] px-2 py-1 text-[12px]" style={rise(t, 16.8 + i * 0.25, 0.25)}><span>{c}</span><b className="text-[#c0392b]">{d} orders</b></p>
                ))}
              </div>
              <p className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-[#e5e7eb] px-2 py-1 text-[11px] font-semibold" style={rise(t, 17.8, 0.3)}><Logo k="hubspot" className="h-3.5 w-3.5" /> Call tasks created in your CRM</p>
            </Bubble>
          )}
          {thinking && <p className="pl-11 text-[11px] italic text-[#6b7280]">Data Assistant is checking SAP and HubSpot…</p>}
        </div>
        <div className="m-3 mt-0 flex items-center gap-2 rounded-xl border border-[#e5e7eb] bg-white px-3 py-2.5 text-[13px]">
          <span className="flex-1">{draft ? <>{draft}<span className="animate-pulse">|</span></> : <span className="text-[#9ca3af]">Ask about sales, stock, margin…</span>}</span>
          <span className={`rounded-lg px-3 py-1 text-[12px] font-semibold ${draft ? 'bg-[#2f9e72] text-white' : 'bg-[#f1f3f5] text-[#9ca3af]'}`}>Send</span>
        </div>
      </div>
    </div>
  )
}

export default function AssistantDemo() {
  return <Player duration={20} captions={captions} render={(t) => (t < 10 ? Alerts(t) : Chat(t))} label="Animated demo: automatic KPI alerts and a chatbot that explains KPIs in plain words" />
}
