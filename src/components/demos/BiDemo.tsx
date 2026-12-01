import { BarChart3, ChevronDown, FileText, LayoutDashboard, Settings, Truck, Wallet, Database, Check } from 'lucide-react'
import Player, { Cursor, type Caption } from './Player'
import Logo from '../Logo'
import type { LogoKey } from '../../logos'
import { C, Card, Donut, Kpi, Line, Pill, Shell, SourceChips, rise, type Tone } from './kit'
import { ease, lerp, seg } from '../../lib'

const captions: Caption[] = [
  { at: 0, text: 'Your ERP, CRM and files connected into one clean data model' },
  { at: 4.5, text: 'One live operations cockpit, refreshed every morning' },
  { at: 11, text: 'Any period in one click' },
]

const sources: { k: LogoKey; n: string; s: string }[] = [
  { k: 'sap', n: 'SAP S/4HANA', s: 'Orders · Stock' },
  { k: 'odoo', n: 'Odoo', s: 'Purchasing' },
  { k: 'salesforce', n: 'Salesforce', s: 'Customers' },
  { k: 'hubspot', n: 'HubSpot', s: 'Pipeline' },
  { k: 'sqlserver', n: 'SQL Server', s: 'WMS' },
  { k: 'excel', n: 'Excel', s: 'Budgets' },
]

function Connect(t: number) {
  const hub = ease(seg(t, 1.2, 1.8))
  const out = ease(seg(t, 2.6, 3.2))
  return (
    <div className="relative h-full w-full bg-[#eef1f4]" style={{ backgroundImage: 'radial-gradient(#d9dde3 1px, transparent 1px)', backgroundSize: '22px 22px' }}>
      <svg className="absolute inset-0" width="960" height="600">
        {sources.map((_, i) => {
          const y = 95 + i * 78 + 26
          const p = seg(t, 0.6 + i * 0.12, 2.2 + i * 0.12)
          const d = `M262,${y} C360,${y} 360,300 432,300`
          return (
            <g key={i}>
              <path d={d} fill="none" stroke="#c7ccd4" strokeWidth="2" strokeDasharray="5 5" />
              <path d={d} fill="none" stroke={C.green} strokeWidth="2.5" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - p} />
            </g>
          )
        })}
        <path d="M628,300 L700,300" stroke={C.green} strokeWidth="2.5" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - out} />
      </svg>
      {sources.map((s, i) => (
        <div key={s.n} className="absolute left-[60px] flex w-[202px] items-center gap-3 rounded-xl border border-[#e5e7eb] bg-white px-3 py-2.5 shadow-sm" style={{ top: 95 + i * 78, ...rise(t, i * 0.1) }}>
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#f4f6f8]"><Logo k={s.k} className="h-6 w-6" /></span>
          <div><p className="text-[13px] font-semibold">{s.n}</p><p className="text-[11px] text-[#6b7280]">{s.s}</p></div>
        </div>
      ))}
      <div className="absolute left-[432px] top-[190px] w-[196px] rounded-2xl border border-[#e5e7eb] bg-white p-4 shadow-lg" style={{ opacity: hub, transform: `scale(${lerp(0.9, 1, hub)})` }}>
        <div className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-lg bg-[#e3f6ec] text-[#2f9e72]"><Database size={16} /></span><p className="text-[13px] font-semibold">Data model</p></div>
        <div className="mt-3 flex gap-1.5"><Logo k="python" className="h-4 w-4" /><Logo k="sqlserver" className="h-4 w-4" /><Logo k="azure" className="h-4 w-4" /></div>
        {['1,284 duplicates removed', 'Currencies unified (EUR)', 'Customer IDs matched'].map((c, i) => (
          <p key={c} className="mt-2 flex items-center gap-1.5 text-[11px] text-[#374151]" style={rise(t, 1.8 + i * 0.25, 0.3)}><Check size={12} className="text-[#2f9e72]" strokeWidth={3} />{c}</p>
        ))}
      </div>
      <div className="absolute left-[700px] top-[230px] flex w-[200px] items-center gap-3 rounded-2xl border border-[#e5e7eb] bg-white p-4 shadow-lg" style={{ opacity: out, transform: `scale(${lerp(0.9, 1, out)})` }}>
        <Logo k="powerbi" className="h-10 w-10" />
        <div><p className="text-[13px] font-semibold">Ops cockpit</p><p className="text-[11px] text-[#6b7280]">Refresh daily 06:00</p></div>
      </div>
      <p className="absolute left-[60px] top-[42px] text-[20px] font-semibold tracking-tight" style={rise(t, 0)}>Connect your sources</p>
    </div>
  )
}

