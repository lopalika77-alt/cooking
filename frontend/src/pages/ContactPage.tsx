import { Link } from "react-router-dom";

export function ContactPage() {
  return (
    <main className="page-shell editorial-page contact-page" aria-labelledby="contact-title">
      <section className="contact-card">
        <p className="eyebrow"><span className="eyebrow-dot" /> На связи</p>
        <h1 id="contact-title">Контакты</h1>
        <p className="editorial-lead">
          Сейчас на сайте не опубликован проверенный способ связи с командой Flavoriz.
        </p>
        <p className="contact-note">На этой странице нет формы отправки, и сообщения с неё никуда не передаются.</p>
        <Link className="button button-dark" to="/">Вернуться к рецептам <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}