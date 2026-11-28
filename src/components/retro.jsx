import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { GIGS, TAGS } from '../data/products'

/** Блёстки за курсором, как в профилях MySpace. Выключаются в подвале. */
export function CursorTrail({ enabled }) {
  useEffect(() => {
    if (!enabled) return
    const fine = window.matchMedia('(pointer: fine)').matches
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || calm) return
    const colors = ['#b6ff1a', '#ff5fd9', '#d8ff6a', '#e02bd0', '#fff']
    const glyphs = ['✦', '✧', '★', '·', '✶']
    let last = 0
    const onMove = (e) => {
      const now = performance.now()
      if (now - last < 40) return
      last = now
      const s = document.createElement('span')
      s.className = 'sparkle'
      s.textContent = glyphs[(Math.random() * glyphs.length) | 0]
      s.style.left = `${e.clientX}px`
      s.style.top = `${e.clientY}px`
      s.style.color = colors[(Math.random() * colors.length) | 0]
      s.style.setProperty('--dx', `${(Math.random() - 0.5) * 30}px`)
      document.body.appendChild(s)
      setTimeout(() => s.remove(), 800)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [enabled])
  return null
}

export function ScrollTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  if (!show) return null
  return (
    <button type="button" className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      ▲ Наверх
    </button>
  )
}

/** «Сейчас на сайте» с мигающей точкой. Число — для атмосферы, без бэкенда. */
export function OnlineNow() {
  const [n, setN] = useState(13)
  useEffect(() => {
    const t = setInterval(() => setN((v) => Math.max(6, Math.min(42, v + Math.round((Math.random() - 0.45) * 3)))), 5000)
    return () => clearInterval(t)
  }, [])
  return (
    <p className="online">
      <i aria-hidden /> Сейчас на сайте: <b>{n}</b> мошеров
    </p>
  )
}

export function TagCloud() {
  const max = Math.max(...TAGS.map((t) => t[2]))
  return (
    <p className="tag-cloud">
      {TAGS.map(([label, q, w]) => (
        <Link key={label} to={`/catalog?q=${encodeURIComponent(q)}`} style={{ fontSize: `${11 + (w / max) * 10}px` }} className={w > 4 ? 'hot' : ''}>
          {label}
        </Link>
      ))}
    </p>
  )
}

const pad = (n) => String(n).padStart(2, '0')

/** Гаджет рабочего стола Windows 7: обратный отсчёт до ближайшего концерта */
export function GigGadget() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  const next = GIGS.find((g) => new Date(g.iso).getTime() > now)
  if (!next) return null
  let s = Math.floor((new Date(next.iso).getTime() - now) / 1000)
  const d = Math.floor(s / 86400)
  s -= d * 86400
  const h = Math.floor(s / 3600)
  s -= h * 3600
  const m = Math.floor(s / 60)
  s -= m * 60
  return (
    <div className="gadget">
      <div className="gadget-face">
        <p className="gadget-h">До мошпита</p>
        <div className="gadget-time" aria-live="off">
          <span>
            <b>{d}</b>дн
          </span>
          <span>
            <b>{pad(h)}</b>ч
          </span>
          <span>
            <b>{pad(m)}</b>мин
          </span>
          <span>
            <b>{pad(s)}</b>сек
          </span>
        </div>
        <p className="gadget-where">
          {next.date}, {next.city} · {next.place}
        </p>
      </div>
    </div>
  )
}
