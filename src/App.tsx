import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'

const paths: Record<string, ReactNode> = {
  brand: <><path d="m4 11 8-7 8 7v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="m9 15 2 2 4-4"/></>,
  pin: <><path d="M20 10c0 5-8 10-8 10s-8-5-8-10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  search: <><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></>,
  bookmark: <path d="M6 5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4-6 4z"/>,
  grid: <><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></>,
  list: <path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>,
  sort: <path d="M8 4v16m-4-4 4 4 4-4M16 20V4m-4 4 4-4 4 4"/>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  plumbing: <path d="M3 10h12a3 3 0 0 1 3 3v2M3 15h8a2 2 0 0 1 2 2v1h7v-4M3 8v9m6-7V6m-3 0h6m5 15h.01"/>,
  electric: <path d="m13 2-9 12h7l-1 8 10-12h-7z"/>,
  ac: <path d="M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-.7L7 5m10 14-1-4.3 4-.7M4 14l4 .7L7 19m10-14-1 4.3 4 .7"/>,
  mechanic: <path d="M14.5 6.5a5 5 0 0 0-6.4 6.4L3.5 17.5a2.1 2.1 0 0 0 3 3l4.6-4.6a5 5 0 0 0 6.4-6.4L15 12l-3-3 2.5-2.5z"/>,
  cleaning: <path d="M14 2c0 4-2 6-6 6 4 0 6 2 6 6 0-4 2-6 6-6-4 0-6-2-6-6ZM6 12c0 2.7-1.3 4-4 4 2.7 0 4 1.3 4 4 0-2.7 1.3-4 4-4-2.7 0-4-1.3-4-4Zm12 3v6m-3-3h6"/>,
  carpentry: <path d="m13 9-8 8a2 2 0 0 0 3 3l8-8M10 5l3-3 7 7-3 3-2-2-2 1-3-3 1-2z"/>,
  shield: <><path d="M12 22s7-3 7-10V6l-7-3-7 3v6c0 7 7 10 7 10Z"/><path d="m9 12 2 2 4-4"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  star: <path fill="currentColor" d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  chat: <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H8l-4 2v-5a7.5 7.5 0 0 1-1-4.5A7.5 7.5 0 0 1 10.5 4h2a7.5 7.5 0 0 1 7.5 7.5ZM7.5 11.5h8"/>,
  user: <><circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12a22 22 0 0 0 18 0m-9 1v2"/></>,
}

function Icon({ name, size = 20, className }: { name: string; size?: number; className?: string }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>{paths[name]}</svg>
}

const categories = [
  { name: 'All services', icon: 'grid', colors: ['#e2eaff', '#687de2', '#304cae'], tile: '#ebf0ff' },
  { name: 'Plumbing', icon: 'plumbing', colors: ['#c5efff', '#3b8ac1', '#23547f'], tile: '#e7f3fb' },
  { name: 'Electrical', icon: 'electric', colors: ['#fff392', '#edab35', '#a95a22'], tile: '#fbf2d8' },
  { name: 'AC repair', icon: 'ac', colors: ['#dafffe', '#42aac9', '#27658c'], tile: '#e6f6f5' },
  { name: 'Mechanics', icon: 'mechanic', colors: ['#e4e3fd', '#787caf', '#4d456f'], tile: '#eeedf8' },
  { name: 'Cleaning', icon: 'cleaning', colors: ['#ffdedf', '#e67892', '#a94567'], tile: '#fae9ee' },
  { name: 'Carpentry', icon: 'carpentry', colors: ['#ffe2b9', '#ce874c', '#894f35'], tile: '#faede0' },
]

