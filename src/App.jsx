import { HashRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { ShopProvider } from './store/ShopContext'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Wishlist from './pages/Wishlist'
import Info from './pages/Info'
import NotFound from './pages/NotFound'
import Guestbook from './pages/Guestbook'

// HashRouter — чтобы сайт работал на любом статическом хостинге без настройки сервера.
// Если будет свой сервер, можно заменить на BrowserRouter.
export default function App() {
  return (
    <ShopProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="catalog" element={<Catalog />} />
            <Route path="product/:id" element={<Product />} />
            <Route path="cart" element={<Cart />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="info" element={<Info />} />
            <Route path="guestbook" element={<Guestbook />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </HashRouter>
    </ShopProvider>
  )
}
