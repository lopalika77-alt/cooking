import type { Category, Cuisine, Recipe, RecipesResponse } from "./types";
import { FALLBACK_CATEGORIES, FALLBACK_CUISINES, FALLBACK_RECIPES } from "./data/seed";

const API_URL = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") ?? "";

async function request<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, { signal });
  if (!response.ok) throw new Error(`API ${response.status}`);
  return (await response.json()) as T;
}

export interface RecipeFilters {
  cuisine?: string;
  category?: string;
  search?: string;
  maxCalories?: number;
  dessert?: boolean;
}

export async function fetchRecipes(filters: RecipeFilters = {}, signal?: AbortSignal): Promise<RecipesResponse> {
  const params = new URLSearchParams();
  if (filters.cuisine) params.set("cuisine", filters.cuisine);
  if (filters.category) params.set("category", filters.category);
  if (filters.search) params.set("search", filters.search);
  if (filters.maxCalories) params.set("maxCalories", String(filters.maxCalories));
  if (filters.dessert) params.set("dessert", "true");
  const query = params.toString();
  try {
    return await request<RecipesResponse>(`/api/recipes${query ? `?${query}` : ""}`, signal);
  } catch {
    return filterFallback(filters);
  }
}

export async function fetchRecipe(id: string, signal?: AbortSignal): Promise<Recipe | null> {
  try {
    return await request<Recipe>(`/api/recipes/${encodeURIComponent(id)}`, signal);
  } catch {
    return FALLBACK_RECIPES.find((recipe) => recipe.id === id) ?? null;
  }
}

export async function fetchCuisines(signal?: AbortSignal): Promise<Cuisine[]> {
  try {
    const data = await request<{ items: Cuisine[] }>("/api/cuisines", signal);
    return data.items;
  } catch {
    return FALLBACK_CUISINES;
  }
}

export async function fetchCategories(signal?: AbortSignal): Promise<Category[]> {
  try {
    const data = await request<{ items: Category[] }>("/api/categories", signal);
    return data.items;
  } catch {
    return FALLBACK_CATEGORIES;
  }
}

function filterFallback(filters: RecipeFilters): RecipesResponse {
  const search = (filters.search ?? "").trim().toLocaleLowerCase("ru");
  const items = FALLBACK_RECIPES.filter((recipe) => {
    if (filters.cuisine && recipe.cuisineId !== filters.cuisine) return false;
    if (filters.category && recipe.category !== filters.category) return false;
    if (filters.dessert && recipe.category !== "dessert") return false;
    if (filters.maxCalories && recipe.nutrition.calories > filters.maxCalories) return false;
    if (search) {
      const haystack = [recipe.title, recipe.description, ...recipe.tags, ...recipe.ingredients.map((i) => i.name)]
        .join(" ")
        .toLocaleLowerCase("ru");
      if (!haystack.includes(search)) return false;
    }
    return true;
  });
  return { total: items.length, items };
}
