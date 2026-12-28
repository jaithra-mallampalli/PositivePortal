import { useEffect, useState, type FormEvent } from 'react'
import logo from './assets/logo.webp'
import { kindWords, moods, quests } from './content'
import { Star } from './Star'
import { useStored } from './useStored'

function MoodPicker() {
  const [picked, setPicked] = useState<string>()
  const mood = moods.find((m) => m.name === picked)
  return (
    <section className="band band-yellow" id="feelings">
      <h2>How are you feeling?</h2>
      <div className="moods">
        {moods.map((m) => (
          <button key={m.name} className="mood" aria-pressed={m.name === picked} onClick={() => setPicked(m.name)}>
            <span aria-hidden="true">{m.emoji}</span>
            {m.name}
          </button>
        ))}
      </div>
      <p className="mood-message" aria-live="polite">
        {mood?.message ?? 'Every feeling is welcome here. Tap one!'}
      </p>
    </section>
  )
}

function KindWords() {
  const [index, setIndex] = useState(() => Math.floor(Math.random() * kindWords.length))
  // A random step of 1..length-1 never lands on the same words twice in a row.
  const next = () =>
    setIndex((i) => (i + 1 + Math.floor(Math.random() * (kindWords.length - 1))) % kindWords.length)
  return (
    <section className="band kind-words" id="kind-words">
      <h2>Words to say out loud</h2>
      <p className="quote" aria-live="polite">
        <span key={index}>{kindWords[index]}</span>
      </p>
      <button className="button" onClick={next}>Give me another</button>
    </section>
  )
}

const PHASE_SECONDS = 4
const phases = [
  { label: 'Breathe in', big: true },
  { label: 'Hold', big: true },
  { label: 'Breathe out', big: false },
] as const

function Breathing() {
  const [seconds, setSeconds] = useState<number>()
  const running = seconds !== undefined

  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => setSeconds((s) => (s === undefined ? s : s + 1)), 1000)
    return () => clearInterval(timer)
  }, [running])

  const phase = running ? phases[Math.floor(seconds / PHASE_SECONDS) % phases.length] : undefined
  const count = running ? PHASE_SECONDS - (seconds % PHASE_SECONDS) : undefined

  return (
    <section className="band band-pink breathing" id="breathe">
      <div>
        <h2>Breathe with the star</h2>
        <p>Breathe in as it grows. Breathe out as it shrinks.</p>
        <button className="button" onClick={() => setSeconds(running ? undefined : 0)}>
          {running ? 'Stop' : 'Start breathing'}
        </button>
      </div>
      <div className="breath-stage">
        <div className={phase?.big ? 'breath-star big' : 'breath-star'}><Star /></div>
        <p className="breath-label">
          <span aria-live="polite">{phase?.label ?? 'Ready?'}</span>
          {running && <strong aria-hidden="true">{count}</strong>}
        </p>
      </div>
    </section>
  )
}

function Quests() {
  const today = new Date().toDateString()
  const [saved, setSaved] = useStored<{ day: string; done: string[] }>('pp-quests', { day: today, done: [] })
  const done = saved.day === today ? saved.done : []
  const count = quests.filter((q) => done.includes(q.id)).length

  const toggle = (id: string) =>
    setSaved({ day: today, done: done.includes(id) ? done.filter((d) => d !== id) : [...done, id] })

  return (
    <section id="quests">
      <h2>Kindness quests</h2>
      <p aria-live="polite">
        {count === quests.length
          ? 'You did them all! You are a kindness superstar.'
          : `${count} of ${quests.length} stars today. Fresh start every day!`}
      </p>
      <ul className="quests">
        {quests.map((q) => (
          <li key={q.id}>
            <label>
              <input type="checkbox" checked={done.includes(q.id)} onChange={() => toggle(q.id)} />
              <Star />
              <span>{q.text}</span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  )
}

interface Note { id: number; text: string }

function HappyJar() {
  const [notes, setNotes] = useStored<Note[]>('pp-jar', [])
  const [text, setText] = useState('')

  const add = (event: FormEvent) => {
    event.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    setNotes([{ id: Date.now(), text: trimmed }, ...notes])
    setText('')
  }

  return (
    <section id="happy-jar">
      <h2>My happy jar</h2>
      <p>Write down something good and keep it for a rainy day.</p>
      <form onSubmit={add}>
        <label htmlFor="happy-note">Something that made me smile</label>
        <div className="note-row">
          <input id="happy-note" value={text} maxLength={120} autoComplete="off" onChange={(e) => setText(e.target.value)} />
          <button className="button" disabled={!text.trim()}>Add</button>
        </div>
      </form>
      <ul className="jar">
        {notes.map((n) => (
          <li key={n.id}>
            <span>{n.text}</span>
            <button aria-label={`Remove note: ${n.text}`} onClick={() => setNotes(notes.filter((x) => x.id !== n.id))}>×</button>
          </li>
        ))}
        {notes.length === 0 && <li className="empty">Your jar is waiting for its first note.</li>}
      </ul>
    </section>
  )
}

export default function App() {
  return (
    <>
      <header>
        <h1><img src={logo} alt="Positive Portal" width="1200" height="874" /></h1>
        <p>Kind words, calm breaths and happy thoughts.</p>
        <nav aria-label="Things to do">
          <a href="#feelings">Feelings</a>
          <a href="#kind-words">Kind words</a>
          <a href="#breathe">Breathe</a>
          <a href="#quests">Quests</a>
          <a href="#happy-jar">Happy jar</a>
        </nav>
      </header>
      <main>
        <MoodPicker />
        <KindWords />
        <Breathing />
        <div className="band pair">
          <Quests />
          <HappyJar />
        </div>
      </main>
      <footer>
        <p>Having a tough day? Talk to a grown-up you trust. You never have to do it alone.</p>
        <p>Your notes and stars stay in this browser and are not sent anywhere.</p>
      </footer>
    </>
  )
}
