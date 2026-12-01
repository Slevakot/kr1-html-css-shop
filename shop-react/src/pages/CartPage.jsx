import { useState } from 'react'
import { Breadcrumbs } from '../components/SiteLayout'
import { products } from '../data/products'
import './CartPage.css'

const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

export function CartPage({ cart, onQuantityChange, onCheckout }) {
  const [delivery, setDelivery] = useState('courier')
  const cartProducts = cart
    .map((item) => ({ ...item, product: products.find((product) => product.id === item.productId) }))
    .filter((item) => item.product)
  const subtotal = cartProducts.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const deliveryPrice = cartProducts.length && delivery === 'courier' ? 490 : 0

  return (
    <main>
      <Breadcrumbs />
      <section className="section cart-page">
        <p className="eyebrow">Ваш выбор</p>
        <h1>Корзина</h1>
        {cartProducts.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty__icon" aria-hidden="true">＋</span>
            <h2>Пока здесь пусто</h2>
            <p>Добавьте понравившиеся товары — они появятся в корзине.</p>
            <a className="button button--primary" href="/catalog">Перейти в каталог</a>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {cartProducts.map(({ product, quantity }) => (
                <article className="cart-item" key={product.id}>
                  <a className="cart-item__image" href={`/product/${product.id}`}>
                    <img src={product.image} alt={`Открыть товар «${product.name}»`} />
                  </a>
                  <div className="cart-item__info">
                    <a className="cart-item__title" href={`/product/${product.id}`}>{product.name}</a>
                    <span className="cart-item__price">{currency.format(product.price)}</span>
                    <button className="cart-item__remove" type="button" aria-label={`Удалить «${product.name}» из корзины`} onClick={() => onQuantityChange(product.id, 0)}>
                      Удалить
                    </button>
                  </div>
                  <div className="quantity-control" role="group" aria-label={`Количество: ${product.name}`}>
                    <button type="button" aria-label={`Уменьшить количество ${product.name}`} onClick={() => onQuantityChange(product.id, Math.max(1, quantity - 1))}>−</button>
                    <input
                      type="number"
                      min="1"
                      value={quantity}
                      aria-label={`Количество товара «${product.name}»`}
                      onChange={(event) => onQuantityChange(product.id, Number(event.target.value) || 1)}
                    />
                    <button type="button" aria-label={`Увеличить количество ${product.name}`} onClick={() => onQuantityChange(product.id, quantity + 1)}>+</button>
                  </div>
                  <strong className="cart-item__total">{currency.format(product.price * quantity)}</strong>
                </article>
              ))}
            </div>

            <aside className="cart-summary">
              <h2>Ваш заказ</h2>
              <label className="delivery-select">
                <span>Получение заказа</span>
                <select value={delivery} onChange={(event) => setDelivery(event.target.value)}>
                  <option value="courier">Курьер по Москве — 490 ₽</option>
                  <option value="pickup">Самовывоз из магазина — бесплатно</option>
                </select>
              </label>
              <div className="cart-summary__row">
                <span>Товары ({cartProducts.reduce((sum, item) => sum + item.quantity, 0)})</span>
                <span>{currency.format(subtotal)}</span>
              </div>
              <div className="cart-summary__row">
                <span>Доставка</span>
                <span>{deliveryPrice ? currency.format(deliveryPrice) : 'Бесплатно'}</span>
              </div>
              <div className="cart-summary__total">
                <span>Итого</span>
                <strong>{currency.format(subtotal + deliveryPrice)}</strong>
              </div>
              <button className="button button--primary cart-summary__checkout" type="button" onClick={onCheckout}>Связаться для оформления</button>
              <p className="cart-summary__note">Оплата и точное время доставки согласуются при подтверждении заказа.</p>
            </aside>
          </div>
        )}
      </section>
    </main>
  )
}