function CategoryModel({ item }: { item: (typeof categories)[number] }) {
  const gradient = useId()
  const solid = ['electric', 'mechanic', 'cleaning', 'carpentry', 'grid'].includes(item.icon)
  return <span className="grid size-11 place-items-center rounded-[13px]" style={{ backgroundColor: item.tile }}>
    <svg aria-hidden="true" width="40" height="40" viewBox="0 0 40 40">
      <defs><linearGradient id={gradient} x1="0" x2=".85" y1="0" y2="1"><stop offset="12%" stopColor={item.colors[0]} /><stop offset="81%" stopColor={item.colors[1]} /><stop offset="100%" stopColor={item.colors[2]} /></linearGradient></defs>
      <ellipse cx="20" cy="33" rx="10" ry="2.1" fill={item.colors[2]} opacity=".19" />
      <g transform="translate(8 7) rotate(-9 12 12)" strokeLinejoin="round" strokeLinecap="round">
        <g transform="translate(1.4 2)" stroke={item.colors[2]} strokeWidth={solid ? 1.9 : 3.7} fill={solid ? item.colors[2] : 'none'}>{paths[item.icon]}</g>
        <g stroke={`url(#${gradient})`} strokeWidth={solid ? 1.7 : 3.7} fill={solid ? `url(#${gradient})` : 'none'}>{paths[item.icon]}</g>
        <g transform="translate(-.5 -.45)" stroke={item.colors[0]} strokeWidth=".65" opacity=".65" fill="none">{paths[item.icon]}</g>
      </g>
    </svg>
  </span>
}
const areas = ['Indiranagar', 'Domlur', 'Jeevan Bima Nagar', 'Koramangala', 'Ulsoor', 'HSR Layout', 'Richmond Town']
const pros = [
  { name: 'Rajesh Kumar', trade: 'Plumber', category: 'Plumbing', rating: 4.9, reviews: 124, area: 'Domlur', km: 1.2, rate: 350, years: 8, available: true, skills: ['Leak repair', 'Pipe fitting', 'Bathroom fixtures'], about: 'From a dripping tap to a pipe replacement, Rajesh helps get your plumbing back in working order.' },
  { name: 'Imran Sheikh', trade: 'AC technician', category: 'AC repair', rating: 4.8, reviews: 98, area: 'Jeevan Bima Nagar', km: 2.4, rate: 499, years: 6, available: true, skills: ['AC servicing', 'Cooling issues', 'Installation'], about: 'Imran services and repairs split and window AC units, and can help diagnose cooling problems.' },
  { name: 'Suresh Patel', trade: 'Electrician', category: 'Electrical', rating: 4.9, reviews: 86, area: 'Koramangala', km: 3.1, rate: 399, years: 10, available: false, skills: ['Wiring', 'Lighting', 'Switches and sockets'], about: 'Suresh takes care of household electrical repairs, lighting installations, and faulty switches.' },
  { name: 'Vikram Rao', trade: 'Auto mechanic', category: 'Mechanics', rating: 4.7, reviews: 73, area: 'Ulsoor', km: 3.5, rate: 450, years: 9, available: true, skills: ['Vehicle diagnostics', 'Battery checks', 'Routine servicing'], about: 'Vikram helps with routine vehicle maintenance and can pinpoint common issues with starting and running.' },
  { name: 'Meera Nair', trade: 'Cleaning specialist', category: 'Cleaning', rating: 4.9, reviews: 112, area: 'HSR Layout', km: 5.8, rate: 599, years: 5, available: false, skills: ['Deep cleaning', 'Kitchen cleaning', 'Move-out cleaning'], about: 'Meera offers deep cleaning for homes, with particular care for kitchens and move-out jobs.' },
  { name: 'Joseph D’Souza', trade: 'Carpenter', category: 'Carpentry', rating: 4.8, reviews: 67, area: 'Richmond Town', km: 6.2, rate: 450, years: 12, available: true, skills: ['Furniture repair', 'Door fitting', 'Shelves'], about: 'Joseph repairs wooden furniture, fits doors, and helps with small shelving and storage jobs.' },
].map((pro, id) => ({ ...pro, id }))
type Pro = (typeof pros)[number] & { business?: string }
type Sort = 'distance' | 'rating' | 'price'
type Role = 'customer' | 'provider'
type Session = { role: 'customer' } | { role: 'provider'; proId: number }
type Panel = { kind: 'profile' | 'chat' | 'pricing' | 'request'; proId: number }
type Page = 'home' | 'services' | 'login' | 'provider-setup' | 'provider' | 'requests'
type ProviderDetails = {
  name: string; business: string; mobile: string; email: string; trade: string; otherTrade: string;
  area: string; years: number; rate: number; skills: string; about: string; available: boolean
}
const tradeGroups = [
  { label: 'Plumbing & water', category: 'Plumbing', options: ['Plumber', 'Drain specialist', 'Water purifier technician', 'Pump technician'] },
  { label: 'Electrical & security', category: 'Electrical', options: ['Electrician', 'Solar technician', 'Inverter technician', 'CCTV installer', 'Home network technician'] },
  { label: 'Cooling & ventilation', category: 'AC repair', options: ['AC technician', 'HVAC technician', 'Ventilation technician'] },
  { label: 'Vehicle services', category: 'Mechanics', options: ['Auto mechanic', 'Motorcycle mechanic', 'Bicycle mechanic', 'Auto electrician', 'Tyre technician'] },
  { label: 'Cleaning & upkeep', category: 'Cleaning', options: ['Home cleaner', 'Deep cleaning specialist', 'Pest control technician', 'Laundry service', 'Gardener', 'Pool maintenance technician'] },
  { label: 'Woodwork & fittings', category: 'Carpentry', options: ['Carpenter', 'Furniture assembler', 'Cabinet maker', 'Door and window fitter'] },
  { label: 'Appliances & electronics', category: 'Other services', options: ['Appliance repair technician', 'Refrigerator technician', 'Washing machine technician', 'TV technician', 'Computer repair technician', 'Mobile phone repair technician'] },
  { label: 'Home improvement & moving', category: 'Other services', options: ['Handyperson', 'Painter', 'Mason', 'Tiler', 'Roofer', 'Welder', 'Locksmith', 'Glass technician', 'Mover'] },
]
type Message = { role: Role; text: string }
type JobStatus = 'Pending' | 'Accepted' | 'Declined'
type Job = { id: number; proId: number; title: string; details: string; area: string; rate: number; status: JobStatus }
const jobStatuses = ['Pending', 'Accepted', 'Declined'] as const
const initialJobs: Job[] = [
  { id: 1, proId: 0, title: 'Fix a leaking kitchen tap', details: 'The kitchen tap keeps dripping even when fully closed. Weekday mornings work best for a visit.', area: 'Indiranagar', rate: 350, status: 'Pending' },
  { id: 2, proId: 0, title: 'Check the bathroom water pressure', details: 'The shower pressure dropped recently. I’d like someone to check the line and fittings.', area: 'Domlur', rate: 350, status: 'Accepted' },
  { id: 3, proId: 1, title: 'AC is running but not cooling', details: 'My split AC turns on normally, but the room stays warm. It was last serviced a year ago.', area: 'Jeevan Bima Nagar', rate: 499, status: 'Pending' },
]
const initialThreads: Record<number, Message[]> = { 0: [
  { role: 'customer', text: 'Hi Rajesh! Can you take a look at a dripping kitchen tap?' },
  { role: 'provider', text: 'Hi! Yes, I can help. Is the leak at the base of the tap or at the spout?' },
] }
const primaryButton = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-forest px-5 text-sm font-extrabold text-white hover:bg-forest-hover disabled:opacity-65'
const paleButton = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-mint px-4 text-sm font-extrabold text-forest hover:bg-mint-hover'
const kicker = 'text-xs font-extrabold tracking-[.15em] text-forest uppercase'
const pageTitle = 'mt-2 text-[clamp(2rem,5vw,3.25rem)] leading-[1.06] font-extrabold tracking-[-.055em]'
const field = 'mt-1 block min-h-11 w-full min-w-0 rounded-xl border border-input-line bg-white px-3 text-sm'

function currentPage(): Page {
  const route = window.location.hash.slice(1)
  return route === 'login' || route === 'services' || route === 'provider' || route === 'provider-setup' || route === 'requests' ? route : 'home'
}

const areaPoints = [[0, 0], [0.6, -1], [2.1, -1.15], [-0.9, -2.97], [-3.4, 0.8], [0.9, -5.73], [-5.9, -1.9]]
function distance(pro: Pro, area: string) {
  if (area === areas[0] && pro.id < pros.length) return pro.km
  const [[x, y], [a, b]] = [areaPoints[areas.indexOf(pro.area)], areaPoints[areas.indexOf(area)]]
  return Math.round(Math.hypot(x - a, y - b) * 10) / 10
}

function Portrait({ pro }: { pro: Pro }) {
  const [failed, setFailed] = useState(false)
  return <div className="grid size-[62px] shrink-0 place-items-center overflow-hidden rounded-[14px] bg-mint font-bold text-forest">
    {failed || pro.id >= pros.length ? pro.name.split(/\s+/).map(part => part[0]).slice(0, 2).join('') : <img alt="" className="size-full object-cover" src={`/nearhand-pro-${pro.id}.webp`} onError={() => setFailed(true)} />}
  </div>
}

function ProviderCard({ pro, km, saved, list, onSave, onOpen }: { pro: Pro; km: number; saved: boolean; list: boolean; onSave: () => void; onOpen: () => void }) {
  return <article className={`rounded-[22px] border border-line bg-white p-4 sm:p-5 ${list ? 'xl:grid xl:grid-cols-[minmax(220px,1fr)_minmax(200px,1fr)_auto_minmax(220px,auto)] xl:items-center xl:gap-4' : ''}`}>
    <div className="flex items-start gap-3.5">
      <Portrait pro={pro} />
      <div className="min-w-0 flex-1 pt-1">
        <div className="flex flex-wrap items-center gap-x-1.5"><h3 className="text-[18px] leading-snug font-extrabold tracking-[-.03em] break-words">{pro.name}</h3>{pro.id < pros.length && <span title="Sample profile"><Icon name="shield" size={16} className="text-forest" /></span>}</div>
        <p className="mt-1 text-sm break-words text-muted">{pro.trade}</p>
      </div>
      <button type="button" onClick={onSave} aria-pressed={saved} aria-label={`${saved ? 'Unsave' : 'Save'} ${pro.name}`} className={`icon-button -mt-0.5 -mr-0.5 ${saved ? 'bg-mint text-forest' : 'bg-paper text-muted'}`}><Icon name="bookmark" size={17} className={saved ? 'fill-current' : ''} /></button>
    </div>
    <div className={`mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm ${list ? 'xl:mt-0' : ''}`}>
      {pro.reviews > 0 ? <span className="flex items-center gap-1.5"><Icon name="star" size={15} className="text-[#99610b]" /><strong>{pro.rating.toFixed(1)}</strong><span className="text-muted">({pro.reviews} reviews)</span></span> : <span className="font-bold text-forest">New listing</span>}
      <span className="flex items-center gap-1 text-muted"><Icon name="pin" size={16} />{km ? `${km.toFixed(1)} km away` : 'In this area'}</span>
    </div>
    <p className={`mt-4 inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-bold ${list ? 'xl:mt-0' : ''} ${pro.available ? 'bg-mint text-forest' : 'bg-[#f4efe5] text-[#674f30]'}`}><span className="size-1.5 rounded-full bg-current" />{pro.available ? 'Available today' : 'Available tomorrow'}</p>
    <div className={`mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3.5 ${list ? 'xl:mt-0 xl:border-0 xl:pt-0' : ''}`}>
      <p className="text-sm text-muted"><strong className="text-lg font-extrabold text-ink">₹{pro.rate.toLocaleString('en-IN')}</strong><span> / visit</span></p>
      <button type="button" onClick={onOpen} aria-label={`View profile for ${pro.name}`} className="flex min-h-11 items-center gap-2 rounded-full bg-mint px-3.5 text-sm font-extrabold text-forest hover:bg-mint-hover">View profile <Icon name="arrow" size={15} /></button>
    </div>
  </article>
}

