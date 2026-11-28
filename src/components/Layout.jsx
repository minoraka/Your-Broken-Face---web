import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import logo from '../assets/logo.png'
import band from '../assets/band.jpg'
import { CATEGORIES, GIGS, PRODUCTS } from '../data/products'
import { useShop } from '../store/ShopContext'

function Header() {
  const { count } = useShop()
  return (
    <header className="site-header">
      <div className="banner" style={{ backgroundImage: `url(${band})` }}>
        <Link to="/" className="banner-logo" aria-label="На главную">
          <span className="sr">Your Broken Face — на главную</span>
        </Link>
      </div>
      <nav className="glossy-nav" aria-label="Главное меню">
        <NavLink to="/" end>
          Главная
        </NavLink>
        <NavLink to="/catalog">Каталог</NavLink>
        <NavLink to="/wishlist">Избранное</NavLink>
        <NavLink to="/info">Доставка и оплата</NavLink>
        <NavLink to="/cart" className="nav-cart">
          Корзина <b className="nav-count">{count}</b>
        </NavLink>
      </nav>
      <div className="ticker" aria-hidden>
        <div className="ticker-track">
          ★ Новый сингл PARTY HARD уже на CD! ★ Промокод PARTYHARD — скидка 10% ★ Бесплатная доставка от 5 000 сом ★ 13 декабря — концерт в Lenore Pub ★ MOSH OR DIE ★
        </div>
      </div>
    </header>
  )
}

function SearchBox() {
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  return (
    <form
      className="search"
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        navigate(`/catalog?q=${encodeURIComponent(q.trim())}`)
      }}
    >
      <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Найти мерч…" aria-label="Поиск" />
      <button type="submit" className="btn btn-purple btn-sm">
        Найти
      </button>
    </form>
  )
}

function Counter() {
  const [n] = useState(() => {
    try {
      const v = (parseInt(localStorage.getItem('ybf-visits') || '13369', 10) || 13369) + 1
      localStorage.setItem('ybf-visits', String(v))
      return v
    } catch {
      return 13370
    }
  })
  return (
    <div className="counter" title="Счётчик посещений">
      {String(n).padStart(7, '0').split('').map((d, i) => (
        <span key={i}>{d}</span>
      ))}
    </div>
  )
}

function Poll() {
  const options = ['Party Hard', 'Mosh or Die', 'Broken Zombie']
  const [voted, setVoted] = useState(null)
  const base = [48, 31, 21]
  return (
    <div className="poll">
      <p>Какой принт напечатать следующим на худи?</p>
      {voted === null ? (
        options.map((o, i) => (
          <button key={o} type="button" className="poll-opt" onClick={() => setVoted(i)}>
            ○ {o}
          </button>
        ))
      ) : (
        <>
          {options.map((o, i) => {
            const pct = base[i] + (i === voted ? 3 : -1)
            return (
              <div key={o} className="poll-res">
                <span>{o}</span>
                <span className="bar">
                  <i style={{ width: `${pct}%` }} />
                </span>
                <b>{pct}%</b>
              </div>
            )
          })}
          <p className="muted">Спасибо, голос учтён!</p>
        </>
      )}
    </div>
  )
}

function Sidebar() {
  const counts = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === c.id).length]))
  return (
    <aside className="sidebar">
      <div className="box">
        <h3 className="box-h">Разделы</h3>
        <ul className="cat-list">
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <Link to={c.id === 'all' ? '/catalog' : `/catalog?cat=${c.id}`}>
                <span aria-hidden>{c.icon}</span> {c.name} <em>({counts[c.id]})</em>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="box">
        <h3 className="box-h">Концерты</h3>
        <ul className="gigs">
          {GIGS.map((g) => (
            <li key={g.date}>
              <b>{g.date}</b> {g.city}
              <small>{g.place}</small>
            </li>
          ))}
        </ul>
      </div>
      <div className="box">
        <h3 className="box-h">Опрос</h3>
        <Poll />
      </div>
      <div className="box box-center">
        <h3 className="box-h">Ты посетитель №</h3>
        <Counter />
      </div>
    </aside>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="buttons88">
        <span className="b88 b88-a">PARTY DEATHCORE</span>
        <span className="b88 b88-b">MOSH OR DIE</span>
        <span className="b88 b88-d">Best viewed 1024×768</span>
      </div>
      <p>© 2007–2026 Your Broken Face. Все права защищены. Копирование принтов карается смертью в мошпите.</p>
    </footer>
  )
}

function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="tray-clock">
      <span>{now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</span>
      <span>{now.toLocaleDateString('ru-RU')}</span>
    </div>
  )
}

function Taskbar() {
  const { count, toast, dismissToast, wishlist } = useShop()
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onClick = (e) => menuRef.current && !menuRef.current.contains(e.target) && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onClick)
    }
  }, [open])

  return (
    <div className="taskbar-wrap" ref={menuRef}>
      {open && (
        <div className="start-menu" role="menu" onClick={(e) => e.target.closest('a') && setOpen(false)}>
          <div className="sm-left">
            <Link to="/catalog" role="menuitem">👕 Весь мерч</Link>
            <Link to="/catalog?cat=music" role="menuitem">💿 Музыка</Link>
            <Link to="/catalog?cat=posters" role="menuitem">🖼️ Постеры</Link>
            <Link to="/catalog?cat=stuff" role="menuitem">🎒 Аксессуары</Link>
            <hr />
            <Link to="/info" role="menuitem">📦 Доставка и оплата</Link>
          </div>
          <div className="sm-right">
            <img src={logo} alt="" />
            <Link to="/cart" role="menuitem">Корзина ({count})</Link>
            <Link to="/wishlist" role="menuitem">Избранное ({wishlist.length})</Link>
            <Link to="/checkout" role="menuitem">Оформить заказ</Link>
          </div>
        </div>
      )}
      {toast && (
        <div className="balloon" role="status">
          <button type="button" className="balloon-x" onClick={dismissToast} aria-label="Закрыть уведомление">
            ✕
          </button>
          <b>🦈 {toast.title}</b>
          <p>{toast.text}</p>
          <Link to="/cart">Перейти в корзину</Link>
        </div>
      )}
      <div className="taskbar">
        <button type="button" className="start-orb" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Меню Пуск">
          <span />
        </button>
        <Link to="/catalog" className="tb-app">👕</Link>
        <Link to="/cart" className="tb-app tb-cart" aria-label={`Корзина, ${count} шт.`}>
          🛒{count > 0 && <b>{count}</b>}
        </Link>
        <div className="tb-spacer" />
        <div className="tray">
          <span aria-hidden>🔊</span>
          <Clock />
        </div>
        <span className="show-desktop" aria-hidden />
      </div>
    </div>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <>
      <div className="site">
        <Header />
        <div className="columns">
          <div className="side-col">
            <SearchBox />
            <Sidebar />
          </div>
          <main className="main-col">
            <Outlet />
          </main>
        </div>
        <Footer />
      </div>
      <Taskbar />
    </>
  )
}
