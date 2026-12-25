import { useEffect, useMemo, useRef, useState } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { fetchCategories, fetchCuisines, fetchRecipe, fetchRecipes } from "./api";
import { FALLBACK_CATEGORIES, FALLBACK_CUISINES, FALLBACK_RECIPES } from "./data/seed";
import { getRecipeWord } from "./lib/format";
import { useLocalStorage } from "./lib/storage";
import type { Category, Cuisine, Recipe } from "./types";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { RecipesPage } from "./pages/RecipesPage";
import { RecipePage } from "./pages/RecipePage";
import { Sidebar } from "./components/Sidebar";
import { RecipeCard } from "./components/RecipeCard";
import { RecipeModal } from "./components/RecipeModal";
import { FavoritesDrawer } from "./components/FavoritesDrawer";
import { MenuBuilderDrawer, type MenuSlots } from "./components/MenuBuilderDrawer";
import { SiteLayout } from "./components/SiteLayout";

type Panel = "favorites" | "menu" | null;

const EMPTY_SLOTS: MenuSlots = {};

export function App() {
  const [recipes, setRecipes] = useState<Recipe[]>(FALLBACK_RECIPES);
  const [cuisines, setCuisines] = useState<Cuisine[]>(FALLBACK_CUISINES);
  const [categories, setCategories] = useState<Category[]>(FALLBACK_CATEGORIES);

  const [activeCuisine, setActiveCuisine] = useState("all");
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [maxCalories, setMaxCalories] = useState(0);
  const [dessertMode, setDessertMode] = useState(false);

  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [panel, setPanel] = useState<Panel>(null);
  const [cuisinesMobileOpen, setCuisinesMobileOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [favorites, setFavorites] = useLocalStorage<string[]>("flavoriz:favorites", []);
  const [menuSlots, setMenuSlots] = useLocalStorage<MenuSlots>("flavoriz:menu", EMPTY_SLOTS);

  const toastTimer = useRef<number | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const showToast = (message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2200);
  };

  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    fetchCuisines().then(setCuisines);
    fetchCategories().then(setCategories);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      fetchRecipes(
        {
          cuisine: activeCuisine === "all" ? undefined : activeCuisine,
          category: activeCategory === "all" ? undefined : activeCategory,
          search: search.trim() || undefined,
          maxCalories: maxCalories > 0 ? maxCalories : undefined,
          dessert: dessertMode || undefined,
        },
        controller.signal,
      )
        .then((data) => setRecipes(data.items))
        .catch(() => {
          /* fallback уже показан */
        });
    }, 180);
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [activeCuisine, activeCategory, search, maxCalories, dessertMode]);

  useEffect(() => {
    if (!selectedRecipe) return;
    fetchRecipe(selectedRecipe.id)
      .then((full) => {
        if (full) setSelectedRecipe(full);
      })
      .catch(() => {
        /* остаётся уже загруженный объект */
      });
  }, [selectedRecipe?.id]);

  const favoriteRecipes = useMemo(
    () => FALLBACK_RECIPES.filter((recipe) => favorites.includes(recipe.id)),
    [favorites],
  );

  const menuRecipeIds = useMemo(() => Object.values(menuSlots).filter(Boolean), [menuSlots]);

  const toggleFavorite = (id: string) =>
    setFavorites((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));

  const selectCuisine = (id: string) => {
    setActiveCuisine(id);
    setDessertMode(false);
    setCuisinesMobileOpen(false);
  };

  const resetHomeFilters = () => {
    setActiveCuisine("all");
    setDessertMode(false);
    setActiveCategory("all");
  };

  const openDesserts = () => {
    setDessertMode(true);
    setActiveCuisine("all");
    setActiveCategory("all");
    setPanel(null);
    if (location.pathname !== "/" && location.pathname !== "/recipes") {
      navigate("/recipes");
      return;
    }
    (headingRef.current ?? document.getElementById("recipes-heading"))?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const resetFilters = () => {
    setActiveCuisine("all");
    setActiveCategory("all");
    setSearch("");
    setMaxCalories(0);
    setDessertMode(false);
  };



  const handleFavoriteFromCard = (id: string) => {
    toggleFavorite(id);
    showToast(favorites.includes(id) ? "Убрано из избранного" : "Добавлено в избранное");
  };

  const handleMenuToggle = (id: string) => {
    setMenuSlots((prev) => {
      const entry = Object.entries(prev).find(([, value]) => value === id);
      if (entry) {
        const next = { ...prev };
        delete next[entry[0]];
        return next;
      }
      const freeSlot = ["dinner", "breakfast", "lunch", "snack", "dessert"].find((slot) => !prev[slot]);
      if (!freeSlot) {
        showToast("Все приёмы пищи заняты — освободите слот в конструкторе меню");
        return prev;
      }
      return { ...prev, [freeSlot]: id };
    });
  };

  const selectMenuSlot = (slot: string, id: string) => {
    setMenuSlots((prev) => {
      const next = { ...prev };
      if (!id) {
        delete next[slot];
        return next;
      }
      next[slot] = id;
      return next;
    });
  };

  const removeFromMenu = (id: string) => {
    setMenuSlots((prev) => {
      const entry = Object.entries(prev).find(([, value]) => value === id);
      if (!entry) return prev;
      const next = { ...prev };
      delete next[entry[0]];
      return next;
    });
  };

  return (
    <SiteLayout
      search={search}
      onSearchChange={setSearch}
      favoriteCount={favorites.length}
      menuCount={menuRecipeIds.length}
      onHome={resetHomeFilters}
      onOpenFavorites={() => setPanel("favorites")}
      onOpenMenu={() => setPanel("menu")}
      onOpenDesserts={openDesserts}
    >
      <Routes>
        <Route
          path="/"
          element={(
            <HomePage>
              <div className="layout page-shell">
        <Sidebar
          cuisines={cuisines}
          activeCuisine={dessertMode ? "all" : activeCuisine}
          onSelectCuisine={selectCuisine}
          onOpenDesserts={openDesserts}
          mobileOpen={cuisinesMobileOpen}
          onToggleMobile={() => setCuisinesMobileOpen((v) => !v)}
        />

        <main className="content" id="home">
          <section className="hero" aria-label="Приветствие">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot" /> Вдохновение на каждый день
              </p>
              <h1>
                Откройте для себя
                <br />
                вкус <span>новых открытий</span>
              </h1>
              <p className="hero-description">
                Готовьте с удовольствием, пробуйте новое и находите рецепты, которые захочется сохранить навсегда. Для
                каждого блюда — калорийность, КБЖУ и пошаговый рецепт.
              </p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <button className="button button-dark" type="button" onClick={() => headingRef.current?.scrollIntoView({ behavior: "smooth" })}>
                  Найти свой рецепт <span aria-hidden="true">↗</span>
                </button>
                <button className="button button-outline" type="button" onClick={() => setPanel("menu")}>
                  🍽 Конструктор меню
                </button>
              </div>
            </div>
            <div className="hero-visual">
              <img
                src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=88"
                alt="Яркий свежий салат с зеленью, овощами и апельсином"
              />
              <div className="hero-shade" />
              <div className="hero-label">
                <span>Идеи Flavoriz</span>
                <strong>
                  Свежесть
                  <br />в каждой детали
                </strong>
              </div>
            </div>
          </section>

          <section className="values" aria-label="Наш подход">
            <article className="value-item">
              <span className="value-icon">♧</span>
              <div>
                <h2>Просто и понятно</h2>
                <p>Пошаговые рецепты, которые получаются с первого раза.</p>
              </div>
            </article>
            <article className="value-item">
              <span className="value-icon">✳</span>
              <div>
                <h2>КБЖУ и калькулятор порций</h2>
                <p>Калории, белки, жиры и углеводы — на порцию и с пересчётом.</p>
              </div>
            </article>
            <article className="value-item">
              <span className="value-icon">♡</span>
              <div>
                <h2>Кухни мира и десерты</h2>
                <p>Выбирайте национальную кухню или отдельную коллекцию десертов.</p>
              </div>
            </article>
          </section>

          <section className="recipes-section" id="recipes" aria-labelledby="recipes-heading">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{dessertMode ? "Сладкая коллекция" : "Вкусные идеи уже здесь"}</p>
                <h2 id="recipes-heading" ref={headingRef}>
                  {dessertMode ? (
                    <>
                      Наши <span>десерты</span> 🍰
                    </>
                  ) : (
                    <>
                      Идеи для <span>вашего меню</span>
                    </>
                  )}
                </h2>
              </div>
              <button
                className="button button-outline"
                type="button"
                onClick={() => {
                  setActiveCuisine("all");
                  setActiveCategory("all");
                  setSearch("");
                  setMaxCalories(0);
                  setDessertMode(false);
                }}
              >
                Сбросить фильтры
              </button>
            </div>

            <div className="toolbar">
              <div className="chip-row" role="group" aria-label="Фильтр по категории">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    className={`chip${
                      category.id === "dessert"
                        ? ` chip-dessert${dessertMode ? " selected" : ""}`
                        : activeCategory === category.id && !dessertMode
                          ? " selected"
                          : ""
                    }`}
                    type="button"
                    onClick={() => {
                      if (category.id === "dessert") {
                        setDessertMode(true);
                        setActiveCategory("all");
                      } else {
                        setActiveCategory(category.id);
                        if (category.id !== "all") setDessertMode(false);
                      }
                    }}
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
                  onChange={(event) => setMaxCalories(Number(event.target.value))}
                  aria-label="Максимальная калорийность блюда"
                />
              </label>

              <span className="result-count" aria-live="polite">
                {recipes.length} {getRecipeWord(recipes.length)}
              </span>
            </div>

            {recipes.length > 0 ? (
              <div className="recipe-grid">
                {recipes.map((recipe) => (
                  <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                    isFavorite={favorites.includes(recipe.id)}
                    onToggleFavorite={handleFavoriteFromCard}
                    onOpen={setSelectedRecipe}
                  />
                ))}
              </div>
            ) : (
              <p className="empty-state">
                Ничего не нашлось. Попробуйте изменить поиск, кухню или калорийность.
              </p>
            )}
          </section>
        </main>
              </div>
            </HomePage>
          )}
        />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route
          path="/recipes"
          element={(
            <RecipesPage
              recipes={recipes}
              cuisines={cuisines}
              categories={categories}
              favorites={favorites}
              activeCuisine={activeCuisine}
              activeCategory={activeCategory}
              maxCalories={maxCalories}
              dessertMode={dessertMode}
              onSelectCuisine={selectCuisine}
              onOpenDesserts={openDesserts}
              onSelectCategory={(id) => {
                setActiveCategory(id);
                setDessertMode(false);
              }}
              onChangeMaxCalories={setMaxCalories}
              onResetFilters={resetFilters}
              onToggleFavorite={handleFavoriteFromCard}
              onOpenRecipe={setSelectedRecipe}
            />
          )}
        />
        <Route
          path="/recipes/:id"
          element={(
            <RecipePage
              isFavorite={(id) => favorites.includes(id)}
              isInMenu={(id) => menuRecipeIds.includes(id)}
              onToggleFavorite={toggleFavorite}
              onToggleMenu={handleMenuToggle}
              onOpenQuickView={setSelectedRecipe}
              onToast={showToast}
            />
          )}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          isFavorite={favorites.includes(selectedRecipe.id)}
          inMenu={menuRecipeIds.includes(selectedRecipe.id)}
          onToggleFavorite={toggleFavorite}
          onToggleMenu={handleMenuToggle}
          onClose={() => setSelectedRecipe(null)}
          onToast={showToast}
        />
      )}

      {panel === "favorites" && (
        <FavoritesDrawer
          recipes={favoriteRecipes}
          onRemove={(id) => {
            toggleFavorite(id);
            showToast("Убрано из избранного");
          }}
          onOpen={(recipe) => {
            setPanel(null);
            setSelectedRecipe(recipe);
          }}
          onClose={() => setPanel(null)}
        />
      )}

      {panel === "menu" && (
        <MenuBuilderDrawer
          recipes={FALLBACK_RECIPES}
          slots={menuSlots}
          onSelectSlot={selectMenuSlot}
          onRemove={removeFromMenu}
          onClose={() => setPanel(null)}
        />
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </SiteLayout>
  );
}
