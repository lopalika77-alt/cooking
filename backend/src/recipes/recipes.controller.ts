import { Controller, Get, NotFoundException, Param, Query } from "@nestjs/common";
import { RecipesService } from "./recipes.service";

@Controller("api")
export class RecipesController {
  constructor(private readonly recipesService: RecipesService) {}

  @Get("health")
  health() {
    return { status: "ok", service: "flavoriz-api" };
  }

  @Get("cuisines")
  cuisines() {
    return { items: this.recipesService.getCuisines() };
  }

  @Get("categories")
  categories() {
    return { items: this.recipesService.getCategories() };
  }

  @Get("recipes")
  recipes(
    @Query("cuisine") cuisine?: string,
    @Query("category") category?: string,
    @Query("search") search?: string,
    @Query("maxCalories") maxCalories?: string,
    @Query("dessert") dessert?: string,
  ) {
    return this.recipesService.findAll({ cuisine, category, search, maxCalories, dessert });
  }

  @Get("recipes/:id")
  recipe(@Param("id") id: string) {
    const recipe = this.recipesService.findById(id);
    if (!recipe) throw new NotFoundException(`Рецепт "${id}" не найден`);
    return recipe;
  }
}
