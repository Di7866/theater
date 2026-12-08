import { useState, type FormEvent } from 'react'
import './Newsletter.css'

function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
  }

  return (
    <section className="newsletter" id="teatr">
      <div className="container newsletter__inner">
        <h2 className="newsletter__title">
          Хотите быть в курсе
          <br />
          событий?
        </h2>

        {submitted ? (
          <p className="newsletter__thanks">
            Спасибо! Подтверждение отправлено на {email}.
          </p>
        ) : (
          <form className="newsletter__form" onSubmit={handleSubmit}>
            <input
              className="newsletter__input"
              type="email"
              name="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              aria-label="Введите ваш email"
            />
            <button className="newsletter__submit" type="submit" aria-label="Подписаться">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </form>
        )}

        <p className="newsletter__note">
          Нажимая на кнопку вы соглашаетесь с{' '}
          <a className="newsletter__link" href="#privacy">
            политикой конфиденциальности
          </a>
        </p>
      </div>
    </section>
  )
}

export default Newsletter
