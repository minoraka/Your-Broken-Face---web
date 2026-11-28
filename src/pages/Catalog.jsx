import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CATEGORIES, PRODUCTS } from '../data/products'
import { ProductCard, Win } from '../components/ui'

const SORTS = {
  popular: { name: 'По популярности', fn: (a, b) => b.rating - a.rating },
  cheap: { name: 'Сначала дешёвые', fn: (a, b) => a.price - b.price },
  expensive: { name: 'Сначала дорогие', fn: (a, b) => b.price - a.price },
  name: { name: 'По названию', fn: (a, b) => a.name.localeCompare(b.name, 'ru') },
}

export default function Catalog() {
  const [params, setParams] = useSearchParams()
  const cat = params.get('cat') || 'all'
  const sort = params.get('sort') || 'popular'
  const q = params.get('q') || ''
  const inStock = params.get('stock') === '1'

  const set = (key, val) => {
    const next = new URLSearchParams(params)
    if (val === null || val === '' || val === 'all') next.delete(key)
    else next.set(key, val)
    setParams(next, { replace: true })
  }

  const items = useMemo(() => {
    const needle = q.toLowerCase()
    return PRODUCTS.filter((p) => cat === 'all' || p.category === cat)
      .filter((p) => !needle || p.name.toLowerCase().includes(needle) || p.description.toLowerCase().includes(needle))
      .filter((p) => !inStock || p.stock > 0)
      .sort((SORTS[sort] ?? SORTS.popular).fn)
  }, [cat, sort, q, inStock])

  const catName = CATEGORIES.find((c) => c.id === cat)?.name ?? 'Весь мерч'

  return (
    <Win title={`Каталог — ${catName}`} icon="📁">
      <div className="tabs" role="tablist" aria-label="Категории">
        {CATEGORIES.map((c) => (
          <button key={c.id} type="button" role="tab" aria-selected={cat === c.id} className={cat === c.id ? 'on' : ''} onClick={() => set('cat', c.id)}>
            {c.name}
          </button>
        ))}
      </div>
      <div className="toolbar">
        <label>
          Сортировка:{' '}
          <select value={sort} onChange={(e) => set('sort', e.target.value)}>
            {Object.entries(SORTS).map(([k, s]) => (
              <option key={k} value={k}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        <label className="check">
          <input type="checkbox" checked={inStock} onChange={(e) => set('stock', e.target.checked ? '1' : null)} /> Только в наличии
        </label>
        {q && (
          <span className="chip">
            Поиск: «{q}» <button type="button" onClick={() => set('q', null)} aria-label="Сбросить поиск">✕</button>
          </span>
        )}
        <span className="found">Найдено: {items.length}</span>
      </div>
      {items.length ? (
        <div className="grid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <p>По этому запросу ничего нет. Попробуйте другое слово или сбросьте фильтры.</p>
          <button type="button" className="btn btn-purple" onClick={() => setParams({})}>
            Сбросить фильтры
          </button>
        </div>
      )}
    </Win>
  )
}
