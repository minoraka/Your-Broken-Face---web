import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Win } from '../components/ui'
import { formatPrice } from '../data/products'
import { useShop } from '../store/ShopContext'
import { Summary } from './Cart'
import { Progress, Uac } from '../components/win7'

const DELIVERY = [
  { id: 'courier', name: 'Курьер по Бишкеку (1–2 дня)' },
  { id: 'post', name: 'Почта по КР и СНГ (5–14 дней)' },
  { id: 'gig', name: 'Самовывоз на ближайшем концерте' },
]
const PAYMENT = [
  { id: 'card', name: 'Картой онлайн' },
  { id: 'qr', name: 'QR / перевод' },
  { id: 'cash', name: 'Наличными при получении' },
]

function validate(f) {
  const e = {}
  if (f.name.trim().length < 2) e.name = 'Укажите имя'
  if (f.phone.replace(/\D/g, '').length < 9) e.phone = 'Укажите телефон, минимум 9 цифр'
  if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Проверьте e-mail'
  if (f.delivery !== 'gig' && f.address.trim().length < 5) e.address = 'Укажите адрес доставки'
  if (!f.agree) e.agree = 'Нужно согласие на обработку данных'
  return e
}

export default function Checkout() {
  const { lines, total, clear } = useShop()
  const [f, setF] = useState({ name: '', phone: '', email: '', city: 'Бишкек', address: '', delivery: 'courier', payment: 'card', comment: '', agree: false })
  const [errors, setErrors] = useState({})
  const [order, setOrder] = useState(null)
  const [uac, setUac] = useState(false)
  const [sending, setSending] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  if (order)
    return (
      <Win title="Заказ оформлен" icon="✅">
        <div className="empty">
          <p className="empty-big">Заказ №{order.id} принят!</p>
          <p>
            Сумма: <b>{formatPrice(order.total)}</b>. Мы позвоним на {order.phone}, чтобы подтвердить детали.
          </p>
          <Link to="/catalog" className="btn btn-green btn-lg">
            Вернуться в каталог
          </Link>
        </div>
      </Win>
    )

  if (!lines.length) return <Navigate to="/cart" replace />

  const submit = (e) => {
    e.preventDefault()
    const errs = validate(f)
    setErrors(errs)
    if (Object.keys(errs).length) return
    setUac(true)
  }

  const confirm = () => {
    setUac(false)
    setSending(true)
    // TODO: здесь будет запрос к бэкенду вместо таймера
    setTimeout(() => {
      setOrder({ id: Math.floor(100000 + Math.random() * 900000), total, phone: f.phone })
      clear()
      setSending(false)
    }, 1600)
  }

  if (sending)
    return (
      <Win title="Отправка заказа" icon="📨" resizable={false}>
        <div className="empty">
          <p>Отправляем заказ группе. Не закрывайте окно…</p>
          <Progress indeterminate label="Отправка заказа" />
        </div>
      </Win>
    )

  const field = (k, label, props = {}) => (
    <label className={`field ${errors[k] ? 'err' : ''}`}>
      <span>{label}</span>
      <input value={f[k]} onChange={set(k)} aria-invalid={!!errors[k]} {...props} />
      {errors[k] && <em className="err-text">{errors[k]}</em>}
    </label>
  )

  return (
    <Win title="Оформление заказа" icon="📝">
      <form className="checkout" onSubmit={submit} noValidate>
        <div className="co-form">
          <fieldset className="groupbox">
            <legend>Контакты</legend>
            {field('name', 'Имя *', { autoComplete: 'name' })}
            {field('phone', 'Телефон *', { type: 'tel', autoComplete: 'tel', placeholder: '+996 ___ ___ ___' })}
            {field('email', 'E-mail', { type: 'email', autoComplete: 'email' })}
          </fieldset>
          <fieldset className="groupbox">
            <legend>Доставка</legend>
            {DELIVERY.map((d) => (
              <label key={d.id} className="radio">
                <input type="radio" name="delivery" value={d.id} checked={f.delivery === d.id} onChange={set('delivery')} /> {d.name}
              </label>
            ))}
            {f.delivery !== 'gig' && (
              <>
                {field('city', 'Город', { autoComplete: 'address-level2' })}
                {field('address', 'Адрес *', { autoComplete: 'street-address' })}
              </>
            )}
          </fieldset>
          <fieldset className="groupbox">
            <legend>Оплата</legend>
            {PAYMENT.map((p) => (
              <label key={p.id} className="radio">
                <input type="radio" name="payment" value={p.id} checked={f.payment === p.id} onChange={set('payment')} /> {p.name}
              </label>
            ))}
          </fieldset>
          <label className="field">
            <span>Комментарий к заказу</span>
            <textarea rows="3" value={f.comment} onChange={set('comment')} />
          </label>
          <label className={`check ${errors.agree ? 'err' : ''}`}>
            <input type="checkbox" checked={f.agree} onChange={set('agree')} /> Согласен на обработку персональных данных
          </label>
          {errors.agree && <em className="err-text">{errors.agree}</em>}
        </div>
        <div>
          <ul className="co-lines">
            {lines.map((l) => (
              <li key={`${l.id}${l.size}${l.color}`}>
                <span>
                  {l.product.name}
                  {l.size ? `, ${l.size}` : ''} × {l.qty}
                </span>
                <span>{formatPrice(l.qty * l.product.price)}</span>
              </li>
            ))}
          </ul>
          <Summary>
            <button type="submit" className="btn btn-green btn-lg btn-block">
              Подтвердить заказ
            </button>
          </Summary>
        </div>
      </form>
      {uac && <Uac program="Оформление заказа" details={formatPrice(total)} onYes={confirm} onNo={() => setUac(false)} />}
    </Win>
  )
}