const D = {
  m30: {
    kpis: [['On-time delivery', '94.2%', '+3.4 pts', 'green'], ['Revenue on track', '€2.4M', '+12% MoM', 'amber'], ['Gross margin', '31.5%', '+0.9 pts', 'green'], ['Avg lead time', '11.6 d', '+0.8 d', 'red']] as [string, string, string, Tone][],
    bars: [[420, 380], [300, 120], [330, 260], [470, 360], [150, 220], [390, 250]],
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    act: [30, 31, 30.5, 32, 31.2, 33, 31.8, 32.4, 31, 33.4, 32.8, 34, 33.1, 34.4],
    plan: [30, 30.4, 30.8, 31, 31.2, 31.4, 31.6, 31.8, 32, 32.2, 32.4, 32.6, 32.8, 33],
    xl: ['Jun 1', 'Jun 8', 'Jun 15', 'Jun 22', 'Jun 30'],
  },
  q: {
    kpis: [['On-time delivery', '91.7%', '+1.2 pts', 'green'], ['Revenue on track', '€7.1M', '+6% QoQ', 'amber'], ['Gross margin', '30.8%', '−0.2 pts', 'red'], ['Avg lead time', '11.1 d', '+0.3 d', 'red']] as [string, string, string, Tone][],
    bars: [[380, 330], [360, 300], [410, 340], [440, 420], [300, 280], [350, 310]],
    days: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    act: [31, 30.2, 29.5, 30.8, 30, 31.4, 30.6, 29.8, 30.9, 31.6, 30.4, 31.2, 31.9, 32.6],
    plan: [30.5, 30.6, 30.7, 30.8, 30.9, 31, 31.1, 31.2, 31.3, 31.4, 31.5, 31.6, 31.7, 31.8],
    xl: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
  },
}
const sparks = [[3, 4, 3.5, 5, 4.6, 6, 7], [2, 5, 3, 6, 4, 7, 5], [4, 3, 5, 4, 6, 5, 7], [5, 4, 6, 3, 5, 7, 4]]
const sparkC = [C.green, C.amber, C.green, C.violet]
const orders = [['Baltic Agri Supply', 'SF-10422', '€24,180', 'Shipped', 'green'], ['Vistula Machinery', 'SF-10419', '€8,940', 'At risk', 'amber'], ['Danube Parts GmbH', 'SF-10415', '€15,320', 'Shipped', 'green'], ['Nordic Fasteners', 'SF-10411', '€6,775', 'Late', 'red'], ['Rhein Logistik', 'SF-10408', '€31,050', 'Shipped', 'green']] as const

