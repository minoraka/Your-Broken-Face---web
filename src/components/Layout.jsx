import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import logo from '../assets/logo.png'
import band from '../assets/band.jpg'
import { CATEGORIES, GIGS, PRODUCTS, formatPrice } from '../data/products'
import { BootScreen } from './win7'
import { applyGlass, Bsod, ClockFlyout, loadGlass, PersonalizeDialog, StickyNote, useKonami, VolumeFlyout } from './extras'
import { CursorTrail, GigGadget, OnlineNow, ScrollTop, TagCloud } from './retro'
import { useShop } from '../store/ShopContext'

function Header() {
  const { count } = useShop()
  return (
    <header className="site-header">
      <div className="banner" style={{ backgroundImage: `url(${band})` }}>
        <Link to="/" className="banner-logo" aria-label="На главную">
          <span className="sr">Your Broken Face — на главную</span>
        </Link>
        <span className="beta" aria-hidden>
          beta
        </span>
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
          ★ Новый сингл PARTY HARD уже на CD! ★ Промокод PARTYHARD — скидка 10% ★ Бесплатная доставка от 5 000 сом ★ 13 декабря — концерт в Lenore Pub ★ Кликни правой кнопкой по товару — там кое-что есть ★ ↑↑↓↓←→←→BA ★ MOSH OR DIE ★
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
      <GigGadget />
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
      <div className="box">
        <h3 className="box-h">Облако тегов</h3>
        <TagCloud />
      </div>
      <StickyNote />
      <div className="box box-center">
        <h3 className="box-h">Ты посетитель №</h3>
        <Counter />
        <OnlineNow />
      </div>
    </aside>
  )
}

function Footer({ sparkles, setSparkles }) {
  const { notify } = useShop()
  return (
    <footer className="site-footer">
      <p className="footer-links">
        <button type="button" className="link-btn" onClick={() => notify('Добавить в закладки', 'Нажмите Ctrl+D (на Mac — ⌘+D), чтобы сохранить сайт в закладки.')}>
          ⭐ Добавить в закладки
        </button>
        <button type="button" className="link-btn" onClick={() => notify('Сделать стартовой', 'Откройте настройки браузера и укажите этот адрес как домашнюю страницу. Мы не обидимся, если нет.')}>
          🏠 Сделать стартовой
        </button>
        <button type="button" className="link-btn" onClick={() => setSparkles(!sparkles)} aria-pressed={sparkles}>
          ✨ Блёстки за курсором: {sparkles ? 'вкл' : 'выкл'}
        </button>
      </p>
      <div className="buttons88">
        <span className="b88 b88-a">PARTY DEATHCORE</span>
        <span className="b88 b88-b">MOSH OR DIE</span>
        <span className="b88 b88-e">
          <i>XHTML</i> 1.0 valid?
        </span>
        <span className="b88 b88-d">Best viewed 1024×768</span>
      </div>
      <p>© 2007–2026 Your Broken Face. Все права защищены. Копирование принтов карается смертью в мошпите.</p>
    </footer>
  )
}

function Clock({ onClick, active }) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(t)
  }, [])
  return (
    <button type="button" className={`tray-clock ${active ? 'active' : ''}`} onClick={onClick} aria-expanded={active} title="Дата и время">
      <span>{now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</span>
      <span>{now.toLocaleDateString('ru-RU')}</span>
    </button>
  )
}

function StartSearch() {
  const [q, setQ] = useState('')
  const needle = q.trim().toLowerCase()
  const found = needle ? PRODUCTS.filter((p) => p.name.toLowerCase().includes(needle)).slice(0, 6) : []
  return (
    <>
      {needle && (
        <div className="sm-results">
          <p className="sm-group">Товары ({found.length})</p>
          {found.map((p) => (
            <Link key={p.id} to={`/product/${p.id}`} role="menuitem">
              {p.name}
            </Link>
          ))}
          {!found.length && <p className="muted">Ничего не найдено.</p>}
        </div>
      )}
      <input
        className="sm-search"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Найти товары и разделы"
        aria-label="Поиск в меню Пуск"
        autoFocus
      />
    </>
  )
}

