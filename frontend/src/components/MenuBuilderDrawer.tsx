import type { Recipe } from "../types";
import { Modal } from "./Modal";

export type MenuSlots = Record<string, string>;

interface Props {
  recipes: Recipe[];
  slots: MenuSlots;
  onSelectSlot: (slot: string, id: string) => void;
  onRemove: (id: string) => void;
  onClose: () => void;
}

const SLOT_LIST = [
  { id: "breakfast", label: "Завтрак" },
  { id: "lunch", label: "Обед" },
  { id: "snack", label: "Перекус" },
  { id: "dinner", label: "Ужин" },
  { id: "dessert", label: "Десерт" },
];

export function MenuBuilderDrawer({ recipes, slots, onSelectSlot, onRemove, onClose }: Props) {
  const selected = SLOT_LIST.map((slot) => recipes.find((recipe) => recipe.id === slots[slot.id])).filter(
    (recipe): recipe is Recipe => Boolean(recipe),
  );
  const total = selected.reduce(
    (acc, recipe) => ({
      calories: acc.calories + recipe.nutrition.calories,
      protein: acc.protein + recipe.nutrition.protein,
      fat: acc.fat + recipe.nutrition.fat,
      carbs: acc.carbs + recipe.nutrition.carbs,
    }),
    { calories: 0, protein: 0, fat: 0, carbs: 0 },
  );

  const usedElsewhere = (recipeId: string, slotId: string) =>
    Object.entries(slots).some(([key, value]) => value === recipeId && key !== slotId);

  return (
    <Modal title="Конструктор меню" variant="right" onClose={onClose}>
      <div className="drawer-head">
        <h2>Конструктор меню 🍽</h2>
        <button className="drawer-close" type="button" onClick={onClose} aria-label="Закрыть конструктор меню">
          ✕
        </button>
      </div>
      <div className="drawer-body">
        <p className="menu-note" style={{ marginTop: 0 }}>
          Соберите меню на день: выберите блюдо для каждого приёма пищи. Выбор хранится в браузере.
        </p>

        {SLOT_LIST.map((slot) => (
          <div className="menu-slot" key={slot.id}>
            <h4>
              <span>{slot.label}</span>
            </h4>
            <select
              aria-label={`Блюдо на ${slot.label.toLowerCase()}`}
              value={slots[slot.id] ?? ""}
              onChange={(event) => onSelectSlot(slot.id, event.target.value)}
            >
              <option value="">— не выбрано —</option>
              {recipes.map((recipe) => (
                <option
                  key={recipe.id}
                  value={recipe.id}
                  disabled={usedElsewhere(recipe.id, slot.id)}
                >
                  {recipe.title} · {recipe.nutrition.calories} ккал
                </option>
              ))}
            </select>
          </div>
        ))}

        {selected.length > 0 && (
          <>
            <div className="menu-summary" aria-label="Итоговое КБЖУ меню" role="group">
              <div className="kbju-chip kcal">
                <strong>{total.calories}</strong>
                <span>ккал</span>
              </div>
              <div className="kbju-chip">
                <strong>{total.protein} г</strong>
                <span>белки</span>
              </div>
              <div className="kbju-chip">
                <strong>{total.fat} г</strong>
                <span>жиры</span>
              </div>
              <div className="kbju-chip">
                <strong>{total.carbs} г</strong>
                <span>углеводы</span>
              </div>
            </div>
            <div style={{ marginTop: 18 }}>
              {selected.map((recipe) => (
                <div className="drawer-item" key={recipe.id}>
                  <img src={recipe.image} alt={recipe.title} />
                  <div>
                    <h4>{recipe.title}</h4>
                    <p>
                      {recipe.nutrition.calories} ккал · {recipe.nutrition.protein} б / {recipe.nutrition.fat} ж /{" "}
                      {recipe.nutrition.carbs} у
                    </p>
                  </div>
                  <button
                    className="mini-btn"
                    type="button"
                    aria-label={`Убрать ${recipe.title} из меню`}
                    onClick={() => onRemove(recipe.id)}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
        <p className="menu-note">Итоговое КБЖУ рассчитано на одну порцию каждого выбранного блюда.</p>
      </div>
    </Modal>
  );
}
