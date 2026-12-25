import { useState, type ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";

interface Props {
  children: ReactNode;
  search: string;
  onSearchChange: (value: string) => void;
  favoriteCount: number;
  menuCount: number;
  onHome: () => void;
  onOpenFavorites: () => void;
  onOpenMenu: () => void;
  onOpenDesserts: () => void;
}

export function SiteLayout({
  children,
  search,
  onSearchChange,
  favoriteCount,
  menuCount,
  onHome,
  onOpenFavorites,
  onOpenMenu,
  onOpenDesserts,
}: Props) {
  const [navOpen, setNavOpen] = useState(false);
  const closeNav = () => setNavOpen(false);
  const goHome = () => {
    onHome();
    closeNav();
  };

  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Flavoriz — главная" onClick={goHome}>
          FLA<span>VORIZ</span><i>.</i>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-label={navOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={navOpen}
          aria-controls="site-navigation"
          onClick={() => setNavOpen((value) => !value)}
        >
          <span />
          <span />
        </button>

        <nav id="site-navigation" className={`main-nav${navOpen ? " open" : ""}`} aria-label="Основная навигация">
          <NavLink end to="/" className={({ isActive }: { isActive: boolean }) => (isActive ? "active" : "")} onClick={goHome}>
            Главная
          </NavLink>
          <NavLink to="/about" className={({ isActive }: { isActive: boolean }) => (isActive ? "active" : "")} onClick={closeNav}>
            О нас
          </NavLink>
          <NavLink to="/contact" className={({ isActive }: { isActive: boolean }) => (isActive ? "active" : "")} onClick={closeNav}>
            Контакты
          </NavLink>
          <button type="button" onClick={() => { onOpenDesserts(); closeNav(); }}>
            Десерты
          </button>
          <button type="button" onClick={() => { onOpenMenu(); closeNav(); }}>
            Меню дня
          </button>
          <button type="button" onClick={() => { onOpenFavorites(); closeNav(); }}>
            Избранное
          </button>
        </nav>

        <div className="header-actions">
          <label className="search-box">
            <span className="sr-only">Поиск рецептов</span>
            <input
              type="search"
              placeholder="Найти рецепт..."
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
            />
            <span aria-hidden="true">⌕</span>
          </label>
          <button
            className="icon-btn"
            type="button"
            aria-label={`Избранное (${favoriteCount})`}
            onClick={onOpenFavorites}
          >
            ♥
            {favoriteCount > 0 && <span className="badge-count">{favoriteCount}</span>}
          </button>
          <button
            className="icon-btn"
            type="button"
            aria-label={`Конструктор меню (${menuCount})`}
            onClick={onOpenMenu}
          >
            🍽
            {menuCount > 0 && <span className="badge-count">{menuCount}</span>}
          </button>
        </div>
      </header>

      {children}

      <footer className="site-footer">
        <Link className="brand footer-brand" to="/" aria-label="Flavoriz — главная" onClick={goHome}>
          FLA<span>VORIZ</span><i>.</i>
        </Link>
        <p>Готовьте с удовольствием. Делитесь с любовью.</p>
        <div className="footer-links">
          <button type="button" onClick={onOpenMenu}>Конструктор меню</button>
          <button type="button" onClick={onOpenFavorites}>Избранное</button>
          <button type="button" onClick={onOpenDesserts}>Десерты</button>
          <NavLink to="/about">О проекте</NavLink>
          <NavLink to="/contact">Контакты</NavLink>
        </div>
        <span className="copyright">© 2025 Flavoriz</span>
      </footer>
    </>
  );
}