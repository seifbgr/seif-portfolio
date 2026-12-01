/**
 * ============================================================
 *  portfolioData.ts — THE ONLY FILE YOU NEED TO EDIT
 * ============================================================
 *  Search for "TODO" to find what still needs your input.
 *  - Photo: src/assets/seif-bouguerra.webp (replace the file to change it).
 *  - Logos: src/logos.ts
 *  - loomUrl on a case study: paste a Loom embed URL
 *    (https://www.loom.com/embed/<id>) and a "Watch on Loom" button appears.
 *  All demo numbers and company names are FICTIONAL. Never put client or
 *  Stellantis data, screenshots or project names here.
 * ============================================================
 */
import type { LogoKey } from '../logos'

export const profile = {
  name: 'Seif Bouguerra',
  initials: 'SB',
  role: 'Data, BI & AI Automation',
  location: 'France · Remote across Europe (CET)',
  eyebrow: 'Currently working with Stellantis Group',
  // TODO: your Calendly / Cal.com link
  bookingUrl: 'https://calendly.com/seifbgra/30min',
  // TODO: your professional email
  email: 'seifbgra@gmail.com',
  // TODO: e.g. https://www.linkedin.com/in/seif-bouguerra
  linkedinUrl: 'https://www.linkedin.com/in/seif-bgra/',
}

export const hero = {
  headline: ['From scattered data', 'to live dashboards', 'in 14 days.'],
  subheadline: 'I connect your ERP, CRM and spreadsheets into live dashboards and AI automations for operations and finance teams. No 6-month IT project.',
  primaryCta: 'Book a 15-min call',
  secondaryCta: 'Watch the demos',
}

export const navLinks = [
  { label: 'Services', href: '#demos' },
  { label: 'How I work', href: '#method' },
  { label: 'Pilot', href: '#pilot' },
  { label: 'About', href: '#about' },
]

export const method: { n: string; title: string; text: string; logos: LogoKey[] }[] = [
  { n: '01', title: 'Clean data', text: 'ERP, CRM and supplier data connected, reconciled and checked.', logos: ['sap', 'odoo', 'salesforce', 'excel'] },
  { n: '02', title: 'Live dashboards', text: 'One trusted KPI view for ops and finance, refreshed every morning.', logos: ['powerbi', 'sqlserver', 'python'] },
  { n: '03', title: 'AI automation', text: 'Invoices handled by AI, KPI alerts and a chatbot for your team.', logos: ['n8n', 'openai', 'slack'] },
]

export type Service = {
  id: 'bi' | 'docs' | 'exec'
  service: string
  title: string
  pitch: string
  sources: LogoKey[]
  metric: { value: string; label: string }
  // TODO (optional): Loom link to a real recorded walkthrough
  loomUrl: string
}

/** One animated video per service (src/components/demos). */
export const services: Service[] = [
  {
    id: 'bi',
    service: 'BI Dashboards',
    title: 'One live cockpit for operations and finance',
    pitch: 'ERP, CRM and spreadsheets merged into one trusted model. No more Monday copy-paste.',
    sources: ['sap', 'odoo', 'salesforce', 'hubspot', 'sqlserver', 'excel', 'powerbi'],
    metric: { value: '−5 h', label: 'of manual reporting per week' },
    loomUrl: '', // TODO
  },
  {
    id: 'docs',
    service: 'AI Document Automation',
    title: 'Invoice emails filled into Excel, your CRM or ERP automatically',
    pitch: 'An automated workflow, not a dashboard: AI reads each invoice from the inbox, checks it, and types it in for you. People only handle the exceptions.',
    sources: ['outlook', 'gmail', 'openai', 'n8n', 'excel', 'hubspot', 'sap'],
    metric: { value: '~80%', label: 'of documents processed hands-free' },
    loomUrl: '', // TODO
  },
  {
    id: 'exec',
    service: 'KPI Alerts & AI Chatbot',
    title: 'Alerts when a KPI goes wrong, and a chatbot that explains your numbers',
    pitch: 'Managers get a message the moment margin, stock or deliveries go off track, and can ask questions in plain words. Built for non-technical teams.',
    sources: ['sap', 'hubspot', 'openai', 'slack', 'microsoft', 'outlook'],
    metric: { value: 'Same day', label: 'alerts instead of month-end surprises' },
    loomUrl: '', // TODO
  },
]

