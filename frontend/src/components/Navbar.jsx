import { Link, NavLink } from 'react-router-dom'
import { useEffect, useState } from 'react'

const THEMES = ['cupcake','dark','light','dracula']

export default function Navbar(){
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'cupcake')

  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <div className="navbar bg-base-100 shadow">
      <div className="navbar-start">
        {/* Mobile dropdown */}
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">☰</div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/memcard">Memory Card</NavLink></li>
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-xl">PS2 Tracker</Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/memcard">Memory Card</NavLink></li>
        </ul>
      </div>

      <div className="navbar-end gap-2">
        <select className="select select-bordered select-sm" value={theme} onChange={(e)=>setTheme(e.target.value)}>
          {THEMES.map(t=> <option key={t} value={t}>{t}</option>)}
        </select>
        <NavLink to="/login" className="btn btn-sm btn-primary">Login</NavLink>
        <NavLink to="/register" className="btn btn-sm">Register</NavLink>
      </div>
    </div>
  )
}