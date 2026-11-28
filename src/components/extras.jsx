import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { GIGS } from '../data/products'
import { Dialog } from './win7'

const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem(key)
      return v === null ? fallback : JSON.parse(v)
    } catch {
      return fallback
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* ignore */
    }
  },
}

/* ---------------- Персонализация: цвет окон и прозрачность ---------------- */

export const GLASS_PRESETS = [
  { id: 'violet', name: 'Фиолетовый мош', rgb: [150, 80, 200] },
  { id: 'toxic', name: 'Кислота', rgb: [110, 190, 20] },
  { id: 'pink', name: 'Розовый зомби', rgb: [225, 70, 185] },
  { id: 'blood', name: 'Кровь', rgb: [185, 30, 45] },
  { id: 'sky', name: 'Небо (как в Windows 7)', rgb: [80, 140, 220] },
  { id: 'night', name: 'Графит', rgb: [70, 70, 85] },
]

export function applyGlass({ preset, transparent }) {
  const p = GLASS_PRESETS.find((x) => x.id === preset) ?? GLASS_PRESETS[0]
  const [r, g, b] = p.rgb
  const dark = (k) => `${Math.round(r * k)} ${Math.round(g * k)} ${Math.round(b * k)}`
  const root = document.documentElement.style
  root.setProperty('--g', `${r} ${g} ${b}`)
  root.setProperty('--gd', dark(0.45))
  root.setProperty('--gdd', dark(0.27))
  root.setProperty('--ga', transparent ? '0.78' : '1')
  document.documentElement.classList.toggle('no-glass', !transparent)
}

export const loadGlass = () => store.get('ybf-glass', { preset: 'violet', transparent: true })

export function PersonalizeDialog({ value, onChange, onClose }) {
  const [draft, setDraft] = useState(value)
  useEffect(() => applyGlass(draft), [draft])
  const cancel = () => {
    applyGlass(value)
    onClose()
  }
  return (
    <Dialog title="Цвет и внешний вид окна" icon="🎨" onClose={cancel}>
      <p className="pers-h">Измените цвет границ окон, меню «Пуск» и панели задач</p>
      <div className="pers-swatches" role="radiogroup" aria-label="Цвет окон">
        {GLASS_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            role="radio"
            aria-checked={draft.preset === p.id}
            aria-label={p.name}
            title={p.name}
            className={draft.preset === p.id ? 'on' : ''}
            style={{ '--sw': `rgb(${p.rgb.join(' ')})` }}
            onClick={() => setDraft({ ...draft, preset: p.id })}
          />
        ))}
      </div>
      <p className="pers-cur">Текущий цвет: {GLASS_PRESETS.find((p) => p.id === draft.preset)?.name}</p>
      <label className="check">
        <input type="checkbox" checked={draft.transparent} onChange={(e) => setDraft({ ...draft, transparent: e.target.checked })} /> Включить прозрачность
      </label>
      <div className="dialog-foot">
        <button
          type="button"
          className="w7btn"
          onClick={() => {
            onChange(draft)
            store.set('ybf-glass', draft)
            onClose()
          }}
        >
          Сохранить изменения
        </button>
        <button type="button" className="w7btn" onClick={cancel}>
          Отмена
        </button>
      </div>
    </Dialog>
  )
}

/* ---------------- Всплывающие окна из трея: часы и громкость ---------------- */

const MONTHS = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь']

function AnalogClock({ now }) {
  const s = now.getSeconds()
  const m = now.getMinutes() + s / 60
  const h = (now.getHours() % 12) + m / 60
  const hand = (deg, len, w, color) => (
    <line x1="50" y1="50" x2="50" y2={50 - len} stroke={color} strokeWidth={w} strokeLinecap="round" transform={`rotate(${deg} 50 50)`} />
  )
  return (
    <svg viewBox="0 0 100 100" className="analog" aria-hidden>
      <circle cx="50" cy="50" r="47" fill="url(#clockface)" stroke="#777" strokeWidth="2" />
      <defs>
        <radialGradient id="clockface" cx=".5" cy=".3" r=".8">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#cfd8e0" />
        </radialGradient>
      </defs>
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1="50" y1="8" x2="50" y2={i % 3 ? 12 : 15} stroke="#333" strokeWidth={i % 3 ? 1.5 : 3} transform={`rotate(${i * 30} 50 50)`} />
      ))}
      {hand(h * 30, 24, 4, '#222')}
      {hand(m * 6, 34, 3, '#222')}
      {hand(s * 6, 38, 1.2, '#e02bd0')}
      <circle cx="50" cy="50" r="3" fill="#b6ff1a" stroke="#222" />
    </svg>
  )
}