function Modal({ title, eyebrow, children, onClose }: { title: string; eyebrow: string; children: ReactNode; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => { if (!dialog.current?.open) dialog.current?.showModal() }, [])
  useEffect(() => { heading.current?.focus() }, [title])
  return <dialog ref={dialog} aria-labelledby="panel-title" onClose={onClose} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }} className="m-auto max-h-[90dvh] w-[min(92vw,560px)] overflow-auto rounded-[24px] bg-white text-ink shadow-2xl backdrop:bg-[#141e3bcc]">
    <div className="p-5 sm:p-7">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div><p className="text-xs font-extrabold tracking-[.13em] text-forest uppercase">{eyebrow}</p><h2 ref={heading} tabIndex={-1} id="panel-title" className="mt-1 text-2xl font-extrabold tracking-tight focus:outline-none sm:text-3xl">{title}</h2></div>
        <button type="button" aria-label="Close dialog" onClick={() => dialog.current?.close()} className="icon-button bg-paper"><Icon name="close" /></button>
      </div>
      {children}
    </div>
  </dialog>
}

function Profile({ pro, km, action, onAction, onRequest }: { pro: Pro; km: number; action: string; onAction: () => void; onRequest?: () => void }) {
  return <>
      <div className="flex items-center gap-3"><Portrait pro={pro} /><div className="min-w-0 text-sm break-words text-muted">{pro.business && <p className="font-extrabold text-ink">{pro.business}</p>}<p>{pro.trade} · {pro.years} years of experience</p></div></div>
      <p className="mt-4 text-muted">{pro.about}</p>
      <div className="mt-4 flex flex-wrap gap-2">{pro.skills.map(skill => <span className="rounded-full bg-mint px-3 py-1.5 text-sm font-semibold text-forest" key={skill}>{skill}</span>)}</div>
      <div className="mt-4 grid gap-2 rounded-xl bg-paper p-4 text-sm">
        <p className="flex items-center gap-2"><Icon name="pin" size={17} /> {pro.area}{km ? ` · ${km.toFixed(1)} km away` : ''}</p>
        <p className="flex items-center gap-2"><Icon name="clock" size={17} /> {pro.available ? 'Available today' : 'Available tomorrow'} · ₹{pro.rate.toLocaleString('en-IN')} per visit</p>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {onRequest && <button type="button" onClick={onRequest} className={primaryButton}>Request a visit <Icon name="arrow" size={17} /></button>}
        <button type="button" onClick={onAction} className={paleButton}><Icon name="chat" size={17} />{action}</button>
      </div>
  </>
}

function Pricing({ pro, onSave, onChat }: { pro: Pro; onSave: (rate: number) => void; onChat: () => void }) {
  const [amount, setAmount] = useState(String(pro.rate))
  const [confirmed, setConfirmed] = useState(false)
  const valid = Number.isInteger(Number(amount)) && Number(amount) >= 1 && Number(amount) <= 99999
  return <>
    <div className="flex items-center gap-3"><Portrait pro={pro} /><div><p className="font-extrabold">{pro.name}</p><p className="text-sm text-muted">{pro.trade} · ₹{pro.rate.toLocaleString('en-IN')} per visit</p></div></div>
    <form className="mt-5 rounded-2xl border border-line p-4" onSubmit={event => { event.preventDefault(); if (valid) { onSave(Number(amount)); setConfirmed(true) } }}>
      <label htmlFor="visit-price" className="text-sm font-bold">Fixed visit price (₹)</label>
      <p id="price-note" className="mt-1 text-sm text-muted">Set a whole-rupee price between ₹1 and ₹99,999. Changes appear in the directory for this session only.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <input id="visit-price" aria-describedby="price-note" type="number" inputMode="numeric" min="1" max="99999" step="1" required value={amount} onChange={event => { setAmount(event.target.value); setConfirmed(false) }} className="min-h-11 min-w-[125px] flex-1 rounded-xl border border-input-line px-3" />
        <button type="submit" disabled={!valid} className={primaryButton}>Save price</button>
      </div>
      {confirmed && <p role="status" className="mt-2 text-sm font-bold text-forest">Price updated in the directory.</p>}
    </form>
    <button type="button" onClick={onChat} className={`${paleButton} mt-4`}><Icon name="chat" size={17} />Open customer chat</button>
  </>
}

function Chat({ pro, directory, role, messages, onSend, onChangePro, onBack }: { pro: Pro; directory: Pro[]; role: Role; messages: Message[]; onSend: (text: string) => void; onChangePro: (id: number) => void; onBack: () => void }) {
  const [drafts, setDrafts] = useState<Record<number, string>>({})
  const text = drafts[pro.id] ?? ''
  const setText = (value: string) => setDrafts(previous => ({ ...previous, [pro.id]: value }))
  const log = useRef<HTMLDivElement>(null)
  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight }, [pro.id, messages.length])
  return <>
    <div className="flex flex-wrap items-center justify-between gap-2">
      {role === 'customer' ? <label className="min-w-0 flex-1 text-sm font-bold">Chat with
        <select value={pro.id} onChange={event => onChangePro(Number(event.target.value))} className={`${field} px-2`}>{directory.map(person => <option key={person.id} value={person.id}>{person.name} · {person.trade}</option>)}</select>
      </label> : <div className="flex items-center gap-2 text-sm"><span className="icon-button bg-mint text-forest"><Icon name="user" size={18} /></span><div><strong>Aditi Sharma</strong><p className="text-muted">Demo customer</p></div></div>}
      <button type="button" onClick={onBack} className={`${paleButton} self-end`}>{role === 'provider' ? 'Back to workspace' : 'View profile'}</button>
    </div>
    <p id="chat-note" className="mt-3 text-sm text-muted">Demo chat. Messages appear only in this session and aren’t delivered to anyone.</p>
    <div ref={log} role="log" aria-label="Conversation" className="mt-3 flex max-h-[34vh] min-h-32 flex-col gap-3 overflow-y-auto rounded-2xl bg-paper p-3">
      {messages.length ? messages.map((message, index) => <div key={index} className={`max-w-[88%] rounded-2xl px-3.5 py-2 text-sm break-words ${message.role === role ? 'self-end bg-forest text-white' : 'self-start border border-line bg-white'}`}>
        <p className="mb-0.5 text-xs font-extrabold">{message.role === role ? 'You' : message.role === 'provider' ? pro.name : 'Aditi Sharma'}</p><p className="whitespace-pre-wrap">{message.text}</p>
      </div>) : <p className="m-auto text-center text-sm text-muted">No messages yet. Start the conversation below.</p>}
    </div>
    <form className="mt-3 flex flex-wrap gap-2" onSubmit={event => { event.preventDefault(); if (text.trim()) { onSend(text.trim()); setText('') } }}>
      <input aria-label="Message" aria-describedby="chat-note" value={text} onChange={event => setText(event.target.value)} maxLength={500} placeholder="Write a message…" className="min-h-11 min-w-[140px] flex-1 rounded-full border border-input-line px-4 text-sm" />
      <button type="submit" disabled={!text.trim()} className={primaryButton}>Send <Icon name="arrow" size={16} /></button>
    </form>
  </>
}

