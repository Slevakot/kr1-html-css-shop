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

const footerNavigationItems = [
  { id: 'home', label: 'Главная', href: withBase('/') },
  { id: 'catalog', label: 'Каталог', href: withBase('/catalog') },
  { id: 'about', label: 'О нас', href: withBase('/about') },
  { id: 'contacts', label: 'Контакты', href: withBase('/contacts') },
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
        <div className="site-footer__info">
          <a className="site-footer__brand" href={withBase('/')}>
            <span className="site-header__logo-mark" aria-hidden="true">T</span>
            <span>TechTown</span>
          </a>
          <p>Технологии для жизни — онлайн и рядом с вами в Москве.</p>
          <p>&copy; 2026 TechTown. Все права защищены.</p>
        </div>
        <nav className="site-footer__nav" aria-label="Навигация в подвале">
          {footerNavigationItems.map((item) => (
            <a className="site-footer__link" href={item.href} key={item.id}>
              {item.label}
            </a>
          ))}
        </nav>
        <nav className="site-footer__socials" aria-label="Социальные сети">
          <a className="site-footer__social-link" href="https://t.me/" aria-label="Telegram">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.7 3.4 18.5 20c-.2 1.2-.9 1.5-1.9.9l-5.3-3.9-2.6 2.5c-.3.3-.5.5-1 .5l.4-5.4 9.9-9c.4-.4-.1-.6-.6-.2L5.2 13.2.1 11.6c-1.1-.3-1.1-1.1.2-1.6L20.2 2.3c.9-.3 1.7.2 1.5 1.1Z" /></svg>
          </a>
          <a className="site-footer__social-link" href="https://vk.com/" aria-label="ВКонтакте">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.3 7.2h3.2c.2 4.1 1.9 5.8 3.2 6.2V7.2h3v3.5c1.3-.1 2.7-1.7 3.2-3.5h3.1a8.6 8.6 0 0 1-3 5.2 8.8 8.8 0 0 1 3.7 5.4h-3.4c-.6-1.7-2.1-3.2-3.6-3.3v3.3h-.4c-6.1 0-9.6-4.2-9.8-10.6Z" /></svg>
          </a>
          <a className="site-footer__social-link" href="https://discord.com/" aria-label="Discord">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.7 5.2a18 18 0 0 0-4.4-1.4l-.5 1a16.6 16.6 0 0 0-5.6 0l-.5-1a18 18 0 0 0-4.4 1.4C1.5 9.3.8 13.3 1.2 17.3a18 18 0 0 0 5.4 2.7l1.2-1.9-1.9-.9.5-.4a12.8 12.8 0 0 0 11.2 0l.5.4-1.9.9 1.2 1.9a18 18 0 0 0 5.4-2.7c.5-4.7-.8-8.6-3.1-12.1ZM8.8 14.8c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm6.4 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z" /></svg>
          </a>
        </nav>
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
  } else if (path === '/contacts') {
    items.push({ label: 'Контакты' })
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
  const [footerVisible, setFooterVisible] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 150)
    window.addEventListener('scroll', updateVisibility)
    updateVisibility()
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  useEffect(() => {
    const footer = document.querySelector('.site-footer')
    if (!footer || !('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      setFooterVisible(entry.isIntersecting)
    })
    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  return (
    <button
      className="scroll-top-button"
      type="button"
      hidden={!visible || footerVisible}
      aria-label="Вернуться наверх"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      Наверх
    </button>
  )
}
