import { useEffect, useRef, useState } from 'react'

export function OrderDialog({ productName, onClose }) {
  const dialogRef = useRef(null)
  const timeoutRef = useRef(null)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined

    if (productName && !dialog.open) dialog.showModal()
    if (!productName && dialog.open) dialog.close()

    return undefined
  }, [productName])

  useEffect(() => () => window.clearTimeout(timeoutRef.current), [])

  const closeDialog = () => {
    window.clearTimeout(timeoutRef.current)
    setSubmitted(false)
    onClose()
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const fields = Array.from(form.elements)

    fields.forEach((field) => {
      if (field.willValidate) field.removeAttribute('aria-invalid')
    })

    if (!form.checkValidity()) {
      fields.forEach((field) => {
        if (field.willValidate && !field.checkValidity()) {
          field.setAttribute('aria-invalid', 'true')
        }
      })
      form.reportValidity()
      return
    }

    form.reset()
    setSubmitted(true)
    timeoutRef.current = window.setTimeout(closeDialog, 1000)
  }

  return (
    <dialog
      className="order-dialog"
      ref={dialogRef}
      aria-labelledby="order-dialog-title"
      onClose={closeDialog}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeDialog()
      }}
    >
      <h2 className="order-dialog__title" id="order-dialog-title">
        Оформление заявки
      </h2>
      <form
        className="order-form"
        action="#"
        method="post"
        noValidate
        hidden={submitted}
        onSubmit={handleSubmit}
      >
        <input name="selected-product" type="hidden" value={productName} readOnly />
        <h3>{productName ? `Ваш заказ: ${productName}` : ''}</h3>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-name">Имя</label>
          <input
            className="order-form__input"
            id="order-name"
            name="name"
            type="text"
            placeholder="Введите ваше имя"
            minLength="2"
            autoComplete="given-name"
            required
          />
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-email">E-mail</label>
          <input
            className="order-form__input"
            id="order-email"
            name="email"
            type="email"
            placeholder="example@mail.ru"
            autoComplete="email"
            required
          />
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-phone">Телефон</label>
          <input
            className="order-form__input"
            id="order-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            placeholder="+7 (900) 000-00-00"
            pattern="^\\+7 \\(\\d{3}\\) \\d{3}-\\d{2}-\\d{2}$"
            required
          />
          <small>Формат: +7 (900) 000-00-00</small>
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-date">Дата связи</label>
          <input className="order-form__input" id="order-date" name="date" type="date" />
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-topic">Тема заявки</label>
          <select className="order-form__select" id="order-topic" name="topic" required>
            <option value="">Выберите тему</option>
            <option value="product">Заказ товара</option>
            <option value="consultation">Консультация</option>
            <option value="delivery">Доставка</option>
          </select>
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-comment">Комментарий</label>
          <textarea
            className="order-form__textarea"
            id="order-comment"
            name="comment"
            rows="4"
            placeholder="Укажите дополнительную информацию"
          />
        </div>

        <div className="order-form__field order-form__field--checkbox">
          <label className="order-form__label" htmlFor="order-agreement">
            <input id="order-agreement" name="agreement" type="checkbox" required />
            Я согласен на{' '}
            <a className="order-agreement__terms-of-use" href="/images/terms-of-use.pdf">
              обработку персональных данных
            </a>
          </label>
        </div>

        <div className="order-form__actions">
          <button className="button button--secondary" type="button" onClick={closeDialog}>
            Закрыть
          </button>
          <button className="button button--primary" type="submit">
            Отправить заявку
          </button>
        </div>
      </form>
      <p className="success-message" hidden={!submitted}>
        Форма успешно отправлена!
      </p>
    </dialog>
  )
}
