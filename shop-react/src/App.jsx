import { useEffect } from 'react'
import { Footer, Header, ScrollTopButton } from './components/SiteLayout'
import { products } from './data/products'
import { CatalogPage } from './pages/CatalogPage'
import { ContactsPage } from './pages/ContactsPage'
import { HomePage } from './pages/HomePage'
import { ProductPage } from './pages/ProductPage'
import './styles/shop.css'

function App() {
  const rawPath = window.location.pathname.replace(/\/$/, '') || '/'
  const legacyRoutes = {
    '/index.html': '/',
    '/catalog.html': '/catalog',
    '/contacts.html': '/contacts',
    '/product1.html': '/product/system-unit',
    '/product2.html': '/product/xpg-ddr5',
  }
  const path = legacyRoutes[rawPath] ?? rawPath
  const productId = path.startsWith('/product/') ? path.slice('/product/'.length) : null
  const product = products.find((item) => item.id === productId)

  let page = <HomePage />
  let activePage = 'home'
  let title = 'Магазин электроники ShopProject'
  let footerId = 'contacts'

  if (path === '/catalog') {
    page = <CatalogPage />
    activePage = 'catalog'
    title = 'Каталог товаров — ShopProject'
    footerId = undefined
  } else if (path === '/contacts') {
    page = <ContactsPage />
    activePage = 'contacts'
    title = 'Контакты — ShopProject'
    footerId = undefined
  } else if (product) {
    page = <ProductPage product={product} />
    activePage = null
    title = `${product.detailTitle ?? product.name} — ShopProject`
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
    title = 'Товар не найден — ShopProject'
    footerId = undefined
  }

  useEffect(() => {
    document.title = title
  }, [title])

  return (
    <>
      <Header activePage={activePage} />
      {page}
      <Footer id={footerId} />
      {path !== '/contacts' && <ScrollTopButton />}
    </>
  )
}

export default App
