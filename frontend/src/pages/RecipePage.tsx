import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchRecipe } from "../api";
import { CATEGORY_LABELS, formatAmount, formatMinutes } from "../lib/format";
import type { Recipe } from "../types";
import { RecipeImage } from "../components/RecipeImage";
import { NotFoundPage } from "./NotFoundPage";

interface Props {
  isFavorite: (id: string) => boolean;
  isInMenu: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  onToggleMenu: (id: string) => void;
  onOpenQuickView: (recipe: Recipe) => void;
  onToast: (message: string) => void;
}

export function RecipePage({ isFavorite, isInMenu, onToggleFavorite, onToggleMenu, onOpenQuickView, onToast }: Props) {
  const { id } = useParams();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [servings, setServings] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchRecipe(id ?? "").then((result) => {
      if (!active) return;
      setRecipe(result);
      setServings(result?.servings ?? 1);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <main className="page-shell recipe-detail-page" aria-live="polite">Загружаем рецепт…</main>;
  }
  if (!recipe) return <NotFoundPage />;

  const favorite = isFavorite(recipe.id);
  const inMenu = isInMenu(recipe.id);
  const factor = servings / recipe.servings;

  return (
    <main className="page-shell recipe-detail-page" aria-labelledby="recipe-title">
      <Link className="back-link" to="/recipes">← Все рецепты</Link>
      <article>
        <section className="recipe-detail-hero">
          <div className="recipe-detail-image"><RecipeImage src={recipe.image} alt={recipe.title} /></div>
          <div className="recipe-detail-intro">
            <p className="eyebrow"><span className="eyebrow-dot" /> {recipe.cuisineEmoji} {recipe.cuisineName} · {CATEGORY_LABELS[recipe.category]}</p>
            <h1 id="recipe-title">{recipe.title}</h1>
            <p className="editorial-lead">{recipe.description}</p>
            <div className="recipe-detail-meta">
              <span>◷ {formatMinutes(recipe.cookTimeMinutes)}</span>
              <span>🍽 {recipe.servings} порц.</span>
            </div>
            <div className="recipe-detail-actions">
              <button
                className="button button-dark"
                type="button"
                aria-pressed={favorite}
                onClick={() => {
                  onToggleFavorite(recipe.id);
                  onToast(favorite ? "Убрано из избранного" : "Добавлено в избранное");
                }}
              >
                {favorite ? "♥ В избранном" : "♡ В избранное"}
              </button>
              <button
                className="button button-outline"
                type="button"
                aria-pressed={inMenu}
                onClick={() => {
                  onToggleMenu(recipe.id);
                  onToast(inMenu ? "Убрано из конструктора меню" : "Добавлено в конструктор меню");
                }}
              >
                {inMenu ? "Убрать из меню" : "＋ В план меню"}
              </button>
              <button className="text-button" type="button" onClick={() => onOpenQuickView(recipe)}>
                Быстрый просмотр
              </button>
            </div>
          </div>
        </section>

        <section className="recipe-detail-nutrition" aria-labelledby="nutrition-title">
          <div>
            <p className="eyebrow">На одну порцию</p>
            <h2 id="nutrition-title">Пищевая ценность</h2>
          </div>
          <div className="kbju-table">
            <div className="kbju-cell kcal"><strong>{recipe.nutrition.calories}</strong><span>ккал</span></div>
            <div className="kbju-cell"><strong>{recipe.nutrition.protein} г</strong><span>белки</span></div>
            <div className="kbju-cell"><strong>{recipe.nutrition.fat} г</strong><span>жиры</span></div>
            <div className="kbju-cell"><strong>{recipe.nutrition.carbs} г</strong><span>углеводы</span></div>
          </div>
          <p className="nutrition-disclaimer">Значения КБЖУ ориентировочные и могут различаться в зависимости от продуктов.</p>
        </section>

        <div className="recipe-detail-columns">
          <section aria-labelledby="ingredients-title">
            <div className="ingredients-head">
              <h2 id="ingredients-title">Ингредиенты</h2>
              <div className="servings-ctrl" role="group" aria-label="Калькулятор порций">
                <button type="button" aria-label="Уменьшить порции" onClick={() => setServings((value) => Math.max(1, value - 1))}>−</button>
                <span>{servings} {servings === 1 ? "порция" : servings < 5 ? "порции" : "порций"}</span>
                <button type="button" aria-label="Увеличить порции" onClick={() => setServings((value) => value + 1)}>+</button>
              </div>
            </div>
            <ul className="ingredients-list">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={`${ingredient.name}-${index}`}>
                  <span className="ing-name">{ingredient.name}</span>
                  <span className="amount">{formatAmount(ingredient.amount * factor)} {ingredient.unit}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="steps-col" aria-labelledby="steps-title">
            <h2 id="steps-title">Как приготовить</h2>
            <ol className="steps-list">
              {recipe.steps.map((step, index) => (
                <li key={`${step.title}-${index}`}>
                  <span className="step-num">{index + 1}</span>
                  <div><strong>{step.title}</strong><p>{step.text}</p>{step.minutes ? <small>≈ {step.minutes} мин</small> : null}</div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </article>
    </main>
  );
}