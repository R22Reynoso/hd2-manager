import React from 'react'
import { useAppDispatch, useAppSelector } from '../hooks'
import { toggleFavorite, toggleStratagemInLoadout } from '../store'
import type { ItemImg } from '../data'

export default function StratagemCard({ item }: { item: ItemImg }){
  const dispatch = useAppDispatch()
  const favorites = useAppSelector(s => s.favorites)
  const selected = useAppSelector(s => s.loadout.stratagems)

  const isFav = favorites.includes(item.name)
  const inLoadout = selected.includes(item.name)

  return (
    <div className={`card strat ${inLoadout? 'sel':''}`}>
      <div className="strat-top">
        {item.icon && <img className="thumb" src={item.icon} alt="" />}
        <div className="title">{item.name}</div>
      </div>
      <div className="row">
        <button className="btn" onClick={()=>dispatch(toggleStratagemInLoadout(item.name))}>
          {inLoadout? 'Quitar' : 'Añadir al Loadout'}
        </button>
        <button className="btn ghost" onClick={()=>dispatch(toggleFavorite(item.name))}>
          {isFav? '★ Favorito' : '☆ Favorito'}
        </button>
      </div>
    </div>
  )
}
