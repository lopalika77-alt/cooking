import { Link } from "react-router-dom";

export function AboutPage() {
  return (
    <main className="page-shell editorial-page" aria-labelledby="about-title">
      <section className="editorial-hero">
        <div className="editorial-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> О проекте Flavoriz</p>
          <h1 id="about-title">Домашняя кухня — повод для <span>открытий</span></h1>
          <p className="editorial-lead">
            Flavoriz собирает рецепты для тех, кто любит готовить дома, пробовать новое и находить идеи на каждый день.
          </p>
          <Link className="button button-dark" to="/">Перейти к рецептам <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="editorial-visual">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=88"
            alt="Свежий салат с зеленью и овощами"
            loading="lazy"
          />
          <span>Вдохновение для домашней кухни</span>
        </div>
      </section>

      <section className="editorial-section" aria-labelledby="about-values-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Как устроен Flavoriz</p>
            <h2 id="about-values-title">Готовить <span>понятнее</span></h2>
          </div>
        </div>
        <div className="editorial-card-grid">
          <article className="editorial-card">
            <span className="value-icon" aria-hidden="true">⌕</span>
            <h3>Идеи для выбора</h3>
            <p>Ищите блюда по названию, кухне, категории и калорийности.</p>
          </article>
          <article className="editorial-card">
            <span className="value-icon" aria-hidden="true">☷</span>
            <h3>Шаги и ингредиенты</h3>
            <p>Открывайте состав и последовательность приготовления в карточке рецепта.</p>
          </article>
          <article className="editorial-card">
            <span className="value-icon" aria-hidden="true">♡</span>
            <h3>Планирование на день</h3>
            <p>Собирайте избранное и план меню в браузере на своём устройстве.</p>
          </article>
        </div>
        <p className="editorial-note">Избранное и план меню хранятся локально в браузере; аккаунта и синхронизации между устройствами нет.</p>
      </section>
    </main>
  );
}