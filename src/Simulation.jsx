import { useState } from 'react'
import { Check, ChevronDown, Play, RotateCcw } from 'lucide-react'
import './game.css'

function highlight(code) {
  return code.split(/("[^"]*"|\b(?:function|const|for|of|if|return)\b|\w+(?=\()|\b\d+\b)/g)
    .map((word,i) => i % 2 ? <span key={i} className={word.startsWith('"') ? 'literal' : code.includes(word + '(') ? 'call' : 'keyword'}>{word}</span> : word)
}

export default function Simulation({ lesson, next, last }) {
  const rows = lesson.lines.filter(Array.isArray)
  const initial = Object.fromEntries(rows.map(([label,, choices]) => [label, Object.keys(choices)[0]]))
  const [answers, setAnswers] = useState(initial)
  const [open, toggle] = useState(null)
  const [tested, test] = useState(false)
  const [hint, reveal] = useState(false)
  const count = rows.filter(([label]) => answers[label] !== initial[label]).length
  const correct = ([label, index, choices]) => answers[label] === Object.keys(choices)[index]
  const passed = tested && rows.every(correct)
  const score = hint ? 85 : 100

  return <section className="portal">
    <div className="address"><b>JS</b>{lesson.file}<small>Změněno {count} / {rows.length}</small></div>
    <div className="editor">
      <div>{highlight('function ' + lesson.signature + ' {')}</div>
      {lesson.lines.map(line => {
        if (typeof line === 'string') return <div key={line}>{highlight(line)}</div>
        const [label,, choices] = line
        const value = answers[label]
        const ok = correct(line)
        const expanded = open === label
        return <div key={label} className="choice"
          onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) toggle(null) }}
          onKeyDown={e => { if (e.key === 'Escape') { toggle(null); e.currentTarget.firstChild.focus() } }}>
          <button className="slot" title={label} aria-expanded={expanded} disabled={passed}
            onClick={() => toggle(expanded ? null : label)}>
            <samp>{highlight(value)}</samp>{passed ? <Check/> : <ChevronDown/>}
          </button>
          {expanded && <div className="options">
            <b>{label}</b>
            {Object.keys(choices).map(code => <button key={code} aria-pressed={value === code}
              onClick={e => {
                e.currentTarget.closest('.choice').firstChild.focus()
                setAnswers({...answers, [label]: code})
                toggle(null)
              }}>
              <samp>{highlight(code)}</samp>{value === code && <Check/>}
            </button>)}
          </div>}
          {tested && <div role="status" className={ok ? 'right' : 'wrong'}>{ok ? '✓ ' : '✗ '}{choices[value]}</div>}
        </div>
      })}
      <div>{'}'}</div>
    </div>
    {passed ? <>
      <div className="pass">Opraveno! +{score} bodů. {lesson.recap}</div>
      <button className="primary" onClick={() => next(score)}>{last ? 'Dokončit úroveň' : 'Další úloha'}</button>
    </> : <>
      <div className="actions">
        <button className="primary" onClick={() => test(true)}><Play size={16}/>Otestovat řešení</button>
        <button onClick={() => { setAnswers(initial); test(false) }}><RotateCcw size={16}/>Znovu</button>
        {!hint && <button onClick={() => reveal(true)}>Nápověda (-15 bodů)</button>}
      </div>
      {hint && <div role="status"><b>Nápověda</b><p>{lesson.hint}</p></div>}
    </>}
  </section>
}




