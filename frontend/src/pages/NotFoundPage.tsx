import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <main className="page-shell editorial-page not-found-page" aria-labelledby="not-found-title">
      <p className="eyebrow"><span className="eyebrow-dot" /> Страница не найдена</p>
      <h1 id="not-found-title">Кажется, этот рецепт ещё не подан</h1>
      <p className="editorial-lead">Проверьте адрес или вернитесь к главной странице Flavoriz.</p>
      <Link className="button button-dark" to="/">На главную <span aria-hidden="true">↗</span></Link>
    </main>
  );
}