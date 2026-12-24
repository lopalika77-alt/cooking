export type RecipeCategory = "breakfast" | "lunch" | "dinner" | "dessert" | "snack";

export interface RecipeIngredient {
  name: string;
  amount: number;
  unit: string;
}

export interface RecipeStep {
  title: string;
  text: string;
  minutes?: number;
}

export interface Nutrition {
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
}

export interface Recipe {
  id: string;
  title: string;
  cuisineId: string;
  cuisineName: string;
  cuisineEmoji: string;
  category: RecipeCategory;
  image: string;
  description: string;
  cookTimeMinutes: number;
  servings: number;
  rating: number;
  reviews: number;
  diet: string[];
  tags: string[];
  nutrition: Nutrition;
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
}

export interface Cuisine {
  id: string;
  name: string;
  emoji: string;
  count: number;
}

export interface Category {
  id: RecipeCategory | "all";
  name: string;
  count: number;
}

export interface RecipesResponse {
  total: number;
  items: Recipe[];
}