export function ClockFlyout() {
  const [now, setNow] = useState(() => new Date())
  const [view, setView] = useState(() => ({ y: now.getFullYear(), m: now.getMonth() }))
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  const first = new Date(view.y, view.m, 1)
  const offset = (first.getDay() + 6) % 7 // неделя с понедельника
  const days = new Date(view.y, view.m + 1, 0).getDate()
  const gigDays = Object.fromEntries(
    GIGS.map((g) => [g.iso.slice(0, 10), g]),
  )
  const shift = (d) => setView(({ y, m }) => ({ y: m + d < 0 ? y - 1 : m + d > 11 ? y + 1 : y, m: (m + d + 12) % 12 }))
  return (
    <div className="flyout clock-fly" role="dialog" aria-label="Дата и время">
      <p className="fly-date">{now.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
      <div className="clock-fly-body">
        <div className="cal">
          <div className="cal-head">
            <button type="button" onClick={() => shift(-1)} aria-label="Предыдущий месяц">
              ◀
            </button>
            <b>
              {MONTHS[view.m]} {view.y}
            </b>
            <button type="button" onClick={() => shift(1)} aria-label="Следующий месяц">
              ▶
            </button>
          </div>
          <div className="cal-grid">
            {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((d) => (
              <span key={d} className="cal-dow">
                {d}
              </span>
            ))}
            {Array.from({ length: offset }, (_, i) => (
              <span key={`e${i}`} />
            ))}
            {Array.from({ length: days }, (_, i) => {
              const d = i + 1
              const key = `${view.y}-${String(view.m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
              const gig = gigDays[key]
              const today = d === now.getDate() && view.m === now.getMonth() && view.y === now.getFullYear()
              return (
                <span key={d} className={`${today ? 'today' : ''} ${gig ? 'gig' : ''}`} title={gig ? `Концерт: ${gig.city}, ${gig.place}` : undefined}>
                  {d}
                </span>
              )
            })}
          </div>
          <p className="cal-legend">
            <i /> — концерт
          </p>
        </div>
        <div className="clock-side">
          <AnalogClock now={now} />
          <p>{now.toLocaleTimeString('ru-RU')}</p>
          <small>Бишкек, мош-время</small>
        </div>
      </div>
      <p className="fly-foot">Изменение настроек даты и времени недоступно: мош не ждёт</p>
    </div>
  )
}

export function VolumeFlyout({ volume, setVolume }) {
  return (
    <div className="flyout vol-fly" role="dialog" aria-label="Громкость">
      <p>Громкость мошпита</p>
      <input
        type="range"
        min="0"
        max="100"
        value={volume}
        onChange={(e) => setVolume(Number(e.target.value))}
        aria-label="Громкость мошпита"
        className="vol-range"
      />
      <b>{volume === 100 ? '11 / 10' : volume}</b>
      <button type="button" className="vol-mute" onClick={() => setVolume(volume ? 0 : 70)} aria-label={volume ? 'Выключить звук' : 'Включить звук'}>
        {volume ? '🔊' : '🔇'}
      </button>
    </div>
  )
}

/* ---------------- Синий экран смерти ---------------- */

export function Bsod({ onClose }) {
  useEffect(() => {
    let armed = false
    const t = setTimeout(() => (armed = true), 800)
    const close = () => armed && onClose()
    window.addEventListener('keydown', close)
    window.addEventListener('pointerdown', close)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', close)
      window.removeEventListener('pointerdown', close)
    }
  }, [onClose])
  return createPortal(
    <div className="bsod" role="alertdialog" aria-label="Синий экран">
      <p>Обнаружена проблема, и Your Broken Face был остановлен во избежание повреждения вашего лица.</p>
      <p className="bsod-code">YOUR_FACE_IS_BROKEN</p>
      <p>
        Если вы видите этот экран впервые, перезапустите мошпит. Если экран появляется снова, выполните следующие действия:
      </p>
      <p>
        Убедитесь, что на вас надета футболка группы. Отключите вновь установленные стены смерти. Если проблема не устранена,
        купите худи.
      </p>
      <p>Технические сведения:</p>
      <p>*** STOP: 0x0000DEAD (0x0BADFACE, 0x00000013, 0xPARTYHARD, 0x00000000)</p>
      <p>*** ybf_moshpit.sys — адрес FFFFF880013F0000, база 0x13</p>
      <p className="bsod-blink">Нажмите любую клавишу, чтобы вернуться в магазин_</p>
    </div>,
    document.body,
  )
}

/** Код Konami: ↑ ↑ ↓ ↓ ← → ← → B A */
export function useKonami(cb) {
  useEffect(() => {
    const seq = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']
    let i = 0
    const onKey = (e) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key
      i = k === seq[i] ? i + 1 : k === seq[0] ? 1 : 0
      if (i === seq.length) {
        i = 0
        cb()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cb])
}

/* ---------------- Записки (Sticky Notes) ---------------- */

export function StickyNote() {
  const [text, setText] = useState(() => store.get('ybf-note', 'Не забыть:\n— худи размер L\n— стикеры для друга\n— билет на 13.12!!!'))
  const [hidden, setHidden] = useState(() => store.get('ybf-note-hidden', false))
  if (hidden)
    return (
      <button
        type="button"
        className="note-restore"
        onClick={() => {
          setHidden(false)
          store.set('ybf-note-hidden', false)
        }}
      >
        📝 Показать записку
      </button>
    )
  return (
    <div className="note">
      <div className="note-bar">
        <span aria-hidden>+</span>
        <button
          type="button"
          aria-label="Скрыть записку"
          onClick={() => {
            setHidden(true)
            store.set('ybf-note-hidden', true)
          }}
        >
          ✕
        </button>
      </div>
      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value)
          store.set('ybf-note', e.target.value)
        }}
        aria-label="Записка"
        rows="5"
      />
    </div>
  )
}

/* ---------------- «Вы миллионный посетитель!» ---------------- */

export function MillionBanner() {
  const [state, setState] = useState(() => store.get('ybf-million', 'new'))
  const set = (v) => {
    setState(v)
    store.set('ybf-million', v)
  }
  if (state === 'closed') return null
  return (
    <div className="million">
      <button type="button" className="million-x" onClick={() => set('closed')} aria-label="Закрыть баннер">
        ✕
      </button>
      {state === 'new' ? (
        <>
          <p className="million-h">
            <span className="blink">ПОЗДРАВЛЯЕМ!!!</span> Вы 1 000 000-й посетитель!
          </p>
          <p>Это не развод, честно. Нажмите кнопку, чтобы забрать приз.</p>
          <button type="button" className="btn btn-green" onClick={() => set('claimed')}>
            🎁 Забрать приз
          </button>
        </>
      ) : (
        <>
          <p className="million-h">Ваш приз — промокод на скидку 15%:</p>
          <p>
            <code>MOSHORDIE</code> — введите его в корзине.
          </p>
        </>
      )}
    </div>
  )
}

/* ---------------- Голосование звёздами ---------------- */

export function RateWidget({ productId }) {
  const key = `ybf-rate-${productId}`
  const [rated, setRated] = useState(() => store.get(key, 0))
  const [hover, setHover] = useState(0)
  const [lastId, setLastId] = useState(productId)
  if (lastId !== productId) {
    setLastId(productId)
    setRated(store.get(key, 0))
  }
  const labels = ['', 'Отстой', 'Так себе', 'Норм', 'Круто', 'ТРУ!!!']
  const shown = hover || rated
  return (
    <div className="rate" onMouseLeave={() => setHover(0)}>
      <span>Оцени товар:</span>
      <span className="rate-stars" role="radiogroup" aria-label="Оценка товара">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={rated === n}
            aria-label={`${n} из 5`}
            className={n <= shown ? 'on' : ''}
            onMouseEnter={() => setHover(n)}
            onFocus={() => setHover(n)}
            onBlur={() => setHover(0)}
            onClick={() => {
              setRated(n)
              store.set(key, n)
            }}
          >
            ★
          </button>
        ))}
      </span>
      <span className="rate-label">{shown ? labels[shown] : ''}</span>
      {rated > 0 && !hover && <span className="rate-thanks">Спасибо, ваш голос учтён!</span>}
    </div>
  )
}
