import { Breadcrumbs } from '../components/SiteLayout'

function Review({ review }) {
  const rating = `${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}`

  return (
    <article className="review">
      <h3 className="review__title">{review.author}</h3>
      <p className="review__rating" aria-label={`Оценка: ${review.rating} из 5`}>
        {rating}
      </p>
      <p className="review__text">{review.text}</p>
    </article>
  )
}

export function ProductPage({ product }) {
  const title = product.detailTitle ?? product.name

  return (
    <main>
      <Breadcrumbs current={title} />
      <article className="product-page">
        <div className="product-page__gallery">
          <img className="product-page__image" src={product.image} alt={title} />
        </div>
        <div className="product-page__details">
          <h1 className="product-page__title">{title}</h1>
          <p className="product-page__description">
            {product.detailDescription ?? product.cardDescription}
          </p>
          <p className="product-page__price">
            Цена: {product.detailPrice ?? product.cardPrice}
          </p>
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
