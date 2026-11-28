import { Link } from 'react-router-dom'
import { Win } from '../components/ui'

export default function NotFound() {
  return (
    <Win title="Ошибка" icon="⚠️">
      <div className="empty">
        <p className="empty-big">404 — страница сломала лицо</p>
        <p>Такой страницы нет. Возможно, ссылка устарела.</p>
        <Link to="/" className="btn btn-green btn-lg">
          На главную
        </Link>
      </div>
    </Win>
  )
}
