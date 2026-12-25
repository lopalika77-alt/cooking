import { Link } from "react-router-dom";
import type { Recipe } from "../types";
import { CATEGORY_LABELS } from "../lib/format";
import { RecipeImage } from "./RecipeImage";

interface Props {
  recipe: Recipe;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onOpen: (recipe: Recipe) => void;
}

export function RecipeCard({ recipe, isFavorite, onToggleFavorite, onOpen }: Props) {
  const isDessert = recipe.category === "dessert";
  return (
    <article className={`recipe-card${isDessert ? " is-dessert" : ""}`}>
      <div className="recipe-photo">
        <RecipeImage src={recipe.image} alt={recipe.title} loading="lazy" />
        <span className={`photo-tag${isDessert ? " dessert" : ""}`}>
          {recipe.cuisineEmoji} {recipe.cuisineName}
        </span>
        <button
          className="card-heart"
          type="button"
          aria-label={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(recipe.id)}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>
      <div className="recipe-info">
        <div className="recipe-meta">
          <span>{CATEGORY_LABELS[recipe.category]?.toUpperCase() ?? recipe.category.toUpperCase()}</span>
          <span>◷ {recipe.cookTimeMinutes} мин</span>
        </div>
        <h3>{recipe.title}</h3>
        <div className="kbju-row" aria-label="КБЖУ на порцию" role="group">
          <div className="kbju-chip kcal">
            <strong>{recipe.nutrition.calories}</strong>
            <span>ккал</span>
          </div>
          <div className="kbju-chip">
            <strong>{recipe.nutrition.protein} г</strong>
            <span>белки</span>
          </div>
          <div className="kbju-chip">
            <strong>{recipe.nutrition.fat} г</strong>
            <span>жиры</span>
          </div>
          <div className="kbju-chip">
            <strong>{recipe.nutrition.carbs} г</strong>
            <span>углеводы</span>
          </div>
        </div>
        <div className="recipe-bottom">
          <Link className="card-detail" to={`/recipes/${recipe.id}`}>
            Полный рецепт <span aria-hidden="true">↗</span>
          </Link>
          <button
            className="card-open"
            type="button"
            aria-label={`Быстрый просмотр рецепта: ${recipe.title}`}
            onClick={() => onOpen(recipe)}
          >
            ⌕
          </button>
        </div>
      </div>
    </article>
  );
}