export const pilotOffers = [
  {
    featured: true,
    name: '2-Week Pilot',
    // TODO: your starter price, e.g. 'From €2,900'
    price: 'Fixed price',
    text: '1 dashboard or 1 AI workflow, live in 14 days.',
    includes: ['Data quality check', 'Dashboard or automation in production', 'Handover + documentation', 'NDA before kickoff'],
    cta: 'Start a pilot',
  },
  {
    featured: false,
    name: 'Ongoing Partner',
    // TODO: your monthly rate, e.g. 'From €1,500 / month'
    price: 'Monthly',
    text: 'New KPIs, pipelines and automations every month.',
    includes: ['Reserved days each month', 'Monitoring & fixes', 'Monthly leadership review'],
    cta: 'Talk about it',
  },
]

// TODO: keep only the tools you actually use
export const tools: { name: string; logo: LogoKey }[] = [
  { name: 'Power BI', logo: 'powerbi' },
  { name: 'Excel', logo: 'excel' },
  { name: 'SAP', logo: 'sap' },
  { name: 'Odoo', logo: 'odoo' },
  { name: 'Salesforce', logo: 'salesforce' },
  { name: 'HubSpot', logo: 'hubspot' },
  { name: 'SQL', logo: 'sqlserver' },
  { name: 'Python', logo: 'python' },
  { name: 'n8n', logo: 'n8n' },
  { name: 'Make', logo: 'make' },
  { name: 'OpenAI API', logo: 'openai' },
  { name: 'Azure', logo: 'azure' },
]

export const industries = ['Manufacturing', 'Automotive suppliers', 'Logistics & freight', 'Wholesale & distribution']

export const about = {
  // TODO: adjust if needed
  bio: 'I currently work with Stellantis Group on data and analytics. I bring the same rigour to mid-sized industrial companies that need results in weeks, not months.',
  facts: ['Working with Stellantis Group', 'English, remote across Europe', 'Pilot first, no long contract'],
  nda: 'NDA before any data is shared. Your data stays in your environment. All demos use fictional data.',
}

/** Shown in the contact section: what happens after someone books. */
export const nextSteps = [
  { title: '15-min call', text: 'You show me the report or task that costs the most time.' },
  { title: 'Proposal in 48 h', text: 'Fixed scope, fixed price, clear result. No obligation.' },
  { title: 'Pilot live in 14 days', text: 'Working on your real data, with handover to your team.' },
]

// TODO: adjust answers to your real conditions (prices, NDA, hosting)
export const faq = [
  { q: 'Our data is a mess. Can you still help?', a: 'Yes, that is usually where I start. The first days of every pilot are spent cleaning and matching data from your ERP, CRM and Excel files.' },
  { q: 'Which systems do you work with?', a: 'SAP, Odoo, Microsoft Dynamics, Salesforce, HubSpot, SQL databases, Excel and SharePoint. If it has an export or an API, it can be connected.' },
  { q: 'Is our data safe?', a: 'I sign an NDA before seeing anything. Whenever possible I work inside your own Microsoft 365 or Azure environment, with read-only access.' },
  { q: 'We are not in France. Is that a problem?', a: 'No. I work remotely in English with teams across the Nordics, Benelux, DACH and Central Europe, on CET time.' },
  { q: 'What happens after the pilot?', a: 'You keep everything that was built. You can run it yourselves, or continue with a monthly plan for new KPIs and automations.' },
  { q: 'Do we need a big budget or new software?', a: 'No. The pilot has a fixed price and mostly uses tools you already pay for, like Power BI, Excel and Microsoft 365.' },
]
