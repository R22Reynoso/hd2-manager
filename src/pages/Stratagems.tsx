import React from 'react'
import { STRATAGEMS } from '../data'
import StratagemCard from '../components/StratagemCard'

export default function Stratagems(){
  return (
    <section className="grid-list">
      {STRATAGEMS.map(s => <StratagemCard key={s.name} item={s} />)}
    </section>
  )
}
