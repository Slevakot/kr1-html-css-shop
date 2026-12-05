import './ProductCard.css'
import { createProductSummary } from '../utils/productPricing'

export function ProductCard({ product }) {
  const summary = createProductSummary(product)

  return (
    <a className="product-card" href={`/product/${product.id}`}>
      <span className="product-card__image-wrap">
        <picture className="product-card__picture">
          <source media="(max-width: 430px)" srcSet={product.image} />
          <img className="product-card__img" src={product.image} alt="" loading="lazy" />
        </picture>
        <span className="product-card__arrow" aria-hidden="true">↗</span>
      </span>
      <h3 className="product-card__title">{product.name}</h3>
      <p className="product-card__description">{product.cardDescription}</p>
      <span className={`product-card__status${summary.status === 'Нет в наличии' ? ' product-card__status--out' : ''}`}>
        {summary.status}
      </span>
      <span className="product-card__price">
        {summary.discountPercent > 0 && (
          <>
            <del>{summary.formattedPrice}</del>
            <span className="product-card__discount">−{summary.discountPercent}%</span>
          </>
        )}
        <strong>{summary.formattedFinalPrice}</strong>
      </span>
      <span className="product-card__hint">Смотреть товар</span>
    </a>
  )
}
