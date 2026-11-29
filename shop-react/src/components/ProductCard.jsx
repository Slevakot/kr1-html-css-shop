export function ProductCard({ product, showOrderButton = false, onOrder }) {
  return (
    <article className="product-card">
      <img className="product-card__img" src={product.image} alt={product.name} />
      <h3 className="product-card__title">{product.name}</h3>
      <p className="product-card__description">{product.cardDescription}</p>
      <p className="product-card__price">Цена: {product.cardPrice}</p>
      {showOrderButton ? (
        <div className="product-card__actions">
          <a
            className="button button--primary product-card__button"
            href={`/product/${product.id}`}
          >
            Подробнее
          </a>
          <button
            className="button button--primary product-card__button"
            type="button"
            onClick={() => onOrder(product.name)}
          >
            Заказать
          </button>
        </div>
      ) : (
        <a
          className="button button--primary product-card__button"
          href={`/product/${product.id}`}
        >
          Подробнее
        </a>
      )}
    </article>
  )
}
