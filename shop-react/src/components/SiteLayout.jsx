import { useEffect, useState } from 'react'

const navigationItems = [
  { id: 'home', label: 'Главная', href: '/' },
  { id: 'catalog', label: 'Каталог', href: '/catalog' },
  { id: 'contacts', label: 'Контакты', href: '/contacts' },
]

export function Header({ activePage }) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__logo" href="/">
          <img
            className="site-header__logo-icon"
            src="/images/logo-icon.svg"
            alt=""
            width="35"
            height="35"
          />
          <span>ShopProject</span>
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
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export function Footer({ id }) {
  return (
    <footer className="site-footer" id={id}>
      <p>&copy; 2026 Учебный проект. Все права защищены.</p>
      <p>Дисциплина: Фронтенд и бэкенд разработка</p>
    </footer>
  )
}

export function Breadcrumbs({ current }) {
  return (
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <a className="breadcrumbs__link" href="/">
        Главная
      </a>
      <span className="breadcrumbs__current">{current}</span>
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
      aria-label="Вернуться наверх"
      hidden={!visible}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      ↑ Наверх
    </button>
  )
}
