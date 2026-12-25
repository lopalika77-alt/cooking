import { useRef, useState } from "react";
import { getRecipeWord } from "../lib/format";
import type { Category, Cuisine, Recipe } from "../types";
import { RecipeCard } from "../components/RecipeCard";
import { Sidebar } from "../components/Sidebar";

interface Props {
  recipes: Recipe[];
  cuisines: Cuisine[];
  categories: Category[];
  favorites: string[];
  activeCuisine: string;
  activeCategory: string;
  maxCalories: number;
  dessertMode: boolean;
  onSelectCuisine: (id: string) => void;
  onOpenDesserts: () => void;
  onSelectCategory: (id: string) => void;
  onChangeMaxCalories: (value: number) => void;
  onResetFilters: () => void;
  onToggleFavorite: (id: string) => void;
  onOpenRecipe: (recipe: Recipe) => void;
}

export function RecipesPage({
  recipes,
  cuisines,
  categories,
  favorites,
  activeCuisine,
  activeCategory,
  maxCalories,
  dessertMode,
  onSelectCuisine,
  onOpenDesserts,
  onSelectCategory,
  onChangeMaxCalories,
  onResetFilters,
  onToggleFavorite,
  onOpenRecipe,
}: Props) {
  const [cuisinesMobileOpen, setCuisinesMobileOpen] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const selectCategory = (id: string) => {
    if (id === "dessert") {
      onOpenDesserts();
      return;
    }
    onSelectCategory(id);
  };

  const selectCuisine = (id: string) => {
    onSelectCuisine(id);
    setCuisinesMobileOpen(false);
  };

  return (
    <div className="layout page-shell">
      <Sidebar
        cuisines={cuisines}
        activeCuisine={dessertMode ? "all" : activeCuisine}
        onSelectCuisine={selectCuisine}
        onOpenDesserts={onOpenDesserts}
        mobileOpen={cuisinesMobileOpen}
        onToggleMobile={() => setCuisinesMobileOpen((value) => !value)}
      />

      <main className="content recipes-page" id="recipes">
        <section className="recipes-section" aria-labelledby="recipes-heading">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{dessertMode ? "Сладкая коллекция" : "Выберите блюдо"}</p>
              <h1 id="recipes-heading" ref={headingRef}>
                {dessertMode ? <>Наши <span>десерты</span> 🍰</> : <>Каталог <span>рецептов</span></>}
              </h1>
            </div>
            <button className="button button-outline" type="button" onClick={onResetFilters}>
              Сбросить фильтры
            </button>
          </div>

          <div className="toolbar">
            <div className="chip-row" role="group" aria-label="Фильтр по категории">
              {categories.map((category) => (
                <button
                  key={category.id}
                  className={`chip${category.id === "dessert"
                    ? ` chip-dessert${dessertMode ? " selected" : ""}`
                    : activeCategory === category.id && !dessertMode
                      ? " selected"
                      : ""}`}
                  type="button"
                  aria-pressed={category.id === "dessert" ? dessertMode : activeCategory === category.id && !dessertMode}
                  onClick={() => selectCategory(category.id)}
                >
                  {category.name}
                </button>
              ))}
            </div>

            <label className="calorie-filter">
              <span>до {maxCalories > 0 ? `${maxCalories} ккал` : "∞"}</span>
              <input
                type="range"
                min={0}
                max={500}
                step={10}
                value={maxCalories}
                onChange={(event) => onChangeMaxCalories(Number(event.target.value))}
                aria-label="Максимальная калорийность блюда"
              />
            </label>

            <span className="result-count" aria-live="polite">
              {recipes.length} {getRecipeWord(recipes.length)}
            </span>
          </div>
          <p className="nutrition-disclaimer">КБЖУ рассчитано ориентировочно на порцию и зависит от выбранных продуктов.</p>

          {recipes.length > 0 ? (
            <div className="recipe-grid">
              {recipes.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  isFavorite={favorites.includes(recipe.id)}
                  onToggleFavorite={onToggleFavorite}
                  onOpen={onOpenRecipe}
                />
              ))}
            </div>
          ) : (
            <p className="empty-state">Ничего не нашлось. Попробуйте изменить поиск, кухню или калорийность.</p>
          )}
        </section>
      </main>
    </div>
  );
}