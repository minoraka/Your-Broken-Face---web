import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import logo from '../assets/logo.png'

/** Закрытие по Esc для всплывающих окон */
function useEsc(onClose, active = true) {
  useEffect(() => {
    if (!active) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, active])
}

/**
 * Окно в стиле Windows 7 Aero.
 * «Свернуть» сворачивает окно в заголовок, «Развернуть» раскрывает на весь экран,
 * двойной клик по заголовку — тоже развернуть, как в Windows.
 */
export function Win({ title, icon, children, className = '', onClose, resizable = true }) {
  const [min, setMin] = useState(false)
  const [max, setMax] = useState(false)
  useEsc(() => setMax(false), max)
  const toggleMax = () => {
    setMax((m) => !m)
    setMin(false)
  }
  return (
    <section className={`win ${className} ${min ? 'win-min' : ''} ${max ? 'win-maxed' : ''}`}>
      <header className="win-title" onDoubleClick={resizable ? toggleMax : undefined}>
        {icon && (
          <span className="win-icon" aria-hidden>
            {icon}
          </span>
        )}
        <h2>{title}</h2>
        <div className="win-btns">
          {resizable && (
            <>
              <button type="button" className="wb wb-min" onClick={() => setMin((m) => !m)} aria-label={min ? 'Восстановить' : 'Свернуть'} title={min ? 'Восстановить' : 'Свернуть'} />
              <button type="button" className="wb wb-max" onClick={toggleMax} aria-label={max ? 'Свернуть в окно' : 'Развернуть'} title={max ? 'Свернуть в окно' : 'Развернуть'} />
            </>
          )}
          <button
            type="button"
            className={`wb wb-close ${resizable ? '' : 'wb-solo'}`}
            onClick={onClose}
            disabled={!onClose}
            aria-label="Закрыть"
            title="Закрыть"
          >
            ✕
          </button>
        </div>
      </header>
      {!min && <div className="win-body">{children}</div>}
    </section>
  )
}

/** Модальное окно-диалог поверх страницы */
export function Dialog({ title, icon, onClose, children, className = '' }) {
  useEsc(onClose)
  return createPortal(
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={title} className={`dialog ${className}`}>
        <Win title={title} icon={icon} onClose={onClose} resizable={false}>
          {children}
        </Win>
      </div>
    </div>,
    document.body,
  )
}

/** Окно «Контроль учётных записей пользователей» (UAC) — затемняет весь экран */
export function Uac({ program, details, onYes, onNo }) {
  useEsc(onNo)
  const yesRef = useRef(null)
  useEffect(() => yesRef.current?.focus(), [])
  return createPortal(
    <div className="uac-dim">
      <div className="uac" role="alertdialog" aria-modal="true" aria-label="Контроль учётных записей">
        <div className="uac-head">
          <span className="uac-shield" aria-hidden />
          Контроль учётных записей пользователей
        </div>
        <div className="uac-body">
          <p className="uac-q">Разрешить следующей программе внести изменения в ваш кошелёк?</p>
          <div className="uac-prog">
            <img src={logo} alt="" />
            <dl>
              <dt>Имя программы:</dt>
              <dd>{program}</dd>
              <dt>Проверенный издатель:</dt>
              <dd>Your Broken Face</dd>
              {details && (
                <>
                  <dt>Сумма:</dt>
                  <dd>{details}</dd>
                </>
              )}
            </dl>
          </div>
        </div>
        <div className="uac-foot">
          <span className="muted">Подробнее о таких уведомлениях — у нашего барабанщика</span>
          <button type="button" className="w7btn" ref={yesRef} onClick={onYes}>
            Да
          </button>
          <button type="button" className="w7btn" onClick={onNo}>
            Нет
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}

/** Контекстное меню по правому клику */
export function ContextMenu({ x, y, items, onClose }) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ left: x, top: y })
  useEsc(onClose)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    setPos({ left: Math.min(x, window.innerWidth - r.width - 4), top: Math.min(y, window.innerHeight - r.height - 46) })
    el.querySelector('button')?.focus()
  }, [x, y])
  useEffect(() => {
    const close = (e) => ref.current && !ref.current.contains(e.target) && onClose()
    window.addEventListener('mousedown', close)
    window.addEventListener('scroll', onClose, true)
    return () => {
      window.removeEventListener('mousedown', close)
      window.removeEventListener('scroll', onClose, true)
    }
  }, [onClose])
  return createPortal(
    <ul className="ctx" role="menu" ref={ref} style={pos}>
      {items.map((it, i) =>
        it === '-' ? (
          <li key={i} className="ctx-sep" role="separator" />
        ) : (
          <li key={i} role="none">
            <button
              type="button"
              role="menuitem"
              className={it.bold ? 'b' : ''}
              disabled={it.disabled}
              onClick={() => {
                onClose()
                it.onClick()
              }}
            >
              <span className="ctx-ico" aria-hidden>
                {it.icon}
              </span>
              {it.label}
            </button>
          </li>
        ),
      )}
    </ul>,
    document.body,
  )
}

