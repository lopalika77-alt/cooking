import type { Cuisine } from "../types";

interface Props {
  cuisines: Cuisine[];
  activeCuisine: string;
  onSelectCuisine: (id: string) => void;
  onOpenDesserts: () => void;
  mobileOpen: boolean;
  onToggleMobile: () => void;
}

export function Sidebar({ cuisines, activeCuisine, onSelectCuisine, onOpenDesserts, mobileOpen, onToggleMobile }: Props) {
  return (
    <aside className="sidebar" aria-label="Виды блюд и кухни">
      <button className="sidebar-toggle" type="button" aria-expanded={mobileOpen} onClick={onToggleMobile}>
        🍽 Кухни мира
      </button>

      <div className={`side-panel cuisines${mobileOpen ? " open" : ""}`}>
        <h2 className="side-title">Кухни мира</h2>
        <ul className="cuisine-list">
          <li>
            <button
              className={`cuisine-item${activeCuisine === "all" ? " selected" : ""}`}
              type="button"
              onClick={() => onSelectCuisine("all")}
            >
              <span className="cuisine-emoji" aria-hidden="true">🌍</span>
              Все кухни
            </button>
          </li>
          {cuisines.map((cuisine) => (
            <li key={cuisine.id}>
              <button
                className={`cuisine-item${activeCuisine === cuisine.id ? " selected" : ""}`}
                type="button"
                onClick={() => onSelectCuisine(cuisine.id)}
              >
                <span className="cuisine-emoji" aria-hidden="true">{cuisine.emoji}</span>
                {cuisine.name}
                <span className="cuisine-count">{cuisine.count}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="dessert-panel">
        <span className="dessert-kicker">✨ Отдельная коллекция</span>
        <h3>Десерты</h3>
        <p>Тирамису, чизкейк, панкейки и блины — сладкое вдохновение для особого момента.</p>
        <button className="dessert-cta" type="button" onClick={onOpenDesserts}>
          Открыть десерты 🍰
        </button>
      </div>
    </aside>
  );
}
