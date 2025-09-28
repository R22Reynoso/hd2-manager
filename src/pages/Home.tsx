import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <section className="hero card">
      <h1>Bienvenido, Helldiver</h1>
      <p className="muted">Mini app práctica para explorar estratagemas y armar un loadout funcional.</p>
      <div className="row">
        <Link to="/stratagems" className="btn">Ver estratagemas</Link>
        <Link to="/loadout" className="btn ghost">Ir a mi loadout</Link>
      </div>
    </section>
  )
}
