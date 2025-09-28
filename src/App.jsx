import React from 'react'
import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import Stratagems from './pages/Stratagems'
import Loadout from './pages/Loadout'

export default function App(){
  return (
    <div className="app-root">
      <NavBar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/stratagems" element={<Stratagems/>} />
          <Route path="/loadout" element={<Loadout/>} />
        </Routes>
      </main>
      <footer className="footer">Demo</footer>
    </div>
  )
}
