import './ProductCard.css'

export function ProductCard({ product }) {
  return (
    <a className="product-card" href={`/product/${product.id}`}>
      <span className="product-card__image-wrap">
        <img className="product-card__img" src={product.image} alt="" />
        <span className="product-card__arrow" aria-hidden="true">↗</span>
      </span>
      <h3 className="product-card__title">{product.name}</h3>
      <p className="product-card__description">{product.cardDescription}</p>
      <span className="product-card__price">{product.cardPrice}</span>
      <span className="product-card__hint">Смотреть товар</span>
    </a>
  )
}
