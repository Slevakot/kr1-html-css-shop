import { Breadcrumbs } from '../components/SiteLayout'
import { products } from '../data/products'
import './AboutPage.css'
import { withBase } from '../utils/basePaths'

const stores = [
  {
    name: 'TechTown Центральный',
    address: 'ул. Большая Дмитровка, 12, Москва',
    hours: 'Ежедневно, 10:00–21:00',
    note: 'Шоурум и консультации по сборкам',
  },
  {
    name: 'TechTown Север',
    address: 'Ленинградский проспект, 36, Москва',
    hours: 'Ежедневно, 10:00–22:00',
    note: 'Самовывоз и сервисная зона',
  },
  {
    name: 'TechTown Юг',
    address: 'Варшавское шоссе, дом 14, Москва',
    hours: 'Ежедневно, 10:00–21:00',
    note: 'Техника для дома и офиса',
  },
]

export function AboutPage({ onContactOpen }) {
  return (
    <main className="about-page">
      <Breadcrumbs />
      <section className="about-hero">
        <div className="about-hero__copy">
          <p className="eyebrow">Техника ближе, чем кажется</p>
          <h1>Технологии, которые делают каждый день лучше</h1>
          <p>
            TechTown — московский магазин электроники для тех, кто выбирает осознанно.
            Помогаем найти надёжную технику, собрать компьютер под ваши задачи и получить
            поддержку не только до покупки, но и после неё.
          </p>
          <button className="button button--primary" type="button" onClick={onContactOpen}>Поговорить с экспертом <span aria-hidden="true">↗</span></button>
          <div className="about-hero__stats">
            <div><strong>12 лет</strong><span>рядом с покупателями</span></div>
            <div><strong>3 точки</strong><span>в Москве</span></div>
            <div><strong>7 дней</strong><span>на связи каждую неделю</span></div>
          </div>
        </div>
        <div className="about-hero__visual">
          <div className="about-hero__orb" aria-hidden="true" />
          <img className="about-hero__product about-hero__product--one" src={withBase(products[0].image)} alt="Игровой компьютер" />
          <img className="about-hero__product about-hero__product--two" src={withBase(products[2].image)} alt="Видеокарта" />
          <span className="about-hero__tag">Подбор с заботой</span>
        </div>
      </section>

      <section className="about-story section">
        <div>
          <p className="eyebrow">Наш подход</p>
          <h2>Не просто продаём. Помогаем разобраться.</h2>
        </div>
        <div className="about-story__text">
          <p>
            В TechTown можно сравнить модели, задать вопросы специалистам и увидеть часть
            техники вживую. Мы объясняем различия простым языком, подбираем совместимые
            комплектующие и заранее рассказываем о важных нюансах.
          </p>
          <p>
            Заказ можно оформить онлайн или забрать в одной из московских точек. Если после
            покупки понадобится совет — команда поддержки подскажет, что делать дальше.
          </p>
        </div>
      </section>

      <section className="about-values section">
        <h2>Что важно для нас</h2>
        <div className="about-values__grid">
          <article><span>01</span><h3>Честный выбор</h3><p>Показываем подходящие варианты и объясняем, за что вы платите.</p></article>
          <article><span>02</span><h3>Знание дела</h3><p>Помогаем проверить совместимость и подобрать решение под конкретную задачу.</p></article>
          <article><span>03</span><h3>Поддержка рядом</h3><p>Можно обратиться онлайн или прийти в магазин в Москве.</p></article>
        </div>
      </section>

      <section className="about-stores section">
        <div className="about-stores__heading">
          <div><p className="eyebrow">Приходите в гости</p><h2>Наши магазины в Москве</h2></div>
          <p>Посмотрите товары вживую, заберите онлайн-заказ или обсудите сборку с консультантом.</p>
        </div>
        <div className="about-stores__grid">
          {stores.map((store, index) => (
            <article className="store-card" key={store.name}>
              <div className={`store-card__visual store-card__visual--${index + 1}`} aria-hidden="true">
                <span>TT</span><small>TECHTOWN / MOSCOW</small>
              </div>
              <div className="store-card__body">
                <h3>{store.name}</h3>
                <p>{store.address}</p>
                <p>{store.hours}</p>
                <span>{store.note}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <iframe className="about-map" src="https://yandex.ru/map-widget/v1/?um=constructor%3A78011b1b5e151d42f3d64ea21fa47a561945f7f2a86037f4a8e4ec8247804a00&amp;source=constructor" width="500" height="400" frameBorder="0" title="Карта магазинов TechTown в Москве"></iframe>

      <section className="about-contact section">
        <div className="about-contact__content">
          <p className="eyebrow">Есть вопрос?</p>
          <h2>Давайте подберём то, что подойдёт именно вам.</h2>
          <div className="about-contact__channels">
            <a href="tel:+74951202420">+7 (495) 120-24-20</a>
            <a href="mailto:hello@techtown.ru">hello@techtown.ru</a>
          </div>
        </div>
        <button className="button button--primary" type="button" onClick={onContactOpen}>Связаться с TechTown <span aria-hidden="true">↗</span></button>
      </section>
    </main>
  )
}
