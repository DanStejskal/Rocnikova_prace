import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import art from './assets/phishing.svg'
import { lessons } from './lessons'
import Simulation from './Simulation'
import './game.css'

function Introduction({ start }) {
  return <article>
    <small>Úroveň 01 · Phishing</small>
    <h1>Jsi programátor školního portálu</h1>
    <blockquote>„Žákům přišla zpráva podepsaná ředitelem. Vypadá jako oficiální výzva k přihlášení, ale ředitel ji neposlal.“ - Správce školy</blockquote>
    <p>Někdo se pokouší vylákat přihlašovací údaje žáků. Tomuto podvodu se říká phishing. Správce řeší postižené účty. Ty máš v kódu školního portálu najít a opravit pět chyb, které podvod umožnily nebo usnadnily jeho šíření.</p>
    <h2>Jak se hraje?</h2>
    <p>Před každou úlohou se dozvíš, co se stalo, jaké to má následky a jak chybu opravit. Kliknutím na zvýrazněný řádek otevřeš tři možnosti. Správné řádky můžeš ponechat, chybné oprav. Kód je v angličtině, vysvětlení v češtině. Po otestování se u každého řádku dozvíš, jak ovlivní chování portálu.</p>
    <p>Za opravu získáš 100 bodů. Další pokusy jsou zdarma, nápověda stojí 15 bodů.</p>
    <button className="primary" onClick={start}>Začít první úlohu <ArrowRight/></button>
  </article>
}

export default function Phishing({ home }) {
  const [page, go] = useState('menu')
  const [reading, setReading] = useState(true)
  const [points, setPoints] = useState(0)
  const lesson = lessons[page]
  const menu = page === 'menu'

  function open(index) {
    go(index)
    setReading(true)
    if (index === 'intro') setPoints(0)
    window.scrollTo(0, 0)
  }

  return <main className="game">
    <div className="bar">
      <button onClick={menu ? home : () => open('menu')}><ArrowLeft size={18}/>{menu ? 'Hlavní menu' : 'Výběr úrovně'}</button>
      <b>Secure<span>Quest</span></b>
    </div>
    {menu ? <>
      <h1>Vyber úroveň</h1>
      <button className="level" onClick={() => open('intro')}>
        <img src={art} alt=""/>
        <div><small>Úroveň 01 · 5 úloh</small>
          <h2>Phishing</h2>
          Ředitel popírá, že poslal zprávu celé škole. Zabezpeč školní poštu, přihlašování i odkazy v chatu.
          <b>Začít úroveň <ArrowRight/></b>
        </div>
      </button>
    </> : page === 'intro' ? <Introduction start={() => open(0)}/> : !lesson ? <article>
      <img src={art} alt=""/>
      <h1>Phishing dokončen</h1>
      <p>Opravil jsi pět chyb ve školním portálu. Získáváš {points} z 500 bodů.</p>
      <button className="primary" onClick={home}>Hlavní menu</button>
    </article> : <>
      <small>Phishing · Úloha {page + 1} z {lessons.length}</small>
      <h1>{lesson.title}</h1>
      {reading ? <article className="lesson-intro">
        <h2>Co se stalo?</h2>
        <blockquote>{lesson.story}</blockquote>
        <p>{lesson.problem}</p>
        <h2>Jaké to má následky?</h2><p>{lesson.impact}</p>
        <h2>Jak chybu opravit?</h2>
        <ol>{lesson.steps.map(step => <li key={step}>{step}</li>)}</ol>
        <button className="primary" onClick={() => { setReading(false); window.scrollTo(0, 0) }}>
          Přejít k úloze <ArrowRight/>
        </button>
      </article> : <div className="desk">
        <aside>
          <lesson.icon className="symbol"/>
          <blockquote>{lesson.story}</blockquote>
          <h2>Tvůj úkol</h2><p>{lesson.task}</p>
          <h2>Jak má portál reagovat?</h2><p>{lesson.check}</p>
        </aside>
        <Simulation key={lesson.file} lesson={lesson} last={page === lessons.length - 1}
          next={score => { setPoints(points + score); open(page + 1) }}/>
      </div>}
    </>}
  </main>
}

