import { Link } from 'react-router-dom'
import MerchImage from './MerchImage'
import { formatPrice } from '../data/products'
import { useShop } from '../store/ShopContext'

/** Окно в стиле Windows 7 Aero */
export function Win({ title, icon, children, className = '', onClose }) {
  return (
    <section className={`win ${className}`}>
      <header className="win-title">
        {icon && <span className="win-icon" aria-hidden>{icon}</span>}
        <h2>{title}</h2>
        <div className="win-btns" aria-hidden={!onClose}>
          <span className="wb wb-min" />
          <span className="wb wb-max" />
          <button type="button" className="wb wb-close" onClick={onClose} tabIndex={onClose ? 0 : -1} aria-label="Закрыть">
            ✕
          </button>
        </div>
      </header>
      <div className="win-body">{children}</div>
    </section>
  )
}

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

export function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWish } = useShop()
  const wished = wishlist.includes(product.id)
  const out = product.stock === 0
  const needsSize = !!product.sizes
  return (
    <article className="card">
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
      <Link to={`/product/${product.id}`} className="card-img">
        <MerchImage product={product} />
      </Link>
      <div className="card-info">
        <Link to={`/product/${product.id}`} className="card-name">
          {product.name}
        </Link>
        <Stars value={product.rating} />
        <div className="price-row">
          <span className="price">{formatPrice(product.price)}</span>
          {product.oldPrice && <s className="old-price">{formatPrice(product.oldPrice)}</s>}
        </div>
        {out ? (
          <span className="btn btn-disabled">Нет в наличии</span>
        ) : needsSize ? (
          <Link to={`/product/${product.id}`} className="btn btn-green">
            Выбрать размер
          </Link>
        ) : (
          <button
            type="button"
            className="btn btn-green"
            onClick={() => addToCart({ id: product.id, qty: 1, color: product.colors?.[0]?.id })}
          >
            В корзину
          </button>
        )}
      </div>
    </article>
  )
}
