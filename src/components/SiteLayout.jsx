import { useEffect, useState } from 'react'
import { products } from '../data/products'
import { getAppPath, withBase } from '../utils/basePaths'
import './SiteLayout.css'

const navigationItems = [
  { id: 'home', label: 'Главная', href: withBase('/') },
  { id: 'catalog', label: 'Каталог', href: withBase('/catalog') },
  { id: 'about', label: 'О нас', href: withBase('/about') },
  { id: 'cart', label: 'Корзина', href: withBase('/cart') },
  { id: 'account', label: 'Кабинет', href: withBase('/account') },
]

export function Header({ activePage, theme, onThemeToggle, cartCount, onContactOpen }) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__logo" href={withBase('/')}>
          <span className="site-header__logo-mark" aria-hidden="true">T</span>
          <span>TechTown</span>
        </a>
        <nav className="site-nav" aria-label="Основная навигация">
          <ul className="site-nav__list">
            {navigationItems.map((item) => (
              <li className="site-nav__item" key={item.id}>
                <a
                  className={`site-nav__link${activePage === item.id ? ' site-nav__link--active' : ''}`}
                  href={item.href}
                  aria-current={activePage === item.id ? 'page' : undefined}
                >
                  {item.label}
                  {item.id === 'cart' && cartCount > 0 && (
                    <span className="site-nav__count">
                      {cartCount}
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-header__actions">
          <button className="header-contact-button" type="button" onClick={onContactOpen}>
            Связаться
          </button>
          <button
            className="theme-toggle"
            type="button"
            onClick={onThemeToggle}
            aria-label={`Включить ${theme === 'dark' ? 'светлую' : 'тёмную'} тему`}
            title={`Включить ${theme === 'dark' ? 'светлую' : 'тёмную'} тему`}
          >
            <img
              className={`theme-toggle__icon${theme === 'dark' ? ' theme-toggle__icon--visible' : ''}`}
              src={withBase('/images/light-mode-icon.png')}
              alt=""
              width="22"
              height="22"
            />
            <img
              className={`theme-toggle__icon${theme === 'light' ? ' theme-toggle__icon--visible' : ''}`}
              src={withBase('/images/dark-mode-icon.png')}
              alt=""
              width="22"
              height="22"
            />
          </button>
        </div>
      </div>
    </header>
  )
}

export function Footer({ id }) {
  return (
    <footer className="site-footer" id={id}>
      <div className="site-footer__inner">
        <a className="site-footer__brand" href={withBase('/')}>TechTown</a>
        <p>Технологии для жизни — онлайн и рядом с вами в Москве.</p>
        <p>&copy; 2026 TechTown. Все права защищены.</p>
      </div>
    </footer>
  )
}

export function Breadcrumbs() {
  const path = getAppPath()
  const productId = path.startsWith('/product/')
    ? path.slice('/product/'.length)
    : null
  const product = products.find((item) => item.id === productId)
  const items = [{ label: 'Главная', href: withBase('/') }]

  if (path === '/catalog') {
    items.push({ label: 'Каталог' })
  } else if (path === '/about') {
    items.push({ label: 'О нас' })
  } else if (path === '/cart') {
    items.push({ label: 'Корзина' })
  } else if (path === '/account') {
    items.push({ label: 'Личный кабинет' })
  } else if (productId) {
    items.push({ label: 'Каталог', href: withBase('/catalog') })
    items.push({ label: product?.detailTitle ?? product?.name ?? 'Товар' })
  }

  return (
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      {items.map((item, index) => {
        const isCurrent = index === items.length - 1
        return item.href && !isCurrent ? (
          <a className="breadcrumbs__link" href={item.href} key={item.label}>
            {item.label}
          </a>
        ) : (
          <span
            className={isCurrent ? 'breadcrumbs__current' : 'breadcrumbs__item'}
            aria-current={isCurrent ? 'page' : undefined}
            key={item.label}
          >
            {item.label}
          </span>
        )
      })}
    </nav>
  )
}

export function ScrollTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 150)
    window.addEventListener('scroll', updateVisibility)
    updateVisibility()
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  return (
    <button
      className="scroll-top-button"
      type="button"
      hidden={!visible}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <span aria-hidden="true">↑</span> Наверх
    </button>
  )
}
