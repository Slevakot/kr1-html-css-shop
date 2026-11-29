import { Breadcrumbs } from '../components/SiteLayout'

export function ContactsPage() {
  return (
    <main>
      <Breadcrumbs current="Контакты" />
      <section className="section">
        <h1>Контакты</h1>
        <p>Здесь размещается контактная информация учебного интернет-магазина.</p>
        <ul className="contacts-list">
          <li>Телефон: +7 (900) 000-00-00</li>
          <li>E-mail: info@example.com</li>
          <li>Адрес: г. Москва, учебный проект</li>
        </ul>
      </section>

      <section className="section" id="feedback">
        <h2>Обратная связь</h2>
        <p>Для отправки заявки используйте форму в модальном окне на главной странице.</p>
        <a className="button button--primary" href="/#contacts">Перейти к форме</a>
      </section>
    </main>
  )
}
