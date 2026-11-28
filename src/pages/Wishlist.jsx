import { Link } from 'react-router-dom'
import { ProductCard, Win } from '../components/ui'
import { getProduct } from '../data/products'
import { useShop } from '../store/ShopContext'

export default function Wishlist() {
  const { wishlist } = useShop()
  const items = wishlist.map(getProduct).filter(Boolean)
  return (
    <Win title="Избранное" icon="♥">
      {items.length ? (
        <div className="grid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <p className="empty-big">Здесь пока пусто</p>
          <p>Нажмите ♥ на карточке товара, чтобы отложить его на потом.</p>
          <Link to="/catalog" className="btn btn-green btn-lg">
            Перейти в каталог
          </Link>
        </div>
      )}
    </Win>
  )
}
