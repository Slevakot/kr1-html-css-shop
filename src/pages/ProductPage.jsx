import { useState } from 'react'
import { Breadcrumbs } from '../components/SiteLayout'
import { createProductSummary } from '../utils/productPricing'
import { withBase } from '../utils/basePaths'
import './ProductPage.css'

function Review({ review }) {
    const rating = `${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}`

    return (
        <article className="review">
            <h3 className="review__title">{review.author}</h3>
            <p className="review__rating">
                <span className="visually-hidden">Оценка: {review.rating} из 5</span>
                <span aria-hidden="true">{rating}</span>
            </p>
            <p className="review__text">{review.text}</p>
        </article>
    )
}

export function ProductPage({ product, onAddToCart }) {
    const [quantity, setQuantity] = useState(1)
    const [added, setAdded] = useState(false)
    const title = product.detailTitle ?? product.name
    const summary = createProductSummary(product)

    const handleAddToCart = () => {
        onAddToCart(product.id, quantity)
        setAdded(true)
    }

    return (
        <main>
            <Breadcrumbs />
            <article className="product-page">
                <div className="product-page__gallery">
                    <picture className="product-page__picture">
                        <source media="(max-width: 430px)" srcSet={withBase(product.image)} />
                        <img className="product-page__image" src={withBase(product.image)} alt={title} />
                    </picture>
                </div>
                <div className="product-page__details">
                    <h1 className="product-page__title">{title}</h1>
                    <p className="product-page__description">
                        {product.detailDescription ?? product.cardDescription}
                    </p>
                    <p className="product-page__price">
                        {summary.discountPercent > 0 && (
                            <del>{summary.formattedPrice}</del>
                        )}
                        <strong>{summary.formattedFinalPrice}</strong>
                        {summary.discountPercent > 0 && (
                            <span className="product-page__discount">−{summary.discountPercent}%</span>
                        )}
                    </p>
                    <p className={`product-page__status${summary.status === 'Нет в наличии' ? ' product-page__status--out' : ''}`}>
                        {summary.status}
                    </p>
                    <div className="product-buy">
                        <div className="product-buy__quantity" role="group" aria-label="Количество товара">
                            <button type="button" aria-label="Уменьшить количество" disabled={quantity <= 1} onClick={() => setQuantity((value) => Math.max(1, value - 1))}>−</button>
                            <span>{quantity}</span>
                            <button type="button" aria-label="Увеличить количество" onClick={() => setQuantity((value) => value + 1)}>+</button>
                        </div>
                        <button className="button button--primary product-buy__button" type="button" onClick={handleAddToCart} disabled={summary.status === 'Нет в наличии'}>
                            {added ? 'Добавлено в корзину ✓' : 'Добавить в корзину'}
                        </button>
                    </div>
                    {added && <a className="product-page__cart-link" href={withBase('/cart')}>Перейти в корзину →</a>}
                </div>
            </article>

            {product.specs?.length > 0 && (
                <section className="section product-page__section">
                    <h2>Характеристики</h2>
                    <ul className="product-specs">
                        {product.specs.map(([label, value]) => (
                            <li key={label}>
                                <span>{label}</span>
                                <span>{value}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {product.reviews?.length > 0 && (
                <section className="section product-reviews" id="reviews">
                    <h2>Отзывы</h2>
                    {product.reviews.map((review) => (
                        <Review key={review.author} review={review} />
                    ))}
                </section>
            )}
        </main>
    )
}
