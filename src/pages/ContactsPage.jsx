import { Breadcrumbs } from '../components/SiteLayout'
import { withBase } from '../utils/basePaths'
import './ContactsPage.css'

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

const contactOptions = [
  {
    icon: '☎',
    title: 'Позвонить',
    description: 'Подскажем по товарам, наличию, доставке и оформленным заказам.',
    value: '+7 (495) 120-24-20',
    href: 'tel:+74951202420',
    hours: 'Ежедневно с 09:00 до 22:00',
  },
  {
    icon: '@',
    title: 'Написать по почте',
    description: 'Для подробных вопросов, документов, предложений и обращений в поддержку.',
    value: 'hello@techtown.ru',
    href: 'mailto:hello@techtown.ru',
    hours: 'Ответим в течение одного рабочего дня',
  },
  {
    icon: '✉',
    title: 'Отдел продаж',
    description: 'Помощь с выбором техники, подбором комплектующих и корпоративными заказами.',
    value: 'sales@techtown.ru',
    href: 'mailto:sales@techtown.ru',
    hours: 'Пн–Вс, 09:00–21:00',
  },
  {
    icon: '⚙',
    title: 'Сервис и гарантия',
    description: 'Вопросы по настройке, ремонту, гарантийному обслуживанию и возврату.',
    value: 'service@techtown.ru',
    href: 'mailto:service@techtown.ru',
    hours: 'Ежедневно, 10:00–20:00',
  },
]

export function ContactsPage({ onContactOpen }) {
  return (
    <main className="contacts-page">
      <Breadcrumbs />
      <section className="contacts-hero section">
        <p className="eyebrow">Мы рядом и готовы помочь</p>
        <h1>Свяжитесь с TechTown</h1>
        <p className="contacts-hero__intro">
          Поможем выбрать технику, проверить совместимость комплектующих, уточнить наличие,
          оформить заказ или разобраться с уже купленным товаром. Выберите удобный способ связи
          или приходите в один из наших магазинов в Москве.
        </p>
        <div className="contacts-hero__quick-links">
          <a className="button button--primary" href="tel:+74951202420">Позвонить нам</a>
          <a className="button contacts-hero__secondary" href="mailto:hello@techtown.ru">Написать письмо</a>
        </div>
      </section>

      <section className="contacts-options section" aria-labelledby="contacts-options-title">
        <div className="contacts-section-heading">
          <p className="eyebrow">Выберите удобный канал</p>
          <h2 id="contacts-options-title">Контакты и поддержка</h2>
          <p>Если вопрос связан с заказом, укажите его номер в письме — так мы быстрее найдём нужную информацию.</p>
        </div>
        <div className="contacts-options__grid">
          {contactOptions.map((option) => (
            <article className="contact-option" key={option.title}>
              <span className="contact-option__icon" aria-hidden="true">{option.icon}</span>
              <h3>{option.title}</h3>
              <p>{option.description}</p>
              <a className="contact-option__value" href={option.href}>{option.value}</a>
              <span className="contact-option__hours">{option.hours}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="contacts-help section" aria-labelledby="contacts-help-title">
        <div>
          <p className="eyebrow">Чем можем помочь</p>
          <h2 id="contacts-help-title">Поддержка на каждом этапе</h2>
        </div>
        <div className="contacts-help__grid">
          <article>
            <h3>До покупки</h3>
            <p>Расскажем о характеристиках и наличии, сравним модели, подберём компьютер под задачи и проверим совместимость комплектующих.</p>
          </article>
          <article>
            <h3>После оформления</h3>
            <p>Поможем уточнить состав заказа, способ получения и ориентировочные сроки. Для обращения подготовьте номер заказа и телефон, указанный при оформлении.</p>
          </article>
          <article>
            <h3>После покупки</h3>
            <p>Подскажем по настройке и эксплуатации, расскажем о гарантийном обслуживании и передадим обращение специалистам сервисной зоны.</p>
          </article>
        </div>
      </section>

      <section className="contacts-stores section" aria-labelledby="contacts-stores-title">
        <div className="contacts-section-heading">
          <p className="eyebrow">Приходите в гости</p>
          <h2 id="contacts-stores-title">Наши магазины в Москве</h2>
          <p>Посмотрите товары вживую, заберите онлайн-заказ или обсудите сборку с консультантом.</p>
        </div>
        <div className="contacts-stores__grid">
          {stores.map((store, index) => (
            <article className="contacts-store-card" key={store.name}>
              <div className={`contacts-store-card__visual contacts-store-card__visual--${index + 1}`} aria-hidden="true">
                <span>TT</span><small>TECHTOWN / MOSCOW</small>
              </div>
              <div className="contacts-store-card__body">
                <h3>{store.name}</h3>
                <p>{store.address}</p>
                <p>{store.hours}</p>
                <span>{store.note}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contacts-visit section">
        <div>
          <p className="eyebrow">Не знаете, с чего начать?</p>
          <h2>Опишите задачу — поможем найти решение</h2>
          <p>Напишите, какая техника вас интересует, для чего она нужна и какой бюджет вы рассматриваете. Специалист подберёт варианты и ответит на вопросы.</p>
        </div>
        <button className="button button--primary" type="button" onClick={onContactOpen}>Оставить вопрос <span aria-hidden="true">↗</span></button>
      </section>

      <p className="contacts-page__note">
        Контакты и адреса на этой странице приведены для демонстрации проекта. Перед реальным запуском замените их на актуальные данные компании.
      </p>
      <a className="contacts-page__catalog-link" href={withBase('/catalog')}>Перейти в каталог</a>
    </main>
  )
}
