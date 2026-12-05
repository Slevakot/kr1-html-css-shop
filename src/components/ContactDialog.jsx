import { useEffect, useRef, useState } from 'react'
import './ContactDialog.css'

export function ContactDialog({ isOpen, onClose }) {
  const dialogRef = useRef(null)
  const timeoutRef = useRef(null)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  useEffect(() => () => window.clearTimeout(timeoutRef.current), [])

  const closeDialog = () => {
    window.clearTimeout(timeoutRef.current)
    setSubmitted(false)
    onClose()
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    form.reset()
    setSubmitted(true)
    timeoutRef.current = window.setTimeout(closeDialog, 1600)
  }

  return (
    <dialog
      className="contact-dialog"
      ref={dialogRef}
      aria-labelledby="contact-dialog-title"
      onClose={() => {
        if (isOpen) closeDialog()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeDialog()
      }}
    >
      <button className="contact-dialog__close" type="button" aria-label="Закрыть" onClick={closeDialog}>
        ×
      </button>
      <p className="eyebrow">Мы на связи</p>
      <h2 id="contact-dialog-title">Связаться с нами</h2>
      <p className="contact-dialog__intro">
        Оставьте контакты и коротко опишите вопрос — команда TechTown ответит в ближайшее рабочее время.
      </p>
      <form className="contact-form" onSubmit={handleSubmit} hidden={submitted}>
        <label className="contact-form__field">
          <span>Ваше имя</span>
          <input name="name" type="text" placeholder="Как к вам обращаться" minLength="2" autoComplete="name" required />
        </label>
        <label className="contact-form__field">
          <span>E-mail</span>
          <input name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
        </label>
        <label className="contact-form__field">
          <span>Телефон <small>необязательно</small></span>
          <input name="phone" type="tel" placeholder="+7 (___) ___-__-__" autoComplete="tel" />
        </label>
        <label className="contact-form__field">
          <span>Чем помочь?</span>
          <select name="topic" defaultValue="question" required>
            <option value="question">Задать вопрос</option>
            <option value="product">Подбор товара</option>
            <option value="order">Вопрос по заказу</option>
            <option value="store">Вопрос о магазине</option>
          </select>
        </label>
        <label className="contact-form__field">
          <span>Сообщение</span>
          <textarea name="message" rows="3" placeholder="Расскажите, что вас интересует" required />
        </label>
        <button className="button button--primary contact-form__submit" type="submit">Отправить сообщение <span aria-hidden="true">↗</span></button>
      </form>
      {submitted && (
        <div className="contact-dialog__success" role="status">
          <span aria-hidden="true">✓</span>
          <strong>Спасибо! Сообщение отправлено.</strong>
          <p>Мы скоро свяжемся с вами.</p>
        </div>
      )}
    </dialog>
  )
}
