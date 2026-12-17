import { lazy, Suspense, useEffect, useLayoutEffect, useState } from 'react'
import { Footer, Header, ScrollTopButton } from './components/SiteLayout'
import { products } from './data/products'
import { getAppPath, withBase } from './utils/basePaths'
import { apiRequest } from './utils/api'

const CatalogPage = lazy(() => import('./pages/CatalogPage').then((module) => ({ default: module.CatalogPage })))
const AboutPage = lazy(() => import('./pages/AboutPage').then((module) => ({ default: module.AboutPage })))
const CartPage = lazy(() => import('./pages/CartPage').then((module) => ({ default: module.CartPage })))
const HomePage = lazy(() => import('./pages/HomePage').then((module) => ({ default: module.HomePage })))
const ProductPage = lazy(() => import('./pages/ProductPage').then((module) => ({ default: module.ProductPage })))
const AccountPage = lazy(() => import('./pages/AccountPage').then((module) => ({ default: module.AccountPage })))
const ContactsPage = lazy(() => import('./pages/ContactsPage').then((module) => ({ default: module.ContactsPage })))
const ContactDialog = lazy(() => import('./components/ContactDialog').then((module) => ({ default: module.ContactDialog })))

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    if (value === null) return fallback
    try {
      return JSON.parse(value)
    } catch {
      return key === 'techtown-theme' ? value : fallback
    }
  } catch {
    return fallback
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
  }
}

function App() {
  const path = getAppPath()
  const productId = path.startsWith('/product/') ? path.slice('/product/'.length) : null
  const product = products.find((item) => item.id === productId)
  const [theme, setTheme] = useState(() => readStorage('techtown-theme', 'dark') === 'light' ? 'light' : 'dark')
  const [contactOpen, setContactOpen] = useState(false)
  const [cart, setCart] = useState(() => readStorage('techtown-cart', []))

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    writeStorage('techtown-theme', theme)
  }, [theme])

  useEffect(() => {
    writeStorage('techtown-cart', cart)
  }, [cart])

  const addToCart = (id, quantity = 1) => {
    setCart((items) => {
      const current = items.find((item) => item.productId === id)
      if (current) {
        return items.map((item) => item.productId === id
          ? { ...item, quantity: item.quantity + quantity }
          : item)
      }
      return [...items, { productId: id, quantity }]
    })
  }

  const updateCartQuantity = (id, quantity) => {
    setCart((items) => quantity < 1
      ? items.filter((item) => item.productId !== id)
      : items.map((item) => item.productId === id ? { ...item, quantity } : item))
  }

  const placeOrder = async (order) => {
    const { response, data } = await apiRequest('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order),
    })
    if (!response.ok) throw new Error(data.error || 'Не удалось сохранить заказ.')
    setCart([])
    return data
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)

  let page = <HomePage />
  let activePage = 'home'
  let title = 'TechTown — электроника для жизни'
  let footerId = 'contacts'

  if (path === '/catalog') {
    page = <CatalogPage />
    activePage = 'catalog'
    title = 'Каталог — TechTown'
    footerId = undefined
  } else if (path === '/about') {
    page = <AboutPage onContactOpen={() => setContactOpen(true)} />
    activePage = 'about'
    title = 'О нас — TechTown'
    footerId = undefined
  } else if (path === '/cart') {
    page = <CartPage cart={cart} onQuantityChange={updateCartQuantity} onCheckout={placeOrder} />
    activePage = 'cart'
    title = 'Корзина — TechTown'
    footerId = undefined
  } else if (path === '/account') {
    page = <AccountPage />
    activePage = 'account'
    title = 'Личный кабинет — TechTown'
    footerId = undefined
  } else if (path === '/contacts') {
    page = <ContactsPage onContactOpen={() => setContactOpen(true)} />
    activePage = null
    title = 'Контакты — TechTown'
    footerId = undefined
  } else if (product) {
    page = <ProductPage product={product} onAddToCart={addToCart} />
    activePage = null
    title = `${product.detailTitle ?? product.name} — TechTown`
    footerId = undefined
  } else if (path.startsWith('/product/')) {
    page = (
      <main>
        <section className="section">
          <h1>Товар не найден</h1>
          <a className="button button--primary" href={withBase('/catalog')}>Перейти in каталог</a>
        </section>
      </main>
    )
    activePage = null
    title = 'Товар не найден — TechTown'
    footerId = undefined
  }

  useEffect(() => {
    document.title = title
  }, [title])

  return (
    <>
      <Header
        activePage={activePage}
        theme={theme}
        onThemeToggle={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
        cartCount={cartCount}
        onContactOpen={() => setContactOpen(true)}
      />
      {page && (
        <Suspense fallback={<main className="section" aria-busy="true"><p>Загрузка…</p></main>}>
          {page}
        </Suspense>
      )}
      <Footer id={footerId} />
      <ScrollTopButton />
      {contactOpen && (
        <Suspense fallback={null}>
          <ContactDialog isOpen={contactOpen} onClose={() => setContactOpen(false)} />
        </Suspense>
      )}
    </>
  )
}

export default App
