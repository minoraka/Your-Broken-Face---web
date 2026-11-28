import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ContextMenu, Dialog } from './win7'
import MerchImage from './MerchImage'
import { CATEGORIES, formatPrice } from '../data/products'
import { useShop } from '../store/ShopContext'

export { Win } from './win7'

export function Stars({ value }) {
  return (
    <span className="stars" aria-label={`Рейтинг ${value} из 5`}>
      {'★★★★★'.slice(0, value)}
      <span className="stars-off">{'★★★★★'.slice(value)}</span>
    </span>
  )
}

const BADGES = { new: 'NEW!', sale: 'SALE', hit: 'ХИТ' }
export function Badge({ kind }) {
  if (!kind) return null
  return <span className={`burst burst-${kind}`}>{BADGES[kind]}</span>
}

export function Qty({ value, onChange, max = 99 }) {
  return (
    <span className="qty">
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Меньше">
        −
      </button>
      <input
        value={value}
        inputMode="numeric"
        aria-label="Количество"
        onChange={(e) => {
          const n = parseInt(e.target.value, 10)
          if (!Number.isNaN(n)) onChange(Math.min(max, Math.max(1, n)))
        }}
      />
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Больше">
        +
      </button>
    </span>
  )
}

/** Окно «Свойства» товара — как свойства файла в Windows */
export function PropertiesDialog({ product, onClose }) {
  const [tab, setTab] = useState('general')
  const cat = CATEGORIES.find((c) => c.id === product.category)
  return (
    <Dialog title={`Свойства: ${product.name}`} icon="📄" onClose={onClose} className="props">
      <div className="tabs" role="tablist">
        {[
          ['general', 'Общие'],
          ['details', 'Подробно'],
        ].map(([k, n]) => (
          <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>
            {n}
          </button>
        ))}
      </div>
      {tab === 'general' ? (
        <div className="props-general">
          <div className="props-head">
            <MerchImage product={product} />
            <b>{product.name}</b>
          </div>
          <dl className="props-dl">
            <dt>Тип:</dt>
            <dd>{cat?.name}</dd>
            <dt>Цена:</dt>
            <dd>{formatPrice(product.price)}</dd>
            <dt>В наличии:</dt>
            <dd>{product.stock ? `${product.stock} шт.` : 'нет'}</dd>
            <dt>Размеры:</dt>
            <dd>{product.sizes ? product.sizes.join(', ') : 'один размер'}</dd>
            <dt>Атрибуты:</dt>
            <dd>
              <label className="check">
                <input type="checkbox" readOnly checked /> Тру
              </label>{' '}
              <label className="check">
                <input type="checkbox" readOnly checked={product.badge === 'new'} /> Новинка
              </label>
            </dd>
          </dl>
        </div>
      ) : (
        <p className="props-desc">{product.description}</p>
      )}
      <div className="dialog-foot">
        <button type="button" className="w7btn" onClick={onClose}>
          ОК
        </button>
        <button type="button" className="w7btn" onClick={onClose}>
          Отмена
        </button>
      </div>
    </Dialog>
  )
}

export function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWish } = useShop()
  const navigate = useNavigate()
  const [menu, setMenu] = useState(null)
  const [props, setProps] = useState(false)
  const [oos, setOos] = useState(false)
  const [shake, setShake] = useState(0)
  const wished = wishlist.includes(product.id)
  const out = product.stock === 0
  const needsSize = !!product.sizes
  const url = `/product/${product.id}`
  const quickAdd = () => addToCart({ id: product.id, qty: 1, color: product.colors?.[0]?.id })
  return (
    <article
      className="card"
      onContextMenu={(e) => {
        e.preventDefault()
        setMenu({ x: e.clientX, y: e.clientY })
      }}
    >
      <Badge kind={product.badge} />
      <button
        type="button"
        className={`heart ${wished ? 'on' : ''}`}
        onClick={() => toggleWish(product.id)}
        aria-pressed={wished}
        aria-label={wished ? 'Убрать из избранного' : 'В избранное'}
        title={wished ? 'Убрать из избранного' : 'В избранное'}
      >
        ♥
      </button>
      <Link to={url} className="card-img">
        <MerchImage product={product} />
      </Link>
      <div className="card-info">
        <Link to={url} className="card-name">
          {product.name}
        </Link>
        <Stars value={product.rating} />
        <div className="price-row">
          <span className="price">{formatPrice(product.price)}</span>
          {product.oldPrice && <s className="old-price">{formatPrice(product.oldPrice)}</s>}
        </div>
        {out ? (
          <button type="button" className="btn btn-disabled" onClick={() => setOos(true)}>
            Нет в наличии
          </button>
        ) : needsSize ? (
          <Link to={url} className="btn btn-green">
            Выбрать размер
          </Link>
        ) : (
          <button type="button" className="btn btn-green" onClick={quickAdd}>
            В корзину
          </button>
        )}
      </div>
      {menu && (
        <ContextMenu
          x={menu.x}
          y={menu.y}
          onClose={() => setMenu(null)}
          items={[
            { icon: '📂', label: 'Открыть', bold: true, onClick: () => navigate(url) },
            { icon: '🛒', label: needsSize ? 'Выбрать размер…' : 'В корзину', disabled: out, onClick: needsSize ? () => navigate(url) : quickAdd },
            { icon: wished ? '💔' : '♥', label: wished ? 'Убрать из избранного' : 'В избранное', onClick: () => toggleWish(product.id) },
            '-',
            { icon: '📄', label: 'Свойства', onClick: () => setProps(true) },
          ]}
        />
      )}
      {props && <PropertiesDialog product={product} onClose={() => setProps(false)} />}
      {oos && (
        <Dialog title="Ошибка" onClose={() => setOos(false)} className={shake % 2 ? 'shake' : shake ? 'shake2' : ''}>
          <div className="msgbox">
            <span className="msgbox-ico" aria-hidden>
              ⛔
            </span>
            <p>
              Не удаётся найти «{product.name}». Товар раскупили на последнем концерте.
              <br />
              <small className="muted">Код ошибки: 0x0000MOSH</small>
            </p>
          </div>
          <div className="dialog-foot">
            <button type="button" className="w7btn" onClick={() => setShake((n) => n + 1)}>
              Повторить
            </button>
            <button type="button" className="w7btn" onClick={() => setOos(false)}>
              Отмена
            </button>
          </div>
        </Dialog>
      )}
    </article>
  )
}
