import { Injectable } from "@nestjs/common";
import { CUISINES, CuisineMeta } from "../data/cuisines";
import { RECIPES, Recipe, RecipeCategory } from "../data/recipes";

export interface RecipesQuery {
  cuisine?: string;
  category?: string;
  search?: string;
  maxCalories?: string;
  dessert?: string;
}

@Injectable()
export class RecipesService {
  findAll(query: RecipesQuery = {}) {
    const search = (query.search ?? "").trim().toLocaleLowerCase("ru");
    const maxCalories = query.maxCalories ? Number(query.maxCalories) : undefined;

    const items = RECIPES.filter((recipe) => {
      if (query.cuisine && recipe.cuisineId !== query.cuisine) return false;
      if (query.category && recipe.category !== query.category) return false;
      if (query.dessert === "true" && recipe.category !== "dessert") return false;
      if (maxCalories && Number.isFinite(maxCalories) && recipe.nutrition.calories > maxCalories) return false;
      if (search) {
        const haystack = [
          recipe.title,
          recipe.description,
          ...recipe.tags,
          ...recipe.ingredients.map((i) => i.name),
        ]
          .join(" ")
          .toLocaleLowerCase("ru");
        if (!haystack.includes(search)) return false;
      }
      return true;
    });

    return {
      total: items.length,
      items: items.map((recipe) => this.withCuisine(recipe)),
    };
  }

  findById(id: string) {
    const recipe = RECIPES.find((item) => item.id === id);
    return recipe ? this.withCuisine(recipe) : null;
  }

  getCuisines() {
    return CUISINES.map((cuisine: CuisineMeta) => ({
      ...cuisine,
      count: RECIPES.filter((recipe) => recipe.cuisineId === cuisine.id).length,
    }));
  }

  getCategories(): { id: RecipeCategory | "all"; name: string; count: number }[] {
    const labels: Record<string, string> = {
      breakfast: "Завтраки",
      lunch: "Обеды",
      dinner: "Ужины",
      dessert: "Десерты",
      snack: "Перекусы",
    };
    const used = new Set(RECIPES.map((recipe) => recipe.category));
    const categories: { id: RecipeCategory | "all"; name: string; count: number }[] = [
      { id: "all", name: "Все блюда", count: RECIPES.length },
    ];
    (Object.keys(labels) as RecipeCategory[]).forEach((category) => {
      if (!used.has(category)) return;
      categories.push({
        id: category,
        name: labels[category],
        count: RECIPES.filter((recipe) => recipe.category === category).length,
      });
    });
    return categories;
  }

  private withCuisine(recipe: Recipe) {
    const cuisine = CUISINES.find((item) => item.id === recipe.cuisineId);
    return {
      ...recipe,
      cuisineName: cuisine?.name ?? recipe.cuisineId,
      cuisineEmoji: cuisine?.emoji ?? "🍽️",
    };
  }
}
