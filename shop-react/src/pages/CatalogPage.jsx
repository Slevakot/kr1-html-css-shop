import { useState } from 'react'
import { OrderDialog } from '../components/OrderDialog'
import { ProductCard } from '../components/ProductCard'
import { Breadcrumbs } from '../components/SiteLayout'
import { products } from '../data/products'

export function CatalogPage() {
  const [selectedProduct, setSelectedProduct] = useState(null)

  return (
    <>
      <main>
        <Breadcrumbs current="Каталог" />
        <section className="section">
          <h1>Каталог товаров</h1>
          <p>
            На этой странице представлен учебный каталог товаров. В дальнейшем
            здесь будут добавлены фильтры, сортировка и более подробные карточки.
          </p>
        </section>

        <section className="catalog-layout">
          <aside className="catalog-filters">
            <h2>Фильтры</h2>
            <form
              className="catalog-filters__form"
              action="#"
              method="get"
              onSubmit={(event) => event.preventDefault()}
            >
              <fieldset className="catalog-filters__group">
                <legend className="catalog-filters__legend">Категория</legend>
                <label className="catalog-filters__label">
                  <input className="catalog-filters__checkbox" type="checkbox" name="category" value="all" />
                  Все товары
                </label>
                <label className="catalog-filters__label">
                  <input className="catalog-filters__checkbox" type="checkbox" name="category" value="popular" />
                  Популярные
                </label>
                <label className="catalog-filters__label">
                  <input className="catalog-filters__checkbox" type="checkbox" name="category" value="new" />
                  Новинки
                </label>
              </fieldset>

              <fieldset className="catalog-filters__group">
                <legend className="catalog-filters__legend">Цена</legend>
                <div className="catalog-filters__field">
                  <label className="catalog-filters__label" htmlFor="price-from">От</label>
                  <input className="catalog-filters__input" id="price-from" name="price-from" type="number" min="0" placeholder="0" />
                </div>
                <div className="catalog-filters__field">
                  <label className="catalog-filters__label" htmlFor="price-to">До</label>
                  <input className="catalog-filters__input" id="price-to" name="price-to" type="number" min="0" placeholder="5000" />
                </div>
              </fieldset>

              <button className="button button--primary" type="submit">Применить</button>
            </form>
          </aside>

          <section className="catalog-products">
            <h2>Список товаров</h2>
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  showOrderButton
                  onOrder={setSelectedProduct}
                />
              ))}
            </div>
          </section>
        </section>
      </main>

      <OrderDialog
        productName={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  )
}