function Landing({ onCategory, onImageReady }: { onCategory: (category: string) => void; onImageReady: () => void }) {
  const [imageFailed, setImageFailed] = useState(false)
  const steps = [
    { icon: 'search', title: 'Find the right local pro', text: 'Browse services by neighborhood, then compare prices, ratings, and availability.' },
    { icon: 'chat', title: 'Tell them what you need', text: 'Describe the job in a visit request, or start a chat to ask a question first.' },
    { icon: 'check', title: 'Get an answer', text: 'Your provider can accept or decline the job. Check the status in My requests.' },
  ]
  return <div className="pb-12">
    <section aria-labelledby="hero-title" className="mt-6 grid items-center overflow-hidden rounded-[28px] border border-line bg-white md:min-h-[425px] md:grid-cols-[1.1fr_1fr]">
      <div className="order-2 px-5 pt-3 pb-8 sm:px-9 md:order-1 md:py-10 lg:px-12">
        <p className={`${kicker} inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1.5`}><Icon name="pin" size={15} /> Your neighborhood network</p>
        <h1 id="hero-title" className="mt-4 text-[clamp(2.45rem,5.5vw,4.7rem)] leading-[1.01] font-extrabold tracking-[-.068em]">Good help is<br /><span className="text-forest">closer than you think.</span></h1>
        <p className="mt-4 max-w-[470px] leading-relaxed text-muted">Find local plumbers, electricians, mechanics, and more. Compare visit prices and request help right in your neighborhood.</p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <a className={primaryButton} href="#services">Explore services <Icon name="arrow" size={17} /></a>
          <a className={paleButton} href="#login">Sign in <Icon name="user" size={17} /></a>
        </div>
      </div>
      <div style={{ borderBottomLeftRadius: "46px", borderBottomRightRadius: "46px", borderTopLeftRadius: "46px", borderTopRightRadius: "46px" }} className="order-1 grid min-h-[200px] place-items-center bg-white md:order-2 gap-x-[0px] gap-y-[0px]">
        {imageFailed ? <div className="flex items-center gap-2 text-sm font-bold text-forest"><Icon name="carpentry" /> Local repair services</div> : <img src="/nearhand-hero.webp" onLoad={onImageReady} onError={() => { setImageFailed(true); onImageReady() }} alt="3D cartoon carpenter with a hammer and tool belt" className="h-[min(62vw,275px)] w-full object-contain md:h-[390px] lg:h-[430px]" />}
      </div>
    </section>
    <section aria-labelledby="popular-title" className="mt-9">
      <p className={kicker}>Explore nearby</p>
      <h2 id="popular-title" className="mt-1.5 text-3xl font-extrabold tracking-[-.045em]">What can we help with?</h2>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {categories.slice(1).map(item => <a key={item.name} href="#services" onClick={() => onCategory(item.name)} className="flex min-h-[94px] items-center justify-center gap-2 rounded-2xl border border-line bg-white px-2 text-sm font-extrabold hover:bg-mint"><CategoryModel item={item} />{item.name}</a>)}
      </div>
    </section>
    <section aria-labelledby="steps-title" className="mt-9 rounded-[24px] bg-mint p-5 sm:p-7">
      <p className={kicker}>How it works</p>
      <h2 id="steps-title" className="mt-1.5 text-3xl font-extrabold tracking-[-.045em]">From a small fix to a booked visit</h2>
      <ol className="mt-4 grid gap-3 md:grid-cols-3">
        {steps.map((step, index) => <li key={step.title} className="rounded-2xl border border-line bg-white p-4">
          <div className="flex items-center justify-between"><span className="icon-button bg-mint text-forest"><Icon name={step.icon} /></span><span className="text-sm font-extrabold text-forest">0{index + 1}</span></div>
          <h3 className="mt-3 font-extrabold">{step.title}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
        </li>)}
      </ol>
    </section>
  </div>
}

function LoginPage({ onEnter }: { onEnter: () => void }) {
  const [email, setEmail] = useState('')
  const [mobile, setMobile] = useState('')
  return <section className="mx-auto my-8 max-w-[460px] rounded-[26px] border border-line bg-white p-5 shadow-[0_16px_45px_-34px_#2445a6] sm:my-14 sm:p-8">
    <span className="grid size-12 place-items-center rounded-2xl bg-mint text-forest"><Icon name="user" size={23} /></span>
    <h1 className={`${pageTitle} mt-4`}>Sign in</h1>
    <p className="mt-2 text-sm text-muted">Continue to Nearby as a customer.</p>
    <form aria-describedby="login-note" className="mt-6 grid gap-4" onSubmit={event => { event.preventDefault(); onEnter() }}>
      <label className="text-sm font-bold">Gmail address<input type="email" name="email" autoComplete="off" required pattern=".+@[gG][mM][aA][iI][lL][.][cC][oO][mM]" title="Use a Gmail address ending in @gmail.com" value={email} onChange={event => setEmail(event.target.value)} className={field} placeholder="name@gmail.com" /></label>
      <label className="text-sm font-bold">Mobile number <span className="font-normal text-muted">(+91)</span><input type="tel" name="mobile" autoComplete="off" inputMode="numeric" required pattern="[0-9]{10}" title="Enter a 10-digit mobile number" maxLength={10} value={mobile} onChange={event => setMobile(event.target.value)} className={field} placeholder="10-digit mobile number" /></label>
      <button type="submit" className={primaryButton}>Continue <Icon name="arrow" size={17} /></button>
    </form>
    <p id="login-note" className="mt-4 text-sm leading-relaxed text-muted">Demo only. Google sign-in and SMS verification aren’t connected. Use sample details, not your own.</p>
    <button type="button" className="min-h-11 rounded-lg text-sm font-extrabold text-forest hover:underline" onClick={() => { setEmail('customer.demo@gmail.com'); setMobile('0000000000') }}>Fill with sample details</button>
    <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 border-t border-line pt-2 text-sm">
      <p className="text-muted">Offer a service?</p><a href="#provider-setup" className="inline-flex min-h-11 items-center gap-1.5 rounded-lg font-extrabold text-forest hover:underline">Provider setup <Icon name="arrow" size={16} /></a>
    </div>
  </section>
}