function Taskbar({ onPeek, desktopShown, onToggleDesktop, onPersonalize, onShutdown, onRestart }) {
  const { count, toast, dismissToast, wishlist, total } = useShop()
  const { pathname } = useLocation()
  const [fly, setFly] = useState(null) // 'start' | 'clock' | 'volume'
  const [volume, setVolume] = useState(100)
  const open = fly === 'start'
  const setOpen = (v) => setFly((f) => ((typeof v === 'function' ? v(f === 'start') : v) ? 'start' : null))
  const toggleFly = (name) => setFly((f) => (f === name ? null : name))
  const menuRef = useRef(null)
  useEffect(() => {
    if (!fly) return
    const onKey = (e) => e.key === 'Escape' && setFly(null)
    const onClick = (e) => menuRef.current && !menuRef.current.contains(e.target) && setFly(null)
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onClick)
    }
  }, [fly])

  return (
    <div className="taskbar-wrap" ref={menuRef}>
      {open && (
        <div className="start-menu" role="menu" onClick={(e) => e.target.closest('a') && setOpen(false)}>
          <div className="sm-left">
            <div className="sm-items">
              <Link to="/catalog" role="menuitem">👕 Весь мерч</Link>
              <Link to="/catalog?cat=music" role="menuitem">💿 Музыка</Link>
              <Link to="/catalog?cat=posters" role="menuitem">🖼️ Постеры</Link>
              <Link to="/catalog?cat=stuff" role="menuitem">🎒 Аксессуары</Link>
              <hr />
              <Link to="/info" role="menuitem">📦 Доставка и оплата</Link>
            </div>
            <StartSearch />
          </div>
          <div className="sm-right">
            <img src={logo} alt="" />
            <Link to="/cart" role="menuitem">Корзина ({count})</Link>
            <Link to="/wishlist" role="menuitem">Избранное ({wishlist.length})</Link>
            <Link to="/checkout" role="menuitem">Оформить заказ</Link>
            <Link to="/" role="menuitem">Главная</Link>
            <button
              type="button"
              role="menuitem"
              className="sm-link"
              onClick={() => {
                setOpen(false)
                onPersonalize()
              }}
            >
              Персонализация
            </button>
            <button
              type="button"
              role="menuitem"
              className="sm-link"
              onClick={() => {
                setOpen(false)
                onRestart()
              }}
            >
              Перезагрузка
            </button>
            <button
              type="button"
              className="sm-shutdown"
              onClick={() => {
                setOpen(false)
                onShutdown()
              }}
            >
              Завершение работы ▸
            </button>
          </div>
        </div>
      )}
      {fly === 'clock' && <ClockFlyout />}
      {fly === 'volume' && <VolumeFlyout volume={volume} setVolume={setVolume} />}
      {toast && !fly && (
        <div className="balloon" role="status">
          <button type="button" className="balloon-x" onClick={dismissToast} aria-label="Закрыть уведомление">
            ✕
          </button>
          <b>🦈 {toast.title}</b>
          <p>{toast.text}</p>
          {toast.link && <Link to={toast.link.to}>{toast.link.label}</Link>}
        </div>
      )}
      <div className="taskbar">
        <button type="button" className="start-orb" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Меню Пуск">
          <span />
        </button>
        <Link to="/catalog" className={`tb-app ${pathname.startsWith('/catalog') || pathname.startsWith('/product') ? 'running' : ''}`} aria-label="Каталог">
          👕
          <span className="tb-thumb" aria-hidden>
            <b>Каталог</b>
            <span>{PRODUCTS.length} товаров</span>
          </span>
        </Link>
        <Link to="/cart" className={`tb-app tb-cart ${pathname === '/cart' || pathname === '/checkout' ? 'running' : ''}`} aria-label={`Корзина, ${count} шт.`}>
          🛒{count > 0 && <b className="tb-badge">{count}</b>}
          <span className="tb-thumb" aria-hidden>
            <b>Корзина</b>
            <span>{count ? `${count} шт. на ${formatPrice(total)}` : 'пока пусто'}</span>
          </span>
        </Link>
        <div className="tb-spacer" />
        <div className="tray">
          <span className="tray-ico" title="Сеть: подключено к Интернету, мош разрешён" aria-hidden>
            📶
          </span>
          <button type="button" className={`tray-ico ${fly === 'volume' ? 'active' : ''}`} title="Громкость" aria-label="Громкость" aria-expanded={fly === 'volume'} onClick={() => toggleFly('volume')}>
            {volume ? '🔊' : '🔇'}
          </button>
          <Clock onClick={() => toggleFly('clock')} active={fly === 'clock'} />
        </div>
        <button
          type="button"
          className="show-desktop"
          onMouseEnter={() => onPeek(true)}
          onMouseLeave={() => onPeek(false)}
          onClick={onToggleDesktop}
          aria-pressed={desktopShown}
          aria-label={desktopShown ? 'Показать сайт' : 'Свернуть всё и показать рабочий стол'}
          title="Свернуть все окна"
        />
      </div>
    </div>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  const [peek, setPeek] = useState(false)
  const [glass, setGlass] = useState(loadGlass)
  const [personalize, setPersonalize] = useState(false)
  const [bsod, setBsod] = useState(false)
  const [boots, setBoots] = useState(0)
  useEffect(() => applyGlass(glass), [glass])
  useKonami(useCallback(() => setBsod(true), []))
  const [desktop, setDesktop] = useState(false)
  const [sparkles, setSparklesState] = useState(() => {
    try {
      return localStorage.getItem('ybf-sparkles') !== '0'
    } catch {
      return true
    }
  })
  const setSparkles = (v) => {
    setSparklesState(v)
    try {
      localStorage.setItem('ybf-sparkles', v ? '1' : '0')
    } catch {
      /* ignore */
    }
  }
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setDesktop(false)
  }
  return (
    <>
      <BootScreen replay={boots} />
      <CursorTrail enabled={sparkles} />
      <div className={`site ${peek && !desktop ? 'peek' : ''} ${desktop ? 'hidden-desktop' : ''}`} aria-hidden={desktop}>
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
        <Footer sparkles={sparkles} setSparkles={setSparkles} />
      </div>
      {desktop && (
        <button type="button" className="desktop-icon" onDoubleClick={() => setDesktop(false)} onClick={(e) => e.detail === 0 && setDesktop(false)}>
          <img src={logo} alt="" />
          <span>Your Broken Face.exe</span>
        </button>
      )}
      <ScrollTop />
      <Taskbar
        onPeek={setPeek}
        desktopShown={desktop}
        onToggleDesktop={() => setDesktop((d) => !d)}
        onPersonalize={() => setPersonalize(true)}
        onShutdown={() => setBsod(true)}
        onRestart={() => setBoots((n) => n + 1)}
      />
      {personalize && <PersonalizeDialog value={glass} onChange={setGlass} onClose={() => setPersonalize(false)} />}
      {bsod && <Bsod onClose={() => setBsod(false)} />}
    </>
  )
}
