import React from 'react'
import { NavLink } from 'react-router-dom'

export default function NavBar(){
  return (
    <header className="header">
      <nav className="nav">
        <span className="brand">HELLDIVERS 2 — LOADOUT MANAGER</span>
        <NavLink to="/" className={({isActive})=> isActive? 'link active' : 'link'}>Inicio</NavLink>
        <NavLink to="/stratagems" className={({isActive})=> isActive? 'link active' : 'link'}>Estratagemas</NavLink>
        <NavLink to="/loadout" className={({isActive})=> isActive? 'link active' : 'link'}>Mi Loadout</NavLink>
      </nav>
    </header>
  )
}
