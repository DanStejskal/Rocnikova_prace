import { useState } from 'react'
import Phishing from './Phishing'
import { BookOpen, ChartNoAxesColumnIncreasing, Info, Play, Settings } from 'lucide-react'
import '@fontsource-variable/figtree'
import './App.css'

const menu = [
  [Play, 'Hrát', 'Zahájit výukové úrovně'],
  [BookOpen, 'Teorie', 'Poznatky o hrozbách'],
  [ChartNoAxesColumnIncreasing, 'Výsledky', 'Přehled bodů a postupu'],
  [Info, 'O aplikaci', 'Informace o projektu'],
]

const logo = <>Secure<span>Quest</span></>

export default function App() {
  const [playing, play] = useState(false)
  if (playing) return <Phishing home={() => play(false)} />
  return (
    <>
      <header>
        <img src="/favicon.svg" alt="" />
        {logo}
        <button aria-label="Nastavení"><Settings /></button>
      </header>
      <main>
        <h1>{logo}</h1>
        <p>Výukový simulátor zabezpečení aplikací</p>
        <nav>
          {menu.map(([Icon, title, description]) => (
            <button key={title} onClick={Icon === Play ? () => play(true) : undefined}>
              <Icon />
              <strong>{title}</strong>
              {description}
            </button>
          ))}
        </nav>
      </main>
    </>
  )
}