function ProviderSetup({ existing, directory, onSave, onDemo }: { existing?: ProviderDetails; directory: Pro[]; onSave: (details: ProviderDetails) => void; onDemo: (id: number) => void }) {
  const [trade, setTrade] = useState(existing?.trade ?? '')
  const [sampleId, setSampleId] = useState(0)
  const [error, setError] = useState('')
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const text = (name: string) => String(data.get(name) ?? '').trim()
    const name = text('name'), about = text('about'), otherTrade = text('otherTrade')
    if (!name || !about || (trade === 'other' && !otherTrade)) { setError('Enter a name, a description, and your trade before continuing.'); return }
    onSave({
      name, business: text('business'), mobile: text('mobile'), email: text('email'), trade, otherTrade,
      area: text('area'), years: Number(data.get('years')), rate: Number(data.get('rate')), skills: text('skills'), about, available: data.get('available') === 'on',
    })
  }
  return <section aria-labelledby="setup-title" className="mx-auto max-w-[930px] py-8 sm:py-12">
    <p className={kicker}>Provider setup</p>
    <h1 id="setup-title" className={pageTitle}>{existing ? 'Edit your provider profile' : 'Create your provider profile'}</h1>
    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">Choose your trade, tell customers what you do, and set your visit price. Use sample contact details for this demo. Nothing is sent, and contact details aren’t shown on your listing.</p>
    <form onSubmit={submit} className="mt-5 grid gap-4">
      <fieldset className="min-w-0 rounded-[22px] border border-line bg-white px-4 pb-5 sm:px-6">
        <legend className="px-2 text-lg font-extrabold">Contact details</legend>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-bold">Full name<input name="name" className={field} defaultValue={existing?.name} required maxLength={65} placeholder="e.g. Asha Rao" /></label>
          <label className="text-sm font-bold">Business name <span className="font-normal text-muted">(optional)</span><input name="business" className={field} defaultValue={existing?.business} maxLength={65} placeholder="e.g. Asha Home Repairs" /></label>
          <label className="text-sm font-bold">Mobile number <span className="font-normal text-muted">(+91)</span><input name="mobile" type="tel" inputMode="numeric" required pattern="[0-9]{10}" title="Enter a 10-digit mobile number" maxLength={10} className={field} defaultValue={existing?.mobile} placeholder="10-digit mobile number" /></label>
          <label className="text-sm font-bold">Email address<input name="email" type="email" required className={field} defaultValue={existing?.email} placeholder="name@example.com" /></label>
        </div>
      </fieldset>
      <fieldset className="min-w-0 rounded-[22px] border border-line bg-white px-4 pb-5 sm:px-6">
        <legend className="px-2 text-lg font-extrabold">Service details</legend>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <label className="min-w-0 text-sm font-bold">Primary trade<select name="trade" required value={trade} onChange={event => setTrade(event.target.value)} className={field}>
            <option value="" disabled>Select your field</option>
            {tradeGroups.map(group => <optgroup key={group.label} label={group.label}>{group.options.map(option => <option key={option}>{option}</option>)}</optgroup>)}
            <option value="other">Other (enter your trade)</option>
          </select></label>
          {trade === 'other' && <label className="text-sm font-bold">Your trade<input name="otherTrade" required maxLength={60} className={field} defaultValue={existing?.otherTrade} placeholder="e.g. Upholstery repair" /></label>}
          <label className="text-sm font-bold">Service neighborhood<select name="area" defaultValue={existing?.area ?? ''} required className={field}><option value="" disabled>Select a Bengaluru neighborhood</option>{areas.map(area => <option key={area}>{area}</option>)}</select></label>
          <label className="text-sm font-bold">Years of experience<input name="years" type="number" min={0} max={70} step={1} required className={field} defaultValue={existing?.years} placeholder="e.g. 5" /></label>
          <label className="text-sm font-bold">Fixed visit price (₹)<input name="rate" type="number" min={1} max={99999} step={1} required className={field} defaultValue={existing?.rate} placeholder="e.g. 400" /></label>
          <label className="text-sm font-bold sm:col-span-2">Specialties <span className="font-normal text-muted">(optional, separated by commas)</span><input name="skills" maxLength={180} className={field} defaultValue={existing?.skills} placeholder="e.g. Leak repair, pipe fitting, installation" /></label>
          <label className="text-sm font-bold sm:col-span-2">About your services<textarea name="about" required maxLength={500} rows={4} className={`${field} py-2`} defaultValue={existing?.about} placeholder="Describe the jobs you take and what customers can expect." /></label>
          <label className="flex min-h-11 items-center gap-2 text-sm font-bold"><input name="available" type="checkbox" defaultChecked={existing?.available ?? true} className="size-5 accent-forest" />Available for visits today</label>
        </div>
      </fieldset>
      {error && <p role="alert" className="text-sm font-bold text-[#8c2f36]">{error}</p>}
      <div className="flex flex-wrap gap-2"><button type="submit" className={primaryButton}>{existing ? 'Save profile' : 'Create demo profile'} <Icon name="arrow" size={17} /></button><a href={existing ? '#provider' : '#login'} className={paleButton}>{existing ? 'Cancel' : 'Customer sign-in'}</a></div>
    </form>
    {!existing && <form onSubmit={event => { event.preventDefault(); onDemo(sampleId) }} className="mt-7 flex flex-wrap items-end gap-3 rounded-[22px] border border-line bg-white p-4 sm:p-5">
      <label className="min-w-0 flex-[1_1_220px] text-sm font-bold">Or choose an existing demo profile<select value={sampleId} onChange={event => setSampleId(Number(event.target.value))} className={field}>{directory.map(pro => <option key={pro.id} value={pro.id}>{pro.name} · {pro.trade}</option>)}</select></label>
      <button type="submit" className={paleButton}>Open demo workspace</button>
    </form>}
  </section>
}

function RequestForm({ pro, area, onSubmit, onBack }: { pro: Pro; area: string; onSubmit: (job: Pick<Job, 'title' | 'details' | 'area'>) => void; onBack: () => void }) {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [visitArea, setVisitArea] = useState(area)
  return <form className="grid gap-3" onSubmit={event => { event.preventDefault(); if (title.trim() && details.trim()) onSubmit({ title: title.trim(), details: details.trim(), area: visitArea }) }}>
    <p className="rounded-xl bg-paper p-3 text-sm text-muted"><strong className="text-ink">{pro.name}</strong> · ₹{pro.rate.toLocaleString('en-IN')} per visit. This is a demo request and does not book a real visit.</p>
    <label className="text-sm font-bold">What needs fixing?<input autoComplete="off" className={field} required maxLength={80} value={title} onChange={event => setTitle(event.target.value)} placeholder="e.g. Fix a leaking tap" /></label>
    <label className="text-sm font-bold">Job details<textarea className={`${field} py-2`} required maxLength={500} rows={3} value={details} onChange={event => setDetails(event.target.value)} placeholder="Describe the issue and any timing preferences." /></label>
    <label className="text-sm font-bold">Visit neighborhood<select className={field} value={visitArea} onChange={event => setVisitArea(event.target.value)}>{areas.map(name => <option key={name}>{name}</option>)}</select></label>
    <div className="mt-2 flex flex-wrap gap-2"><button type="submit" disabled={!title.trim() || !details.trim()} className={primaryButton}>Add demo request</button><button type="button" onClick={onBack} className={paleButton}>Back to profile</button></div>
  </form>
}