function Cockpit(t: number) {
  const tt = t - 4.5
  const q = t > 12.6
  const d = q ? D.q : D.m30
  const kp = ease(seg(tt, 0.3, 1.6))
  const bars = ease(seg(tt, 1, 2.6))
  const line = ease(seg(tt, 1.6, 3.4))
  const donut = ease(seg(tt, 2.4, 3.8))
  const menuOpen = t > 11.6 && t < 12.8
  const cur = t < 10.6 ? { x: 700, y: 470 } : t < 11.6 ? { x: lerp(700, 663, ease(seg(t, 10.6, 11.4))), y: lerp(470, 16, ease(seg(t, 10.6, 11.4))) } : t < 12.6 ? { x: lerp(663, 650, ease(seg(t, 12, 12.5))), y: lerp(16, 118, ease(seg(t, 12, 12.5))) } : { x: lerp(650, 595, ease(seg(t, 13, 13.8))), y: lerp(118, 232, ease(seg(t, 13, 13.8))) }
  const zoom = 1 + 0.03 * seg(t, 4.5, 16)
  return (
    <Shell brand="Northwind Ops" active={1} zoom={zoom} nav={[[LayoutDashboard, 'Dashboard'], [BarChart3, 'Operations'], [Wallet, 'Finance'], [Truck, 'Suppliers'], [FileText, 'Reports'], [Settings, 'Settings']]}>
      <div className="flex items-center gap-2">
        <div><p className="text-[18px] font-semibold tracking-tight">Operations cockpit</p><p className="text-[10.5px] text-[#6b7280]">Refreshed today 06:00 · 4 sources</p></div>
        <div className="ml-auto flex items-center gap-2">
          <SourceChips keys={['sap', 'salesforce', 'odoo', 'excel']} />
          <div className="relative">
            <div className="flex w-[130px] items-center justify-between rounded-lg border border-[#e5e7eb] bg-white px-2.5 py-1.5 text-[11.5px] shadow-sm">{q ? 'Last quarter' : 'Last 30 days'} <ChevronDown size={13} /></div>
            {menuOpen && (
              <div className="absolute right-0 top-9 z-10 w-[130px] rounded-lg border border-[#e5e7eb] bg-white py-1 text-[11.5px] shadow-xl">
                {['Today', 'Last 7 days', 'Last 30 days', 'Last quarter', 'Last year'].map((o) => <p key={o} className={`px-3 py-1.5 ${o === 'Last quarter' && t > 12.3 ? 'bg-[#eef0f4] font-medium' : ''}`}>{o}</p>)}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2.5">
        {d.kpis.map(([l, v, pl, tone], i) => <div key={l} style={rise(tt, i * 0.12)}><Kpi label={l} value={v} pill={pl} tone={tone} spark={sparks[i]} color={sparkC[i]} p={kp} sub={i === 1 ? 'Salesforce + SAP' : i === 3 ? 'Odoo purchasing' : 'SAP S/4HANA'} /></div>)}
      </div>
      <div className="mt-2.5 grid grid-cols-[0.9fr_1.3fr] gap-2.5">
        <Card title={q ? 'Orders vs shipped by month' : 'Orders vs shipped by day'} right={<Pill tone="green">Today 11:00</Pill>} style={rise(tt, 0.6)}>
          <div className="relative flex h-[124px] items-end gap-1 pl-6">
            {[0, 1, 2, 3].map((g) => <span key={g} className="absolute left-0 w-full border-t border-dashed border-[#eceef1] text-[9px] text-[#9ca3af]" style={{ bottom: 18 + g * 32 }}>{(g * 150).toString()}</span>)}
            {d.bars.map(([a, b], i) => (
              <div key={i} className="relative z-[1] flex flex-1 flex-col items-center gap-1">
                <div className="flex h-[100px] items-end gap-1.5">
                  <span className="w-[7px] rounded-full bg-[#5b4fd6]" style={{ height: (a / 500) * 100 * bars }} />
                  <span className="w-[7px] rounded-full bg-[#2f9e72]" style={{ height: (b / 500) * 100 * bars }} />
                </div>
                <span className="text-[9.5px] text-[#6b7280]">{d.days[i]}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Gross margin timeline" right={<div className="flex gap-1.5"><Pill tone="green">● Actual</Pill><Pill tone="violet">● Plan</Pill></div>} style={rise(tt, 0.8)}>
          <div className="relative h-[106px]">
            <div className="absolute inset-0"><Line values={d.plan} w={400} h={106} color={C.violet} p={line} area min={29} max={35} /></div>
            <div className="absolute inset-0"><Line values={d.act} w={400} h={106} color={C.green} p={line} area min={29} max={35} dot={t > 13.6 ? 9 : undefined} /></div>
            {t > 13.6 && <span className="absolute rounded-md bg-[#111827] px-2 py-1 text-[10px] text-white" style={{ left: 300, top: 6 }}>{q ? 'Oct · 30.9%' : 'Jun 20 · 31.0%'}</span>}
          </div>
          <div className="mt-1 flex justify-between text-[9.5px] text-[#6b7280]">{d.xl.map((x) => <span key={x}>{x}</span>)}</div>
        </Card>
      </div>
      <div className="mt-2.5 grid grid-cols-[1.5fr_1fr] gap-2.5">
        <Card title="Customer orders" right={<span className="flex items-center gap-1 text-[10px] text-[#6b7280]"><Logo k="salesforce" className="h-3.5 w-3.5" /> Salesforce</span>} style={rise(tt, 1)}>
          <table className="w-full text-[11px]">
            <thead><tr className="border-b border-[#eceef1] text-left text-[10px] text-[#6b7280]"><th className="pb-1 font-medium">Customer</th><th className="pb-1 font-medium">Order</th><th className="pb-1 font-medium">Amount</th><th className="pb-1 font-medium">Status</th></tr></thead>
            <tbody>{orders.slice(0, 4).map((o, i) => <tr key={o[1]} className="border-b border-[#f3f4f6] last:border-0" style={rise(tt, 1.4 + i * 0.15, 0.3)}><td className="py-[5px] font-medium">{o[0]}</td><td className="text-[#6b7280]">{o[1]}</td><td className="tabular-nums">{o[2]}</td><td><Pill tone={o[4]}>{o[3]}</Pill></td></tr>)}</tbody>
          </table>
        </Card>
        <Card title="Stock value by warehouse" style={rise(tt, 1.2)}>
          <div className="flex items-center gap-3">
            <Donut p={donut} center="€3.9M" sub="Total stock" size={104} parts={[{ v: 34, c: C.green }, { v: 26, c: C.purple }, { v: 22, c: C.blue }, { v: 18, c: C.amber }]} />
            <div className="space-y-1.5 text-[10.5px]">{[['Gdańsk', C.green, '34%'], ['Leipzig', C.purple, '26%'], ['Göteborg', C.blue, '22%'], ['Lyon', C.amber, '18%']].map(([n, c, v]) => <p key={n} className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: c }} />{n}<b className="ml-1 font-semibold">{v}</b></p>)}</div>
          </div>
        </Card>
      </div>
      <Cursor x={cur.x} y={cur.y} click={(t > 11.3 && t < 11.8) || (t > 12.4 && t < 12.9)} />
    </Shell>
  )
}

export default function BiDemo() {
  return <Player duration={16} captions={captions} render={(t) => (t < 4.5 ? Connect(t) : Cockpit(t))} label="Animated demo: ERP and CRM data turned into a live operations dashboard" />
}