/** Зелёный «живой» прогресс-бар Windows 7 */
export function Progress({ value, label, indeterminate = false }) {
  return (
    <div
      className={`w7progress ${indeterminate ? 'ind' : ''}`}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={indeterminate ? undefined : Math.round(value)}
      aria-label={label}
    >
      <i style={indeterminate ? undefined : { width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  )
}

/**
 * Экран загрузки в стиле Windows XP: чёрный экран, логотип и бегущие блоки,
 * затем экран «Приветствие». Один раз за сессию, клик пропускает.
 */
export function BootScreen({ replay = 0 }) {
  // Если браузер не даёт хранить данные (например, в превью), просто показываем загрузку
  const [stage, setStage] = useState(() => {
    try {
      return sessionStorage.getItem('ybf-booted') ? 'done' : 'boot'
    } catch {
      return 'boot'
    }
  })
  const [leaving, setLeaving] = useState(false)
  const [lastReplay, setLastReplay] = useState(replay)
  if (replay !== lastReplay) {
    // «Перезагрузка» из меню Пуск
    setLastReplay(replay)
    setStage('boot')
    setLeaving(false)
  }
  const active = stage !== 'done'
  useEffect(() => {
    if (stage !== 'boot') return
    try {
      sessionStorage.setItem('ybf-booted', '1')
    } catch {
      /* ignore */
    }
    const timers = [
      setTimeout(() => setStage('welcome'), 3400),
      setTimeout(() => setLeaving(true), 4900),
      setTimeout(() => setStage('done'), 5400),
    ]
    return () => timers.forEach(clearTimeout)
    // таймеры запускаются при первом показе и при каждой «Перезагрузке»
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [replay])
  if (!active) return null
  const skip = () => setStage('done')
  if (stage === 'welcome')
    return (
      <div className={`xp-welcome ${leaving ? 'out' : ''}`} onClick={skip} role="presentation">
        <div className="xp-w-top" />
        <div className="xp-w-mid">
          <p>приветствие</p>
        </div>
        <div className="xp-w-bot" />
      </div>
    )
  return (
    <div className="xp-boot" onClick={skip} role="presentation">
      <div className="xp-brand">
        <img src={logo} alt="" />
        <p>
          <small>Your Broken Face</small>
          Mosh<sup>pd</sup>
        </p>
      </div>
      <div className="xp-bar" aria-hidden>
        <span>
          <i />
          <i />
          <i />
        </span>
      </div>
      <small className="xp-copy">Copyright © 2007–2026 Your Broken Face Corporation</small>
      <small className="xp-maker">Party Deathcore</small>
    </div>
  )
}

/** Лайтбокс 2007 года: тёмный фон, картинка в белой рамке, подпись и «Закрыть» */
export function Lightbox({ children, caption, onClose }) {
  useEsc(onClose)
  return createPortal(
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true" aria-label={caption}>
      <figure onClick={(e) => e.stopPropagation()}>
        <div className="lb-img">{children}</div>
        <figcaption>
          <span>
            {caption}
            <small>Изображение 1 из 1</small>
          </span>
          <button type="button" className="lb-close" onClick={onClose}>
            Закрыть ✕
          </button>
        </figcaption>
      </figure>
    </div>,
    document.body,
  )
}
