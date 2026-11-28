import { useState } from 'react'
import { Link } from 'react-router-dom'
import MerchImage from '../components/MerchImage'
import { Qty, Win } from '../components/ui'
import { formatPrice } from '../data/products'
import { lineKey, useShop } from '../store/ShopContext'

export function Summary({ children }) {
  const { subtotal, discount, discountPct, shipping, total, promo } = useShop()
  return (
    <div className="summary">
      <div className="sum-row">
        <span>Товары</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      {discount > 0 && (
        <div className="sum-row disc">
          <span>
            Скидка {discountPct}% ({promo})
          </span>
          <span>−{formatPrice(discount)}</span>
        </div>
      )}
      <div className="sum-row">
        <span>Доставка</span>
        <span>{shipping ? formatPrice(shipping) : 'бесплатно'}</span>
      </div>
      <div className="sum-row total">
        <span>Итого</span>
        <span>{formatPrice(total)}</span>
      </div>
      {children}
    </div>
  )
}

function Promo() {
  const { promo, applyPromo, removePromo } = useShop()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  if (promo)
    return (
      <p className="promo-ok">
        Промокод <b>{promo}</b> применён.{' '}
        <button type="button" className="link-btn" onClick={removePromo}>
          Убрать
        </button>
      </p>
    )
  return (
    <form
      className="promo"
      onSubmit={(e) => {
        e.preventDefault()
        if (applyPromo(code)) setError('')
        else setError('Такого промокода нет. Проверьте написание.')
      }}
    >
      <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Промокод" aria-label="Промокод" />
      <button type="submit" className="btn btn-purple btn-sm">
        Применить
      </button>
      {error && <p className="err-text">{error}</p>}
    </form>
  )
}

export default function Cart() {
  const { lines, setQty, remove, shipping, subtotal, discount } = useShop()
  if (!lines.length)
    return (
      <Win title="Корзина" icon="🛒">
        <div className="empty">
          <p className="empty-big">Корзина пуста</p>
          <p>Загляните в каталог — там футболки, худи, CD и стикеры.</p>
          <Link to="/catalog" className="btn btn-green btn-lg">
            Перейти в каталог
          </Link>
        </div>
      </Win>
    )
  const toFree = 5000 - (subtotal - discount)
  return (
    <Win title={`Корзина — ${lines.length} поз.`} icon="🛒">
      <table className="cart-table">
        <thead>
          <tr>
            <th colSpan="2">Товар</th>
            <th>Цена</th>
            <th>Кол-во</th>
            <th>Сумма</th>
            <th>
              <span className="sr">Удалить</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {lines.map((l) => {
            const key = lineKey(l)
            const colorName = l.product.colors?.find((c) => c.id === l.color)?.name
            return (
              <tr key={key}>
                <td className="ct-img">
                  <Link to={`/product/${l.id}`}>
                    <MerchImage product={l.product} colorId={l.color} />
                  </Link>
                </td>
                <td>
                  <Link to={`/product/${l.id}`} className="card-name">
                    {l.product.name}
                  </Link>
                  <div className="muted">
                    {[l.size && `Размер ${l.size}`, colorName].filter(Boolean).join(', ')}
                  </div>
                </td>
                <td data-label="Цена">{formatPrice(l.product.price)}</td>
                <td data-label="Кол-во">
                  <Qty value={l.qty} onChange={(q) => setQty(key, q)} max={l.product.stock || 99} />
                </td>
                <td data-label="Сумма" className="price">
                  {formatPrice(l.qty * l.product.price)}
                </td>
                <td>
                  <button type="button" className="del" onClick={() => remove(key)} aria-label={`Удалить ${l.product.name}`}>
                    ✕
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <div className="cart-bottom">
        <div>
          <Promo />
          {shipping > 0 && <p className="hint">Добавьте товаров ещё на {toFree.toLocaleString('ru-RU')} сом — доставка станет бесплатной.</p>}
          <Link to="/catalog">« Продолжить покупки</Link>
        </div>
        <Summary>
          <Link to="/checkout" className="btn btn-green btn-lg btn-block">
            Оформить заказ
          </Link>
        </Summary>
      </div>
    </Win>
  )
}
