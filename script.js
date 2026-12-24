const filterButtons = document.querySelectorAll(".filter-chip");
const recipeCards = document.querySelectorAll(".recipe-card");
const searchInput = document.querySelector("#recipe-search");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");

let activeFilter = "all";

function updateRecipes() {
  const query = searchInput.value.trim().toLocaleLowerCase("ru");
  let visibleCount = 0;

  recipeCards.forEach((card) => {
    const categoryMatches = activeFilter === "all" || card.dataset.category === activeFilter;
    const searchMatches = !query || card.dataset.search.toLocaleLowerCase("ru").includes(query) || card.querySelector("h3").textContent.toLocaleLowerCase("ru").includes(query);
    const visible = categoryMatches && searchMatches;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  resultCount.textContent = `${visibleCount} ${getRecipeWord(visibleCount)}`;
  emptyState.hidden = visibleCount > 0;
}

function getRecipeWord(count) {
  const lastDigit = count % 10;
  const lastTwoDigits = count % 100;
  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return "рецептов";
  if (lastDigit === 1) return "рецепт";
  if (lastDigit >= 2 && lastDigit <= 4) return "рецепта";
  return "рецептов";
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("selected", item === button));
    updateRecipes();
  });
});

searchInput.addEventListener("input", updateRecipes);

document.querySelectorAll(".favorite-button").forEach((button) => {
  button.addEventListener("click", () => {
    const isFavorite = button.getAttribute("aria-pressed") === "true";
    button.setAttribute("aria-pressed", String(!isFavorite));
    button.textContent = isFavorite ? "♡" : "♥";
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  mainNav.classList.toggle("open", !isExpanded);
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    mainNav.classList.remove("open");
  });
});

document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const message = document.querySelector("#form-message");
  message.textContent = "Готово! Скоро пришлем вам порцию вдохновения.";
  event.currentTarget.reset();
});