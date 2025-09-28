import React from 'react'
import { useAppDispatch, useAppSelector } from '../hooks'
import { PRIMARIES, SECONDARIES, THROWABLES, ARMOR_TYPES } from '../data'
import { setLoadoutField, resetLoadout } from '../store'
import type { Loadout } from '../types'

export default function Loadout(){
  const dispatch = useAppDispatch()
  const loadout = useAppSelector(s => s.loadout)

  const change = (key: keyof Loadout) =>
    (e: React.ChangeEvent<HTMLSelectElement>) =>
      dispatch(setLoadoutField({ key, value: e.target.value }))

  
  return (
    <section className="grid grid2">
      <div className="card">
        <h2 style={{marginTop:0}}>Mi Loadout</h2>
        <div className="kv"><span className="label">Estratagemas (máx. 4)</span><span>{loadout.stratagems.join(' · ') || '—'}</span></div>

        <label className="kv"><span className="label">Arma principal</span>
          <select className="input" value={loadout.primary} onChange={change('primary')}>
            {PRIMARIES.map(p => <option key={p.name} value={p.name}>{p.name}</option>)}
          </select>
        </label>

        <label className="kv"><span className="label">Secundaria</span>
          <select className="input" value={loadout.secondary} onChange={change('secondary')}>
            {SECONDARIES.map(p => <option key={p.name} value={p.name}>{p.name}</option>)}
          </select>
        </label>

        <label className="kv"><span className="label">Arrojadiza</span>
          <select className="input" value={loadout.throwable} onChange={change('throwable')}>
            {THROWABLES.map(p => <option key={p.name} value={p.name}>{p.name}</option>)}
          </select>
        </label>

        <label className="kv"><span className="label">Armadura</span>
          <select className="input" value={loadout.armorType} onChange={change('armorType')}>
            {ARMOR_TYPES.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
        </label>

        <div className="row">
          <button className="btn" onClick={()=>alert('Loadout guardado localmente (estado Redux).')}>Guardar</button>
          <button className="btn danger" onClick={()=>dispatch(resetLoadout())}>Reiniciar</button>
        </div>
      </div>

      <aside className="card">
        <h3 style={{marginTop:0}}>Vista previa</h3>
        <ul className="preview">
          <li><b>Primaria:</b> {loadout.primary}</li>
          <li><b>Secundaria:</b> {loadout.secondary}</li>
          <li><b>Arrojadiza:</b> {loadout.throwable}</li>
          <li><b>Armadura:</b> {loadout.armorType}</li>
          <li><b>Estratagemas:</b> {loadout.stratagems.join(', ') || '—'}</li>
        </ul>
        <p className="muted">Consejo: agrega/quita estratagemas desde la pestaña “Estratagemas”.</p>
      </aside>
    </section>
  )
}
