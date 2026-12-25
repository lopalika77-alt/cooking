import { useEffect, useMemo, useState } from "react";
import type { Recipe } from "../types";
import { formatAmount, formatMinutes } from "../lib/format";
import { Modal } from "./Modal";
import { RecipeImage } from "./RecipeImage";

interface Props {
  recipe: Recipe;
  isFavorite: boolean;
  inMenu: boolean;
  onToggleFavorite: (id: string) => void;
  onToggleMenu: (id: string) => void;
  onClose: () => void;
  onToast: (message: string) => void;
}

export function RecipeModal({ recipe, isFavorite, inMenu, onToggleFavorite, onToggleMenu, onClose, onToast }: Props) {
  const [servings, setServings] = useState(recipe.servings);
  const [checked, setChecked] = useState<Set<number>>(new Set());

  useEffect(() => {
    setServings(recipe.servings);
    setChecked(new Set());
  }, [recipe.id, recipe.servings]);

  const factor = servings / recipe.servings;

  const totalTime = useMemo(
    () => recipe.steps.reduce((sum, step) => sum + (step.minutes ?? 0), 0),
    [recipe.steps],
  );

  const toggle = (index: number) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <Modal title={recipe.title} onClose={onClose}>
      <div className="modal-hero">
        <RecipeImage src={recipe.image} alt={recipe.title} />
        <div className="modal-hero-text">
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            {recipe.cuisineEmoji} {recipe.cuisineName}
          </p>
          <h2>{recipe.title}</h2>
        </div>
      </div>

      <div className="modal-body">
        <div className="modal-meta">
          <span>◷ {formatMinutes(recipe.cookTimeMinutes)}</span>
          <span>🍽 {recipe.servings} порц. по умолчанию</span>
          {totalTime > 0 && <span>⏱ ~{totalTime} мин шагов</span>}
          {recipe.diet.length > 0 && <span>🥗 {recipe.diet.join(", ")}</span>}
        </div>
        <p className="modal-desc">{recipe.description}</p>

        <p className="menu-note" style={{ margin: "0 0 12px", fontSize: 12, fontWeight: 700, color: "#4e4c46" }}>
          Пищевая ценность на 1 порцию
        </p>
        <div className="kbju-table">
          <div className="kbju-cell kcal">
            <strong>{recipe.nutrition.calories}</strong>
            <span>ккал / порц.</span>
          </div>
          <div className="kbju-cell">
            <strong>{recipe.nutrition.protein} г</strong>
            <span>белки</span>
          </div>
          <div className="kbju-cell">
            <strong>{recipe.nutrition.fat} г</strong>
            <span>жиры</span>
          </div>
          <div className="kbju-cell">
            <strong>{recipe.nutrition.carbs} г</strong>
            <span>углеводы</span>
          </div>
        </div>
        <p className="nutrition-disclaimer">КБЖУ рассчитано ориентировочно на порцию и зависит от выбранных продуктов.</p>

        <div className="recipe-columns">
          <section>
            <div className="ingredients-head">
              <h3>Ингредиенты</h3>
              <div className="servings-ctrl" role="group" aria-label="Калькулятор порций">
                <button type="button" aria-label="Уменьшить порции" onClick={() => setServings((s) => Math.max(1, s - 1))}>
                  −
                </button>
                <span>
                  {servings} {servings === 1 ? "порция" : servings < 5 ? "порции" : "порций"}
                </span>
                <button type="button" aria-label="Увеличить порции" onClick={() => setServings((s) => s + 1)}>
                  +
                </button>
              </div>
            </div>
            <ul className="ingredients-list">
              {recipe.ingredients.map((item, index) => (
                <li key={`${item.name}-${index}`} className={checked.has(index) ? "checked" : ""}>
                  <input
                    type="checkbox"
                    checked={checked.has(index)}
                    onChange={() => toggle(index)}
                    aria-label={`${item.name}: ${formatAmount(item.amount * factor)} ${item.unit}`}
                  />
                  <span className="ing-name">{item.name}</span>
                  <span className="amount">
                    {formatAmount(item.amount * factor)} {item.unit}
                  </span>
                </li>
              ))}
            </ul>
            <p className="menu-note">
              КБЖУ указаны на одну порцию. При изменении числа порций меняется количество ингредиентов.
            </p>
          </section>

          <section className="steps-col">
            <h3 style={{ marginBottom: 12 }}>Как приготовить</h3>
            <ol className="steps-list">
              {recipe.steps.map((step, index) => (
                <li key={step.title}>
                  <span className="step-num">{index + 1}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <p>{step.text}</p>
                    {step.minutes ? <small>≈ {step.minutes} мин</small> : null}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="modal-actions">
          <button
            className="button button-dark"
            type="button"
            onClick={() => {
              onToggleFavorite(recipe.id);
              onToast(isFavorite ? "Убрано из избранного" : "Добавлено в избранное");
            }}
          >
            {isFavorite ? "♥ В избранном" : "♡ В избранное"}
          </button>
          <button
            className="button button-outline"
            type="button"
            onClick={() => {
              onToggleMenu(recipe.id);
              onToast(inMenu ? "Убрано из конструктора меню" : "Добавлено в конструктор меню");
            }}
          >
            {inMenu ? "Убрать из меню" : "＋ Добавить в меню"}
          </button>
        </div>
      </div>
    </Modal>
  );
}