function JobCard({ job, person, onChat, onDecision }: { job: Job; person: string; onChat: () => void; onDecision?: (status: 'Accepted' | 'Declined') => void }) {
  return <article className="rounded-[20px] border border-line bg-white p-4 sm:p-5">
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0"><p className="text-sm font-semibold text-muted">{person}</p><h3 className="mt-1 text-lg font-extrabold break-words">{job.title}</h3></div>
      <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-extrabold ${job.status === 'Pending' ? 'bg-[#faf0d9] text-[#674c20]' : job.status === 'Accepted' ? 'bg-mint text-forest' : 'bg-[#fae9e7] text-[#843b33]'}`}>{job.status}</span>
    </div>
    <p className="mt-2 text-sm break-words whitespace-pre-wrap text-muted">{job.details}</p>
    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-bold text-forest">
      <span className="inline-flex items-center gap-1"><Icon name="pin" size={16} /> {job.area}</span><span>₹{job.rate.toLocaleString('en-IN')} per visit</span>
    </div>
    <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-3">
      {onDecision && job.status === 'Pending' && <><button type="button" onClick={() => onDecision('Accepted')} aria-label={`Accept ${job.title}`} className={primaryButton}><Icon name="check" size={16} />Accept</button><button type="button" onClick={() => onDecision('Declined')} aria-label={`Decline ${job.title}`} className={paleButton}>Decline</button></>}
      <button type="button" onClick={onChat} className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-extrabold text-forest hover:bg-mint"><Icon name="chat" size={17} />Message {onDecision ? 'customer' : 'provider'}</button>
    </div>
  </article>
}

function ProviderWorkspace({ pro, jobs, onPrice, onChat, onDecision }: { pro: Pro; jobs: Job[]; onPrice: () => void; onChat: () => void; onDecision: (id: number, status: 'Accepted' | 'Declined') => void }) {
  const [filter, setFilter] = useState<JobStatus | 'All'>('All')
  const [notice, setNotice] = useState('')
  const visible = jobs.filter(job => filter === 'All' || job.status === filter)
  return <div className="py-8 sm:py-10">
    <div className="flex flex-wrap items-end justify-between gap-4 rounded-[24px] border border-line bg-white p-5 sm:p-7">
      <div><p className={kicker}>Provider workspace</p><h1 className={pageTitle}>Customer job requests</h1><p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">Review what customers need, then accept or decline each request. Decisions are visible in the customer demo.</p></div>
      <div className="flex items-center gap-3"><Portrait pro={pro} /><div><p className="font-extrabold">{pro.name}</p><p className="text-sm text-muted">{pro.trade}</p></div></div>
    </div>
    <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
      {jobStatuses.map(status => <button key={status} type="button" aria-pressed={filter === status} onClick={() => setFilter(filter === status ? 'All' : status)} className={`rounded-2xl border px-2 py-3 text-left sm:px-5 ${filter === status ? 'border-forest bg-forest text-white' : 'border-line bg-white hover:bg-mint'}`}><span className="block text-2xl font-extrabold">{jobs.filter(job => job.status === status).length}</span><span className="text-sm font-bold">{status}</span></button>)}
    </div>
    <div className="mt-6 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
      <section aria-labelledby="jobs-title">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 id="jobs-title" className="text-2xl font-extrabold tracking-tight">{filter === 'All' ? 'All requests' : `${filter} requests`}</h2>{filter !== 'All' && <button type="button" className={paleButton} onClick={() => setFilter('All')}>Show all</button>}</div>
        <p role="status" className={notice ? 'mb-3 text-sm font-bold text-forest' : 'sr-only'}>{notice}</p>
        <div className="grid gap-3">
          {visible.length ? visible.map(job => <JobCard key={job.id} job={job} person="Aditi Sharma · Demo customer" onChat={onChat} onDecision={status => { onDecision(job.id, status); setNotice(`“${job.title}” ${status.toLowerCase()}.`) }} />) : <p className="rounded-2xl border border-line bg-white p-5 text-sm text-muted">No {filter === 'All' ? 'job' : filter.toLowerCase()} requests yet.</p>}
        </div>
      </section>
      <aside aria-labelledby="tools-title" className="rounded-[20px] border border-line bg-white p-5">
        <p className={kicker}>Your listing</p><h2 id="tools-title" className="mt-1 text-xl font-extrabold">Provider tools</h2>
        <p className="mt-3 text-sm text-muted">Current visit price</p><p className="text-2xl font-extrabold">₹{pro.rate.toLocaleString('en-IN')}</p>
        <div className="mt-3 grid gap-2"><button type="button" onClick={onPrice} className={primaryButton}>Edit visit price</button><button type="button" onClick={onChat} className={paleButton}><Icon name="chat" size={17} />Customer chat</button></div>
        <a href="#provider-setup" className="mt-2 inline-flex min-h-11 items-center rounded-lg text-sm font-extrabold text-forest hover:underline">{pro.id >= pros.length ? 'Edit profile details' : 'Set up your own profile'}</a>
      </aside>
    </div>
  </div>
}

export default function App() {
  const [page, setPage] = useState<Page>(currentPage)
  const [booting, setBooting] = useState(() => currentPage() === 'home')
  const [category, setCategory] = useState('All services')
  const [input, setInput] = useState('')
  const [query, setQuery] = useState('')
  const [locationInput, setLocationInput] = useState(areas[0])
  const [location, setLocation] = useState(areas[0])
  const [sort, setSort] = useState<Sort>('distance')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [saved, setSaved] = useState<number[]>([])
  const [savedOnly, setSavedOnly] = useState(false)
  const [panel, setPanel] = useState<Panel | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [providerProfiles, setProviderProfiles] = useState<ProviderDetails[]>([])
  const [rates, setRates] = useState<Record<number, number>>({})
  const [threads, setThreads] = useState(initialThreads)
  const [jobs, setJobs] = useState(initialJobs)
  const [requestNotice, setRequestNotice] = useState('')
  const [activeConversation, setActiveConversation] = useState(0)
  const main = useRef<HTMLElement>(null)
  const results = useRef<HTMLElement>(null)
  const previousPage = useRef(page)
  const scrollToResults = () => results.current?.scrollIntoView({ block: 'start' })

  useEffect(() => {
    if (!booting) return
    const timeout = window.setTimeout(() => setBooting(false), 3000)
    return () => window.clearTimeout(timeout)
  }, [booting])
  useEffect(() => {
    function syncPage() { setPage(currentPage()); setPanel(null) }
    window.addEventListener('hashchange', syncPage)
    return () => window.removeEventListener('hashchange', syncPage)
  }, [])
  useEffect(() => {
    const titles: Record<Page, string> = { home: 'Local help', login: 'Sign in', services: 'Find local services', 'provider-setup': 'Provider setup', provider: 'Provider workspace', requests: 'My requests' }
    document.title = `${titles[page]} · Nearby`
    if (previousPage.current === page) return
    previousPage.current = page
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [page])

  const addedProviders: Pro[] = providerProfiles.map((profile, index) => ({
    id: pros.length + index, name: profile.name, business: profile.business,
    trade: profile.trade === 'other' ? profile.otherTrade : profile.trade,
    category: tradeGroups.find(group => group.options.includes(profile.trade))?.category ?? 'Other services',
    rating: 0, reviews: 0, area: profile.area, km: 0, rate: profile.rate, years: profile.years, available: profile.available,
    skills: [...new Set(profile.skills.split(',').map(skill => skill.trim()).filter(Boolean))].slice(0, 8), about: profile.about,
  }))
  const directory = [...pros, ...addedProviders].map(pro => ({ ...pro, rate: rates[pro.id] ?? pro.rate }))
  const directoryCategories = directory.some(pro => pro.category === 'Other services')
    ? [...categories, { name: 'Other services', icon: 'mechanic', colors: ['#e2eaff', '#687de2', '#304cae'], tile: '#ebf0ff' }]
    : categories
  const selected = panel ? directory[panel.proId] : null
  const role = session?.role ?? 'customer'
  const providerId = session?.role === 'provider' ? session.proId : null
  const editing = providerId !== null && providerId >= pros.length ? providerProfiles[providerId - pros.length] : undefined
  const loading = booting && page === 'home'
  const matches = directory.filter(pro => (!savedOnly || saved.includes(pro.id)) && (category === 'All services' || pro.category === category) &&
    query.toLowerCase().split(/\s+/).every(word => [pro.name, pro.trade, pro.category, pro.area, ...pro.skills].join(' ').toLowerCase().includes(word))
  ).sort((a, b) => sort === 'rating' ? b.rating - a.rating || b.reviews - a.reviews : sort === 'price' ? a.rate - b.rate : distance(a, location) - distance(b, location))

  function search(event: FormEvent) {
    event.preventDefault()
    setQuery(input.trim())
    setLocation(locationInput)
    setSavedOnly(false)
    setCategory('All services')
    scrollToResults()
  }

  function reset() {
    setInput('')
    setQuery('')
    setCategory('All services')
    setSavedOnly(false)
  }

  function openChat(proId: number) {
    if (role === 'customer') setActiveConversation(proId)
    setPanel({ kind: 'chat', proId })
  }

  function navigate(destination: Page) {
    setPanel(null)
    if (currentPage() !== destination) window.location.hash = destination
  }

  function createRequest(pro: Pro, draft: Pick<Job, 'title' | 'details' | 'area'>) {
    setJobs(previous => [{ ...draft, id: Math.max(0, ...previous.map(job => job.id)) + 1, proId: pro.id, rate: pro.rate, status: 'Pending' }, ...previous])
    setRequestNotice(`“${draft.title}” was added to your demo requests.`)
    navigate('requests')
  }

  function openWorkspace(proId: number) {
    setSession({ role: 'provider', proId })
    navigate('provider')
  }

  function saveProfile(details: ProviderDetails) {
    const id = editing && providerId !== null ? providerId : pros.length + providerProfiles.length
    setProviderProfiles(previous => editing ? previous.map((profile, index) => index + pros.length === id ? details : profile) : [...previous, details])
    setRates(previous => ({ ...previous, [id]: details.rate }))
    openWorkspace(id)
  }

  return <>
    {loading && <div role="status" className="fixed inset-0 z-50 grid place-items-center bg-white">
      <div className="grid justify-items-center gap-3 text-center">
        <span className="grid size-[68px] place-items-center rounded-[24px] bg-forest text-white"><Icon name="brand" size={36} /></span>
        <p className="text-3xl font-extrabold tracking-[-.065em] text-ink">Nearby<span className="text-forest">.</span></p>
        <span aria-hidden="true" className="size-6 rounded-full border-[3px] border-line border-t-forest motion-safe:animate-spin" />
        <p className="text-sm font-semibold text-muted">Loading Nearby…</p>
      </div>
    </div>}
    <header inert={loading} className="border-b border-line bg-white">
      <div className="wrap flex min-h-[74px] flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2">
        <a href="#home" onClick={reset} aria-label="Nearby home" className="inline-flex min-h-11 items-center gap-2.5 rounded-lg text-[25px] font-extrabold tracking-[-.055em] text-ink">
          <span className="grid size-9 place-items-center rounded-[11px] bg-forest text-white"><Icon name="brand" size={23} /></span>Nearby<span className="-ml-2 text-forest">.</span>
        </a>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-2 sm:gap-3">
          <a href="#services" onClick={reset} aria-current={page === 'services' ? 'page' : undefined} className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-bold text-forest hover:underline">Explore services</a>
          {page === 'services' && <button type="button" aria-label={`Saved pros${saved.length ? ` (${saved.length})` : ''}`} aria-pressed={savedOnly} onClick={() => { reset(); setSavedOnly(!savedOnly); scrollToResults() }} className={`flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-line px-3 text-sm font-bold text-forest hover:bg-mint ${savedOnly ? 'bg-mint' : 'bg-white'}`}><Icon name="bookmark" size={17} /><span className="hidden sm:inline">Saved pros</span>{saved.length > 0 && <span className="rounded-full bg-mint px-2 py-0.5 text-xs">{saved.length}</span>}</button>}
          {providerId !== null && <a href="#provider" aria-current={page === 'provider' ? 'page' : undefined} className={paleButton}><Icon name="briefcase" size={17} />Provider workspace</a>}
          {providerId === null && (page === 'services' || page === 'requests') && <a href="#requests" aria-current={page === 'requests' ? 'page' : undefined} className={paleButton}>My requests</a>}
          {session?.role === 'customer' && page === 'services' && <button type="button" onClick={() => openChat(activeConversation)} className={paleButton}><Icon name="chat" size={17} />Messages</button>}
          {session && <button type="button" onClick={() => { setSession(null); navigate('home') }} className="min-h-11 rounded-full px-3 text-sm font-bold text-forest hover:bg-mint">Exit demo</button>}
        </nav>
      </div>
    </header>

    <main ref={main} inert={loading} tabIndex={-1} className="wrap flex-1 focus:outline-none">
      {page === 'home' && <Landing onImageReady={() => setBooting(false)} onCategory={next => { reset(); setCategory(next) }} />}
      {page === 'login' && <LoginPage onEnter={() => { setSession({ role: 'customer' }); navigate('services') }} />}
      {page === 'provider-setup' && <ProviderSetup key={editing ? providerId : 'new'} existing={editing && providerId !== null ? { ...editing, rate: directory[providerId].rate } : undefined} directory={directory} onSave={saveProfile} onDemo={openWorkspace} />}
      {page === 'provider' && (providerId !== null
        ? <ProviderWorkspace key={providerId} pro={directory[providerId]} jobs={jobs.filter(job => job.proId === providerId)}
          onPrice={() => setPanel({ kind: 'pricing', proId: providerId })}
          onChat={() => openChat(providerId)}
          onDecision={(id, status) => setJobs(previous => previous.map(job => job.id === id && job.proId === providerId && job.status === 'Pending' ? { ...job, status } : job))} />
        : <section className="my-8 rounded-[24px] border border-line bg-white p-6"><p className={kicker}>Provider workspace</p><h1 className={pageTitle}>Open your workspace</h1><p className="mt-3 text-muted">Set up your profile or choose a demo provider to review their job requests.</p><a href="#provider-setup" className={`${primaryButton} mt-5`}>Go to provider setup <Icon name="arrow" size={17} /></a></section>)}
      {page === 'requests' && <section aria-labelledby="requests-page-title" className="py-8 sm:py-10">
        <p className={kicker}>Customer demo</p><h1 id="requests-page-title" className={pageTitle}>My requests</h1>
        <p className="mt-3 max-w-xl text-sm text-muted">See what you’ve requested and whether your provider has accepted or declined. No real visits are booked.</p>
        <p role="status" className={requestNotice ? 'mt-3 text-sm font-bold text-forest' : 'sr-only'}>{requestNotice}</p>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {jobs.map(job => <JobCard key={job.id} job={job} person={directory[job.proId].name} onChat={() => providerId === null ? openChat(job.proId) : navigate('provider')} />)}
        </div>
        <a href="#services" className={`${paleButton} mt-5`}>Browse more services <Icon name="arrow" size={17} /></a>
      </section>}
      {page === 'services' && <>
      <section aria-labelledby="directory-title" className="mt-6 rounded-[26px] border border-line bg-white p-5 sm:mt-8 sm:p-8">
        <p className={kicker}>Local service directory</p>
        <h1 id="directory-title" className={pageTitle}>Find help near you</h1>
        <p className="mt-3 max-w-[480px] text-sm text-muted">Search by service, provider, or neighborhood in Bengaluru.</p>
        <form onSubmit={search} role="search" className="mt-5 flex max-w-[720px] flex-col gap-1 rounded-[17px] border border-line bg-white p-1.5 text-ink sm:flex-row sm:items-center">
          <div className="flex min-w-0 flex-1 items-center gap-2.5 px-3"><Icon name="search" size={20} className="shrink-0 text-forest" /><input aria-label="Service or professional" type="search" value={input} onChange={event => setInput(event.target.value)} placeholder="What do you need help with?" className="min-h-11 w-full min-w-0 rounded-md px-0.5 text-sm placeholder:text-muted" /></div>
          <div className="relative flex items-center gap-2 border-t border-line px-3 sm:w-[190px] sm:border-t-0 sm:border-l"><Icon name="pin" size={19} className="shrink-0 text-forest" /><select aria-label="Neighborhood in Bengaluru" value={locationInput} onChange={event => setLocationInput(event.target.value)} className="min-h-11 w-full min-w-0 appearance-none rounded-md pr-4 text-sm font-semibold">{areas.map(area => <option key={area}>{area}</option>)}</select><Icon name="chevron" size={13} className="pointer-events-none absolute right-3 text-muted" /></div>
          <button type="submit" className="flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-[12px] bg-forest px-5 text-sm font-extrabold text-white hover:bg-forest-hover">Find pros <Icon name="arrow" size={16} /></button>
        </form>
      </section>

      <section aria-label="Service categories" className={`mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3 ${directoryCategories.length === 8 ? 'lg:grid-cols-8' : 'lg:grid-cols-7'}`}>
        {directoryCategories.map(item => <button key={item.name} type="button" aria-pressed={category === item.name && !savedOnly} onClick={() => { reset(); setCategory(item.name) }} className={`flex min-h-[99px] flex-col items-center justify-center gap-2 rounded-[17px] border px-2 py-2 text-center text-sm font-bold ${category === item.name && !savedOnly ? 'border-forest bg-forest text-white' : 'border-line bg-white text-ink hover:border-input-line hover:bg-mint'}`}>
          <CategoryModel item={item} />{item.name}
        </button>)}
      </section>

      <section ref={results} aria-labelledby="results-title" className="mt-8 scroll-mt-5 pb-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-extrabold tracking-[.13em] text-forest uppercase"><Icon name="pin" size={15} /> {location}, Bengaluru</p>
            <h2 id="results-title" className="mt-1.5 text-[clamp(1.85rem,4vw,2.6rem)] leading-tight font-extrabold tracking-[-.055em]">{savedOnly ? 'Saved professionals' : category === 'All services' ? 'Professionals near you' : `${category} near you`}</h2>
            <p role="status" className="mt-1 text-sm text-muted">{matches.length} {matches.length === 1 ? 'professional' : 'professionals'} {savedOnly ? 'saved' : 'found'}{query && <> for “{query}”</>}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 pb-0.5">
            <div className="relative flex items-center rounded-full border border-line bg-white">
              <Icon name="sort" size={16} className="pointer-events-none absolute left-3.5 text-forest" />
              <select aria-label="Sort professionals" value={sort} onChange={event => setSort(event.target.value as Sort)} className="min-h-11 cursor-pointer appearance-none rounded-full pr-9 pl-9 text-sm font-bold"><option value="distance">Nearest first</option><option value="rating">Top rated</option><option value="price">Lowest price</option></select>
              <Icon name="chevron" size={14} className="pointer-events-none absolute right-3.5 text-muted" />
            </div>
            <div role="group" aria-label="Results layout" className="flex items-center gap-0.5 rounded-full border border-line bg-white p-0.5">
              {(['grid', 'list'] as const).map(layout => <button type="button" key={layout} aria-label={`${layout === 'grid' ? 'Grid' : 'List'} view`} aria-pressed={view === layout} onClick={() => setView(layout)} className={`icon-button ${view === layout ? 'bg-forest text-white' : 'text-muted hover:bg-mint'}`}><Icon name={layout} size={18} /></button>)}
            </div>
          </div>
        </div>
        {matches.length ? <div className={`mt-5 grid gap-3.5 ${view === 'grid' ? 'sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
          {matches.map(pro => <ProviderCard key={pro.id} pro={pro} km={distance(pro, location)} saved={saved.includes(pro.id)} list={view === 'list'} onSave={() => setSaved(previous => previous.includes(pro.id) ? previous.filter(id => id !== pro.id) : [...previous, pro.id])} onOpen={() => setPanel({ kind: 'profile', proId: pro.id })} />)}
        </div> : <div className="mt-5 rounded-[22px] border border-line bg-white px-5 py-10 text-center">
          <div className="mx-auto grid size-12 place-items-center rounded-xl bg-mint text-forest"><Icon name={savedOnly ? 'bookmark' : 'search'} /></div>
          <h3 className="mt-3 text-xl font-extrabold">{savedOnly ? 'No saved pros yet' : 'No matching professionals'}</h3>
          <p className="mx-auto mt-1 max-w-md text-sm text-muted">{savedOnly ? 'Use the bookmark button on a profile to keep it handy.' : 'Try a different search term or browse all service categories.'}</p>
          <button type="button" onClick={reset} className="mt-4 min-h-11 rounded-full bg-forest px-5 text-sm font-bold text-white">Browse all services</button>
        </div>}
      </section>
      </>}
    </main>
    <footer inert={loading} className="border-t border-line"><div className="wrap flex flex-wrap items-center justify-between gap-2 py-5 text-sm text-muted"><span className="font-extrabold text-forest">Nearby.</span><span>Demo directory · Changes stay in this session</span></div></footer>
    {panel && <Modal
      title={panel.kind === 'request' ? 'Request a visit' : panel.kind === 'pricing' ? 'Set your visit price' : panel.kind === 'chat' ? 'Messages' : selected?.name ?? 'Profile'}
      eyebrow={panel.kind === 'request' ? 'Customer demo' : panel.kind === 'pricing' ? 'Provider workspace' : panel.kind === 'chat' ? `${role} demo` : 'Sample provider profile'}
      onClose={() => setPanel(null)}
    >
      {panel.kind === 'profile' && selected && <Profile pro={selected} km={distance(selected, location)}
        action={providerId === null ? 'Message provider' : 'Open provider workspace'}
        onRequest={providerId === null ? () => setPanel({ kind: 'request', proId: selected.id }) : undefined}
        onAction={() => providerId === null ? openChat(selected.id) : navigate('provider')} />}
      {panel.kind === 'request' && selected && <RequestForm pro={selected} area={location} onSubmit={draft => createRequest(selected, draft)} onBack={() => setPanel({ kind: 'profile', proId: selected.id })} />}
      {panel.kind === 'pricing' && selected && <Pricing key={selected.id} pro={selected} onChat={() => openChat(selected.id)}
        onSave={rate => setRates(previous => ({ ...previous, [selected.id]: rate }))} />}
      {panel.kind === 'chat' && selected && <Chat pro={selected} directory={directory} role={role} messages={threads[selected.id] ?? []}
        onChangePro={openChat} onBack={() => role === 'provider' ? navigate('provider') : setPanel({ kind: 'profile', proId: selected.id })}
        onSend={text => setThreads(previous => ({ ...previous, [selected.id]: [...(previous[selected.id] ?? []), { role, text }] }))} />}
    </Modal>}
  </>
}
