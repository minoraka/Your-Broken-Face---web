import { useState } from 'react'
import { Win } from '../components/ui'

const SMILES = ['🤘', '💀', '🦈', '🧟', '🔥', '😈', '🍺', '💚', '💜']

// Пример записей, пока нет бэкенда
const SEED = [
  { id: 3, name: 'xX_MoshQueen_Xx', text: 'Худи пришло за день, принт огонь 🔥 Жду вас в Алматы!!!', date: '27.11.2026', mood: '😈' },
  { id: 2, name: 'Шакал-с-района', text: 'Футболку Party Hard порвали на мне на прошлом концерте. Беру вторую 🤘', date: '20.11.2026', mood: '💀' },
  { id: 1, name: 'zombie_kitty', text: 'Сделайте ещё розовую кепку пожалуйста 💜💚', date: '02.11.2026', mood: '🧟' },
]
const KEY = 'ybf-guestbook'

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? []
  } catch {
    return []
  }
}

export default function Guestbook() {
  const [mine, setMine] = useState(load)
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [mood, setMood] = useState('🤘')
  const [error, setError] = useState('')
  const entries = [...mine, ...SEED.map((e) => ({ ...e, sample: true }))]

  const submit = (e) => {
    e.preventDefault()
    if (!name.trim() || text.trim().length < 3) {
      setError('Заполните ник и сообщение (хотя бы 3 символа).')
      return
    }
    const entry = { id: Date.now(), name: name.trim().slice(0, 30), text: text.trim().slice(0, 500), date: new Date().toLocaleDateString('ru-RU'), mood }
    const next = [entry, ...mine]
    setMine(next)
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      /* ignore */
    }
    setText('')
    setError('')
  }

  return (
    <Win title="Гостевая книга" icon="📖">
      <div className="construction" aria-hidden>
        <span>🚧 Раздел в разработке — записи пока видны только вам 🚧</span>
      </div>
      <form className="gb-form" onSubmit={submit}>
        <label className="field">
          <span>Ник *</span>
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={30} />
        </label>
        <label className="field">
          <span>Сообщение *</span>
          <textarea rows="3" value={text} onChange={(e) => setText(e.target.value)} maxLength={500} />
        </label>
        <div className="smiles" role="radiogroup" aria-label="Настроение">
          <span>Настроение:</span>
          {SMILES.map((s) => (
            <button key={s} type="button" role="radio" aria-checked={mood === s} className={mood === s ? 'on' : ''} onClick={() => setMood(s)}>
              {s}
            </button>
          ))}
        </div>
        {error && <p className="err-text">{error}</p>}
        <button type="submit" className="btn btn-green">
          Оставить запись
        </button>
      </form>
      <p className="muted">Записей: {entries.length}. Записи с пометкой «пример» — для наглядности.</p>
      <ol className="gb-list">
        {entries.map((en) => (
          <li key={en.id}>
            <div className="gb-meta">
              <span className="gb-ava" aria-hidden>
                {en.mood}
              </span>
              <b>{en.name}</b>
              {en.sample && <span className="gb-sample">пример</span>}
              <time>{en.date}</time>
            </div>
            <p>{en.text}</p>
          </li>
        ))}
      </ol>
    </Win>
  )
}
