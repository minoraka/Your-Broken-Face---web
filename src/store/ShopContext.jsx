import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react'
import { getProduct, PROMO_CODES } from '../data/products'

const ShopContext = createContext(null)
const STORAGE_KEY = 'ybf-shop-v1'

const load = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    /* хранилище недоступно — начинаем с пустой корзины */
  }
  return { cart: [], wishlist: [], promo: null }
}

export const lineKey = (l) => `${l.id}|${l.size ?? ''}|${l.color ?? ''}`

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const key = lineKey(action.line)
      const existing = state.cart.find((l) => lineKey(l) === key)
      const cart = existing
        ? state.cart.map((l) => (lineKey(l) === key ? { ...l, qty: l.qty + action.line.qty } : l))
        : [...state.cart, action.line]
      return { ...state, cart }
    }
    case 'qty':
      return {
        ...state,
        cart: state.cart
          .map((l) => (lineKey(l) === action.key ? { ...l, qty: Math.max(1, Math.min(99, action.qty)) } : l)),
      }
    case 'remove':
      return { ...state, cart: state.cart.filter((l) => lineKey(l) !== action.key) }
    case 'clear':
      return { ...state, cart: [], promo: null }
    case 'wish': {
      const has = state.wishlist.includes(action.id)
      return { ...state, wishlist: has ? state.wishlist.filter((x) => x !== action.id) : [...state.wishlist, action.id] }
    }
    case 'promo':
      return { ...state, promo: action.code }
    default:
      return state
  }
}

export function ShopProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* ignore */
    }
  }, [state])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 4500)
    return () => clearTimeout(t)
  }, [toast])

  const addToCart = useCallback((line) => {
    dispatch({ type: 'add', line })
    const p = getProduct(line.id)
    setToast({ title: 'Добавлено в корзину', text: `${p.name}${line.size ? `, ${line.size}` : ''} × ${line.qty}`, link: { to: '/cart', label: 'Перейти в корзину' } })
  }, [])

  const value = useMemo(() => {
    const lines = state.cart
      .map((l) => ({ ...l, product: getProduct(l.id) }))
      .filter((l) => l.product)
    const count = lines.reduce((s, l) => s + l.qty, 0)
    const subtotal = lines.reduce((s, l) => s + l.qty * l.product.price, 0)
    const discountPct = state.promo ? PROMO_CODES[state.promo] ?? 0 : 0
    const discount = Math.round((subtotal * discountPct) / 100)
    const shipping = subtotal === 0 || subtotal - discount >= 5000 ? 0 : 300
    return {
      lines,
      count,
      subtotal,
      discount,
      discountPct,
      shipping,
      total: subtotal - discount + shipping,
      promo: state.promo,
      wishlist: state.wishlist,
      toast,
      dismissToast: () => setToast(null),
      notify: (title, text, link) => setToast({ title, text, link }),
      addToCart,
      setQty: (key, qty) => dispatch({ type: 'qty', key, qty }),
      remove: (key) => dispatch({ type: 'remove', key }),
      clear: () => dispatch({ type: 'clear' }),
      toggleWish: (id) => dispatch({ type: 'wish', id }),
      applyPromo: (code) => {
        const c = code.trim().toUpperCase()
        if (!PROMO_CODES[c]) return false
        dispatch({ type: 'promo', code: c })
        return true
      },
      removePromo: () => dispatch({ type: 'promo', code: null }),
    }
  }, [state, toast, addToCart])

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useShop = () => useContext(ShopContext)
