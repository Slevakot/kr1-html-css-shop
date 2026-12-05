import { Breadcrumbs } from '../components/SiteLayout'
import './AccountPage.css'

export function AccountPage() {
  return (
    <main className="account-page">
      <Breadcrumbs />
      <section className="section">
        <p className="eyebrow">Личный кабинет</p>
        <h1>Добро пожаловать</h1>

        <div className="account-layout">
          <aside className="account-profile">
            <div className="account-profile__avatar" aria-hidden="true">АИ</div>
            <h2>Александр Иванов</h2>
            <p>alexander@example.com</p>
            <span className="account-profile__badge">Клиент TechTown</span>
          </aside>

          <div className="account-content">
            <div className="account-stats" aria-label="Сводка аккаунта">
              <article>
                <strong>3</strong>
                <span>заказа</span>
              </article>
              <article>
                <strong>1 240</strong>
                <span>баллов</span>
              </article>
              <article>
                <strong>2</strong>
                <span>товара в избранном</span>
              </article>
            </div>

            <section className="account-card">
              <h2>Последний заказ</h2>
              <div className="account-order">
                <div>
                  <span>Заказ № 10248</span>
                  <strong>Доставлен</strong>
                </div>
                <span>28 ноября 2026</span>
              </div>
              <p>Игровая мышь, механическая клавиатура и коврик для мыши.</p>
            </section>

            <section className="account-card">
              <h2>Контактные данные</h2>
              <dl className="account-details">
                <div><dt>Телефон</dt><dd>+7 (999) 123-45-67</dd></div>
                <div><dt>Город</dt><dd>Москва</dd></div>
                <div><dt>Адрес доставки</dt><dd>ул. Примерная, д. 10, кв. 25</dd></div>
              </dl>
            </section>
          </div>
        </div>
      </section>
    </main>
  )
}
