import { Link } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import { ProductCard, Win } from '../components/ui'
import MerchImage from '../components/MerchImage'
import { getProduct } from '../data/products'
import { MillionBanner } from '../components/extras'

export default function Home() {
  const hero = getProduct('party-hard-tee')
  const fresh = PRODUCTS.filter((p) => p.badge).slice(0, 6)
  return (
    <>
      <Win title="Новинка — Party Hard" icon="🦈" className="hero-win">
        <div className="hero">
          <div className="hero-art">
            <MerchImage product={hero} />
          </div>
          <div className="hero-text">
            <h1 className="glossy-h">Party Hard уже здесь</h1>
            <p>
              Новый сингл — новый мерч. Футболка, лонгслив и подписанный CD с акулой, которая пьёт пиво лучше тебя.
            </p>
            <div className="hero-actions">
              <Link to={`/product/${hero.id}`} className="btn btn-green btn-lg">
                Купить футболку
              </Link>
              <Link to="/catalog" className="btn btn-purple btn-lg">
                Весь каталог
              </Link>
            </div>
            <p className="hint">Промокод <code>PARTYHARD</code> — минус 10% на весь заказ</p>
          </div>
        </div>
      </Win>
      <MillionBanner />
      <h2 className="section-h">Новинки и хиты</h2>
      <div className="grid">
        {fresh.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      <p className="more">
        <Link to="/catalog">Смотреть все {PRODUCTS.length} товаров »</Link>
      </p>
    </>
  )
}
