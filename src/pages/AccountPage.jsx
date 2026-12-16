import { useEffect, useState } from 'react'
import { Breadcrumbs } from '../components/SiteLayout'
import { formatPrice } from '../utils/productPricing'
import { apiRequest } from '../utils/api'
import './AccountPage.css'

export function AccountPage() {
  const [orders, setOrders] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    apiRequest('/api/orders', { signal: controller.signal })
      .then(({ response, data }) => {
        if (!response.ok) throw new Error(data.error || 'Не удалось загрузить заказы.')
        return data
      })
      .then(setOrders)
      .catch((error) => {
        if (error.name !== 'AbortError') setLoadError(error.message)
      })
      .finally(() => setIsLoading(false))

    return () => controller.abort()
  }, [])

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
                <strong>{orders.length}</strong>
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
              <h2>Мои заказы</h2>
              {isLoading ? (
                <p className="account-orders__message">Загружаем заказы…</p>
              ) : loadError ? (
                <p className="account-orders__message" role="alert">{loadError}</p>
              ) : orders.length === 0 ? (
                <p className="account-orders__message">Пока заказов нет.</p>
              ) : (
                <div className="account-orders">
                  {orders.slice().reverse().map((order) => (
                    <article className="account-order" key={order.id}>
                      <div className="account-order__heading">
                        <div>
                          <span>Заказ № {order.id}</span>
                          <strong>{order.status}</strong>
                        </div>
                        <span>{new Intl.DateTimeFormat('ru-RU').format(new Date(order.createdAt))}</span>
                      </div>
                      <ul className="account-order__items">
                        {order.items.map((item) => (
                          <li key={item.productId}>{item.name} × {item.quantity}</li>
                        ))}
                      </ul>
                      <div className="account-order__total">
                        <span>{order.delivery}</span>
                        <strong>{formatPrice(order.total)}</strong>
                      </div>
                    </article>
                  ))}
                </div>
              )}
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
