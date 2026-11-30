import { useEffect, useLayoutEffect, useState } from 'react'
import { ContactDialog } from './components/ContactDialog'
import { Footer, Header, ScrollTopButton } from './components/SiteLayout'
import { products } from './data/products'
import { CatalogPage } from './pages/CatalogPage'
import { AboutPage } from './pages/AboutPage'
import { CartPage } from './pages/CartPage'
import { HomePage } from './pages/HomePage'
import { ProductPage } from './pages/ProductPage'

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
    // The app remains usable when browser storage is unavailable.
  }
}

function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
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
    page = <CartPage cart={cart} onQuantityChange={updateCartQuantity} onCheckout={() => setContactOpen(true)} />
    activePage = 'cart'
    title = 'Корзина — TechTown'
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
          <a className="button button--primary" href="/catalog">Перейти в каталог</a>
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
      {page}
      <Footer id={footerId} />
      <ScrollTopButton />
      <ContactDialog isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  )
}

export default App
