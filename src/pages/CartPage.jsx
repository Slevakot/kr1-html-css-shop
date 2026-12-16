import { useState } from 'react'
import { Breadcrumbs } from '../components/SiteLayout'
import { products } from '../data/products'
import { calculateFinalPrice, formatPrice } from '../utils/productPricing'
import { withBase } from '../utils/basePaths'
import './CartPage.css'

export function CartPage({ cart, onQuantityChange, onCheckout }) {
  const [delivery, setDelivery] = useState('courier')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [checkoutError, setCheckoutError] = useState('')
  const cartProducts = cart
    .map((item) => ({ ...item, product: products.find((product) => product.id === item.productId) }))
    .filter((item) => item.product)
  const subtotal = cartProducts.reduce((sum, item) => (
    sum + calculateFinalPrice(item.product.price, item.product.discountPercent) * item.quantity
  ), 0)
  const deliveryPrice = cartProducts.length && delivery === 'courier' ? 490 : 0

  const handleOrder = async () => {
    setIsSubmitting(true)
    setCheckoutError('')
    const calculation = cartProducts.map(({ product, quantity }) => {
      const discount = product.price - calculateFinalPrice(product.price, product.discountPercent)
      const lineTotal = calculateFinalPrice(product.price, product.discountPercent) * quantity

      return {
        товар: product.name,
        количество: quantity,
        'цена без скидки': formatPrice(product.price),
        'скидка': `${product.discountPercent ?? 0}% (${formatPrice(discount)})`,
        'цена за единицу': formatPrice(calculateFinalPrice(product.price, product.discountPercent)),
        'сумма позиции': formatPrice(lineTotal),
      }
    })

    console.group('Расчёт заказа TechTown')
    console.table(calculation)
    console.log('Товары:', formatPrice(subtotal))
    console.log('Доставка:', deliveryPrice ? formatPrice(deliveryPrice) : 'Бесплатно')
    console.log('Итого:', formatPrice(subtotal + deliveryPrice))
    console.groupEnd()

    try {
      await onCheckout({
        items: cartProducts.map(({ product, quantity }) => ({
          productId: product.id,
          name: product.detailTitle ?? product.name,
          quantity,
          unitPrice: calculateFinalPrice(product.price, product.discountPercent),
        })),
        delivery: delivery === 'courier' ? 'Курьер по Москве' : 'Самовывоз из магазина',
        deliveryPrice,
      })
      setOrderPlaced(true)
    } catch (error) {
      setCheckoutError(error.message || 'Не удалось оформить заказ. Попробуйте ещё раз.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main>
      <Breadcrumbs />
      <section className="section cart-page">
        <p className="eyebrow">Ваш выбор</p>
        <h1>Корзина</h1>
        {cartProducts.length === 0 ? (
          <div className="cart-empty">
            {orderPlaced ? (
              <>
                <span className="cart-empty__icon" aria-hidden="true">✓</span>
                <h2>Заказ оформлен</h2>
                <p>Он появится в личном кабинете со статусом «В пути».</p>
                <a className="button button--primary" href={withBase('/account')}>Перейти в кабинет</a>
              </>
            ) : (
              <>
                <span className="cart-empty__icon" aria-hidden="true">＋</span>
                <h2>Пока здесь пусто</h2>
                <p>Добавьте понравившиеся товары — они появятся в корзине.</p>
                <a className="button button--primary" href={withBase('/catalog')}>Перейти в каталог</a>
              </>
            )}
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {cartProducts.map(({ product, quantity }) => (
                <article className="cart-item" key={product.id}>
                  <a className="cart-item__image" href={withBase(`/product/${product.id}`)}>
                    <img src={withBase(product.image)} alt={`Открыть товар «${product.name}»`} />
                  </a>
                  <div className="cart-item__info">
                    <a className="cart-item__title" href={withBase(`/product/${product.id}`)}>{product.name}</a>
                    <span className="cart-item__price">
                      {product.discountPercent > 0 && <del>{formatPrice(product.price)}</del>}
                      <strong>{formatPrice(calculateFinalPrice(product.price, product.discountPercent))}</strong>
                      {product.discountPercent > 0 && <small>−{product.discountPercent}%</small>}
                    </span>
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
                  <strong className="cart-item__total">
                    {formatPrice(calculateFinalPrice(product.price, product.discountPercent) * quantity)}
                  </strong>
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
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="cart-summary__row">
                <span>Доставка</span>
                <span>{deliveryPrice ? formatPrice(deliveryPrice) : 'Бесплатно'}</span>
              </div>
              <div className="cart-summary__total">
                <span>Итого</span>
                <strong>{formatPrice(subtotal + deliveryPrice)}</strong>
              </div>
              <button className="button button--primary cart-summary__checkout" type="button" onClick={handleOrder} disabled={isSubmitting}>
                {isSubmitting ? 'Сохраняем заказ…' : 'Заказать'}
              </button>
              {checkoutError && <p className="cart-summary__error" role="alert">{checkoutError}</p>}
              <p className="cart-summary__note">Оплата и точное время доставки согласуются при подтверждении заказа.</p>
            </aside>
          </div>
        )}
      </section>
    </main>
  )
}
