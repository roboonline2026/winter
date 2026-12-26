import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Blocks, BookA, Brush, Gamepad2, House, Images, type LucideIcon, Map, Menu, Settings, Smile, Trophy, Users } from 'lucide-react'
import { Modal } from './ui'

const items: { to: string; name: string; icon: LucideIcon }[] = [
  { to: '/home', name: 'Басты бет', icon: House }, { to: '/map', name: 'Бес күн', icon: Map }, { to: '/lab', name: 'Зертхана', icon: Blocks }, { to: '/studio', name: 'Студия', icon: Brush },
  { to: '/sprite', name: 'Кейіпкерім', icon: Smile }, { to: '/projects', name: 'Жобаларым', icon: Images }, { to: '/maker/my', name: 'Ойыным', icon: Gamepad2 }, { to: '/words', name: 'Сөздік', icon: BookA }, { to: '/achievements', name: 'Жетістіктер', icon: Trophy }, { to: '/parents', name: 'Ата-анаға', icon: Users }, { to: '/settings', name: 'Баптау', icon: Settings },
]
export function Shell() {
  const [more, setMore] = useState(false), at = useLocation().pathname
  const link = (on: boolean) => `flex min-h-12 items-center gap-3 rounded-2xl px-3.5 font-extrabold ${on ? 'bg-royal text-white' : 'text-navy hover:bg-ice'}`
  return <div className="lg:grid lg:min-h-dvh lg:grid-cols-[236px_minmax(0,1fr)]">
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-white focus:p-3">Мазмұнға өту</a>
    <nav className="sticky top-0 hidden h-dvh flex-col border-r-2 border-line bg-white p-4 lg:flex" aria-label="Басты мәзір"><NavLink to="/home" className="mb-7 mt-2 px-2"><img src="/brand/logo.png" alt="genius_lab" className="w-44" /></NavLink>
      <div className="grid gap-1">{items.slice(0, 9).map((i) => <NavLink key={i.to} to={i.to} className={({ isActive }) => link(isActive)}><i.icon size={22} />{i.name}</NavLink>)}</div>
      <div className="mt-auto grid gap-1">{items.slice(9).map((i) => <NavLink key={i.to} to={i.to} className={({ isActive }) => link(isActive)}><i.icon size={22} />{i.name}</NavLink>)}</div></nav>
    <header className="flex items-center justify-between px-4 py-3 lg:hidden"><NavLink to="/home"><img src="/brand/logo.png" alt="genius_lab" className="h-9" /></NavLink></header>
    <div id="main" className="min-w-0"><Outlet /></div>
    <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t-2 border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden" aria-label="Мәзір">{items.slice(0, 4).map((i) => <NavLink key={i.to} to={i.to} className={({ isActive }) => `flex min-h-16 flex-col items-center justify-center gap-0.5 text-[13px] font-extrabold ${isActive ? 'text-royal' : 'text-mute'}`}><i.icon size={24} />{i.name}</NavLink>)}
      <button onClick={() => setMore(true)} className={`flex min-h-16 flex-col items-center justify-center gap-0.5 text-[13px] font-extrabold ${items.slice(4).some((i) => at.startsWith(i.to)) ? 'text-royal' : 'text-mute'}`}><Menu size={24} />Тағы</button></nav>
    <Modal open={more} onClose={() => setMore(false)} title="Мәзір"><div className="grid gap-2">{items.slice(4).map((i) => <NavLink key={i.to} to={i.to} onClick={() => setMore(false)} className={({ isActive }) => link(isActive)}><i.icon size={22} />{i.name}</NavLink>)}</div></Modal>
  </div>
}
