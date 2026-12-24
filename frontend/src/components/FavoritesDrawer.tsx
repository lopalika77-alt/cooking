import type { Recipe } from "../types";
import { Modal } from "./Modal";

interface Props {
  recipes: Recipe[];
  onRemove: (id: string) => void;
  onOpen: (recipe: Recipe) => void;
  onClose: () => void;
}

export function FavoritesDrawer({ recipes, onRemove, onOpen, onClose }: Props) {
  return (
    <Modal title="Избранное" variant="right" onClose={onClose}>
      <div className="drawer-head">
        <h2>Избранное ♥</h2>
        <button className="drawer-close" type="button" onClick={onClose} aria-label="Закрыть избранное">
          ✕
        </button>
      </div>
      <div className="drawer-body">
        {recipes.length === 0 ? (
          <p className="drawer-empty">
            Пока пусто. Нажмите на сердечко у рецепта, чтобы сохранить его сюда. Избранное хранится в вашем браузере.
          </p>
        ) : (
          recipes.map((recipe) => (
            <div className="drawer-item" key={recipe.id}>
              <img src={recipe.image} alt={recipe.title} />
              <div>
                <h4>{recipe.title}</h4>
                <p>
                  {recipe.nutrition.calories} ккал · {recipe.cookTimeMinutes} мин
                </p>
                <button
                  className="text-link"
                  type="button"
                  style={{ border: 0, background: "none", cursor: "pointer", padding: 0, fontSize: 11, fontWeight: 700, color: "var(--orange-dark)", marginTop: 4 }}
                  onClick={() => onOpen(recipe)}
                >
                  Открыть рецепт ↗
                </button>
              </div>
              <button className="mini-btn" type="button" aria-label={`Убрать ${recipe.title} из избранного`} onClick={() => onRemove(recipe.id)}>
                ✕
              </button>
            </div>
          ))
        )}
      </div>
    </Modal>
  );
}
