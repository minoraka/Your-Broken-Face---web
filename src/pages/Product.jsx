import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { CATEGORIES, formatPrice, getProduct, PRODUCTS } from '../data/products'
import MerchImage from '../components/MerchImage'
import { Badge, ProductCard, Qty, Stars, Win } from '../components/ui'
import { useShop } from '../store/ShopContext'
import { Lightbox } from '../components/win7'
import { RateWidget } from '../components/extras'
import NotFound from './NotFound'

const SIZE_TABLE = [
  ['S', 50, 70],
  ['M', 53, 72],
  ['L', 56, 74],
  ['XL', 59, 76],
  ['XXL', 62, 78],
]

export default function Product() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = getProduct(id)
  const { addToCart, wishlist, toggleWish } = useShop()
  const [size, setSize] = useState(null)
  const [color, setColor] = useState(product?.colors?.[0]?.id)
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState('desc')
  const [sizeError, setSizeError] = useState(false)
  const [zoom, setZoom] = useState(false)
  const [lastId, setLastId] = useState(id)

  if (lastId !== id) {
    setLastId(id)
    setSize(null)
    setColor(product?.colors?.[0]?.id)
    setQty(1)
    setTab('desc')
    setSizeError(false)
  }

  if (!product) return <NotFound />
  const cat = CATEGORIES.find((c) => c.id === product.category)
  const out = product.stock === 0
  const wished = wishlist.includes(product.id)
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3)

  const add = () => {
    if (product.sizes && !size) {
      setSizeError(true)
      return
    }
    addToCart({ id: product.id, size, color, qty })
  }

  return (
    <>
      <Win title={product.name} icon="👕" onClose={() => navigate('/catalog')}>
        <nav className="crumbs" aria-label="Хлебные крошки">
          <Link to="/">Главная</Link> » <Link to={`/catalog?cat=${product.category}`}>{cat?.name}</Link> » <span>{product.name}</span>
        </nav>
        <div className="pdp">
          <div className="pdp-img">
            <Badge kind={product.badge} />
            <button type="button" className="zoom-btn" onClick={() => setZoom(true)} title="Увеличить">
              <MerchImage product={product} colorId={color} className="reflect" />
              <span className="zoom-hint">🔍 Нажмите, чтобы увеличить</span>
            </button>
            <p className="reflection-note">* фото условное, принт — настоящий</p>
            {zoom && (
              <Lightbox caption={product.name} onClose={() => setZoom(false)}>
                <MerchImage product={product} colorId={color} />
              </Lightbox>
            )}
          </div>
          <div className="pdp-info">
            <h1 className="glossy-h">{product.name}</h1>
            <Stars value={product.rating} />
            <div className="price-row big">
              <span className="price">{formatPrice(product.price)}</span>
              {product.oldPrice && <s className="old-price">{formatPrice(product.oldPrice)}</s>}
            </div>
            <p className={`stock ${out ? 'no' : product.stock < 10 ? 'low' : ''}`}>
              {out ? 'Нет в наличии' : product.stock < 10 ? `Осталось ${product.stock} шт.` : 'В наличии'}
            </p>

            {product.colors && product.colors.length > 0 && (
              <fieldset className="opt">
                <legend>Цвет: {product.colors.find((c) => c.id === color)?.name}</legend>
                <div className="swatches">
                  {product.colors.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className={`swatch ${color === c.id ? 'on' : ''}`}
                      style={{ background: c.hex }}
                      onClick={() => setColor(c.id)}
                      aria-label={c.name}
                      aria-pressed={color === c.id}
                    />
                  ))}
                </div>
              </fieldset>
            )}

            {product.sizes && (
              <fieldset className={`opt ${sizeError ? 'err' : ''}`}>
                <legend>Размер</legend>
                <div className="sizes">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={`size ${size === s ? 'on' : ''}`}
                      onClick={() => {
                        setSize(s)
                        setSizeError(false)
                      }}
                      aria-pressed={size === s}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                {sizeError && <p className="err-text">Выберите размер, чтобы добавить в корзину.</p>}
              </fieldset>
            )}

            {!out && (
              <div className="buy-row">
                <Qty value={qty} onChange={setQty} max={product.stock} />
                <button type="button" className="btn btn-green btn-lg" onClick={add}>
                  В корзину
                </button>
              </div>
            )}
            <RateWidget productId={product.id} />
            <button type="button" className={`link-btn ${wished ? 'on' : ''}`} onClick={() => toggleWish(product.id)}>
              {wished ? '♥ В избранном' : '♡ Добавить в избранное'}
            </button>
          </div>
        </div>

        <div className="tabs" role="tablist">
          {[
            ['desc', 'Описание'],
            ...(product.sizes ? [['size', 'Таблица размеров']] : []),
            ['ship', 'Доставка'],
          ].map(([k, n]) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>
              {n}
            </button>
          ))}
        </div>
        <div className="tab-panel" role="tabpanel">
          {tab === 'desc' && <p>{product.description}</p>}
          {tab === 'size' && (
            <table className="xp-table">
              <thead>
                <tr>
                  <th>Размер</th>
                  <th>Ширина, см</th>
                  <th>Длина, см</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_TABLE.map(([s, w, l]) => (
                  <tr key={s}>
                    <td>{s}</td>
                    <td>{w}</td>
                    <td>{l}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {tab === 'ship' && (
            <p>
              По Бишкеку — курьером за 1–2 дня, по Кыргызстану и СНГ — почтой. Бесплатно от 5 000 сом. Можно забрать самовывозом на концерте.{' '}
              <Link to="/info">Подробнее</Link>
            </p>
          )}
        </div>
      </Win>
      {related.length > 0 && (
        <>
          <h2 className="section-h">С этим берут</h2>
          <div className="grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </>
      )}
    </>
  )
}
