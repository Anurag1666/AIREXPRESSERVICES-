import { Menu, Moon, PackageCheck, Phone, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

const nav = [
  ['Home', '/'],
  ['Track', '/track'],
  ['Book Pickup', '/book'],
  ['Contact', '/contact'],
]

const Layout = ({ children }) => {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(() => localStorage.getItem('airexpress_theme') === 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('airexpress_theme', dark ? 'dark' : 'light')
  }, [dark])

  const links = (
    <>
      {nav.map(([label, path]) => (
        <NavLink key={path} to={path} onClick={() => setOpen(false)} className={({ isActive }) => `text-sm font-bold ${isActive ? 'text-orange-500' : 'text-slate-700 dark:text-slate-200'}`}>
          {label}
        </NavLink>
      ))}
      {user?.role === 'admin' && <NavLink to="/admin" onClick={() => setOpen(false)} className="text-sm font-bold text-slate-700 dark:text-slate-200">Admin</NavLink>}
    </>
  )

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-[#08111f] dark:text-white">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/88 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-black tracking-wide text-blue-700 dark:text-blue-300">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-700 text-white"><PackageCheck size={22} /></span>
            AIREXPRESSERVICES
          </Link>
          <nav className="hidden items-center gap-6 md:flex">{links}</nav>
          <div className="hidden items-center gap-2 md:flex">
            <button aria-label="Toggle theme" className="rounded-lg border border-slate-200 p-2 dark:border-slate-700" onClick={() => setDark((v) => !v)}>
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            {user ? (
              <button className="btn-secondary" onClick={logout}>Logout</button>
            ) : (
              <Link className="btn-secondary" to="/login">Login</Link>
            )}
          </div>
          <button className="rounded-lg border border-slate-200 p-2 md:hidden dark:border-slate-700" onClick={() => setOpen((v) => !v)} aria-label="Open menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && <div className="container grid gap-4 border-t border-slate-200 py-4 md:hidden dark:border-slate-800">{links}<Link to="/login" className="btn-secondary" onClick={() => setOpen(false)}>Login</Link></div>}
      </header>
      <main>{children}</main>
      <a href="https://wa.me/918800262022" className="fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-emerald-500 text-white shadow-lg" aria-label="WhatsApp">
        <Phone size={21} />
      </a>
      <footer className="bg-slate-950 py-10 text-slate-300">
        <div className="container grid gap-8 md:grid-cols-4">
          <div><h3 className="text-lg font-black text-white">AIREXPRESSERVICES</h3><p className="mt-3 text-sm">Fast, Safe & Reliable Courier Solutions from Delhi to every business lane that matters.</p></div>
          <div><h4 className="font-bold text-white">Contact</h4><p className="mt-3 text-sm">AIREXPRESSERVICES@gmail.com<br />+91 88002 62022<br />Delhi, India</p></div>
          <div><h4 className="font-bold text-white">Services</h4><p className="mt-3 text-sm">Same-day, express, documents, bulk cargo, reverse logistics.</p></div>
          <div><h4 className="font-bold text-white">Social</h4><p className="mt-3 text-sm">LinkedIn / Instagram / Facebook / X</p></div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
