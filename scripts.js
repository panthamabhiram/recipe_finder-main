document.addEventListener('DOMContentLoaded', function() {
  // DOM Elements
  const recipeContainer = document.getElementById('recipeContainer');
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');
  const sortSelect = document.getElementById('sortSelect');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const recipeModal = document.getElementById('recipeModal');
  const modalContent = document.getElementById('modalContent');
  const closeModal = document.querySelectorAll('.close-modal');
  const favoritesBtn = document.getElementById('favoritesBtn');
  const favoritesModal = document.getElementById('favoritesModal');
  const favoritesContainer = document.getElementById('favoritesContainer');
  const emptyFavorites = document.getElementById('emptyFavorites');
  const filterBtns = document.querySelectorAll('.chip, .filter-btn');

  // State
  let displayedRecipes = 6;
  let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
  let activeFilters = [];
  let activeCuisines = [];

  // Initialize
  renderRecipes(recipes.slice(0, displayedRecipes));

  // Global click to close modals when clicking overlay
  window.addEventListener('click', function(e) {
    if (e.target === recipeModal) recipeModal.style.display = 'none';
    if (e.target === favoritesModal) favoritesModal.style.display = 'none';
  });

  closeModal.forEach(btn => btn.addEventListener('click', () => {
    recipeModal.style.display = 'none';
    favoritesModal.style.display = 'none';
  }));

  searchBtn.addEventListener('click', handleSearch);
  searchInput.addEventListener('keypress', function(e) { if (e.key === 'Enter') handleSearch(); });

  sortSelect.addEventListener('change', function() { applyFiltersAndSort(); });

  loadMoreBtn.addEventListener('click', function() {
    displayedRecipes += 3;
    const recipesToShow = getFilteredRecipes().slice(0, displayedRecipes);
    renderRecipes(recipesToShow);
    if (displayedRecipes >= getFilteredRecipes().length) loadMoreBtn.style.display = 'none';
  });

  favoritesBtn.addEventListener('click', function() {
    renderFavorites();
    favoritesModal.style.display = 'block';
  });

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      this.classList.toggle('active');
      if (this.dataset.filter) {
        const f = this.dataset.filter;
        activeFilters = this.classList.contains('active')
          ? Array.from(new Set([...activeFilters, f]))
          : activeFilters.filter(x => x !== f);
      } else if (this.dataset.cuisine) {
        const c = this.dataset.cuisine;
        activeCuisines = this.classList.contains('active')
          ? Array.from(new Set([...activeCuisines, c]))
          : activeCuisines.filter(x => x !== c);
      }
      applyFiltersAndSort();
    });
  });

  // Functions
  function renderRecipes(recipesToRender) {
    if (recipesToRender.length === 0) {
      recipeContainer.innerHTML = '<p class="no-results">No recipes found. Try adjusting your search.</p>';
      loadMoreBtn.style.display = 'none';
      return;
    }

    recipeContainer.innerHTML = recipesToRender.map(recipe => `
      <div class="recipe-card" data-id="${recipe.id}">
        <img class="recipe-img" src="${recipe.image}" alt="${recipe.alt}">
        <div class="recipe-content">
          <h3 class="recipe-title">${recipe.title}</h3>
          <div class="recipe-meta">
            <span>${recipe.prepTime + recipe.cookTime} mins</span>
            <span>${recipe.servings} ${recipe.servings === 1 ? 'serving' : 'servings'}</span>
          </div>
          <div class="recipe-rating">
            <span class="stars">${'★'.repeat(Math.round(recipe.rating))}${'☆'.repeat(5 - Math.round(recipe.rating))}</span>
            <span class="score">${recipe.rating}</span>
          </div>
          <div class="tag-row">
            ${[...recipe.tags, recipe.cuisine].map(tag => `<span class="tag">${formatTag(tag)}</span>`).join('')}
          </div>
        </div>
      </div>
    `).join('');

    document.querySelectorAll('.recipe-card').forEach(card => {
      card.addEventListener('click', function() {
        const recipeId = parseInt(this.dataset.id);
        const recipe = recipes.find(r => r.id === recipeId);
        showRecipeModal(recipe);
      });
    });
  }

  function showRecipeModal(recipe) {
    modalContent.innerHTML = `
      <div class="recipe-details">
        <div class="detail-header">
          <img class="detail-img" src="${recipe.image}" alt="${recipe.alt}">
          <div>
            <h2 class="detail-title">${recipe.title}</h2>
            <div class="detail-meta">
              <span>${recipe.prepTime} mins prep</span>
              <span>${recipe.cookTime} mins cook</span>
              <span>${recipe.servings} ${recipe.servings === 1 ? 'serving' : 'servings'}</span>
              <span class="detail-rating">${(Math.round(recipe.rating * 10) / 10).toFixed(1)} ★</span>
            </div>
            <div class="cuisine-badge">${formatCuisine(recipe.cuisine)}</div>
            <div class="tag-row" style="margin-top:10px;">
              ${recipe.tags.map(t => `<span class='tag'>${formatTag(t)}</span>`).join('')}
            </div>
            <button id="toggleFavorite" class="favorite-btn ${favorites.includes(recipe.id) ? 'active' : ''}">
              ${favorites.includes(recipe.id) ? '★ Saved' : '☆ Save to favorites'}
            </button>
          </div>
        </div>
        <div class="detail-content">
          <div>
            <h3>Ingredients</h3>
            <ul class="ingredients-list">
              ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
            </ul>
          </div>
          <div>
            <h3>Instructions</h3>
            <ol class="instructions-list">
              ${recipe.instructions.map(step => `<li>${step}</li>`).join('')}
            </ol>
          </div>
        </div>
      </div>
    `;

    document.getElementById('toggleFavorite').addEventListener('click', function(e) {
      e.stopPropagation();
      toggleFavorite(recipe.id);
      this.classList.toggle('active');
      this.textContent = favorites.includes(recipe.id) ? '★ Saved' : '☆ Save to favorites';
    });

    recipeModal.style.display = 'block';
  }

  function renderFavorites() {
    if (favorites.length === 0) {
      emptyFavorites.style.display = 'block';
      favoritesContainer.innerHTML = '';
      return;
    }

    emptyFavorites.style.display = 'none';
    favoritesContainer.innerHTML = favorites.map(favId => {
      const recipe = recipes.find(r => r.id === favId);
      if (!recipe) return '';
      return `
        <div class="recipe-card" data-id="${recipe.id}">
          <img class="recipe-img" src="${recipe.image}" alt="${recipe.alt}">
          <div class="recipe-content">
            <h3 class="recipe-title">${recipe.title}</h3>
            <button class="remove-favorite" data-id="${recipe.id}">× Remove</button>
          </div>
        </div>
      `;
    }).join('');

    document.querySelectorAll('#favoritesContainer .recipe-card').forEach(card => {
      card.addEventListener('click', function(e) {
        if (e.target.classList.contains('remove-favorite')) return;
        const recipeId = parseInt(this.dataset.id);
        const recipe = recipes.find(r => r.id === recipeId);
        favoritesModal.style.display = 'none';
        showRecipeModal(recipe);
      });
    });

    document.querySelectorAll('.remove-favorite').forEach(btn => {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        const recipeId = parseInt(this.dataset.id);
        toggleFavorite(recipeId);
        renderFavorites();
      });
    });
  }

  function toggleFavorite(recipeId) {
    if (favorites.includes(recipeId)) {
      favorites = favorites.filter(id => id !== recipeId);
    } else {
      favorites.push(recipeId);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }

  function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    if (searchTerm === '') { applyFiltersAndSort(); return; }
    const results = recipes.filter(recipe =>
      recipe.title.toLowerCase().includes(searchTerm) ||
      recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm))
    );
    renderRecipes(results);
    loadMoreBtn.style.display = 'none';
  }

  function applyFiltersAndSort() {
    let filtered = getFilteredRecipes();
    switch (sortSelect.value) {
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating); break;
      case 'time':
        filtered.sort((a, b) => (a.prepTime + a.cookTime) - (b.prepTime + b.cookTime)); break;
      default:
        filtered.sort((a, b) => b.rating - a.rating);
    }
    displayedRecipes = 6;
    renderRecipes(filtered.slice(0, displayedRecipes));
    loadMoreBtn.style.display = filtered.length > 6 ? 'block' : 'none';
  }

  function getFilteredRecipes() {
    let filtered = [...recipes];
    const searchTerm = searchInput.value.toLowerCase().trim();
    if (searchTerm) {
      filtered = filtered.filter(recipe =>
        recipe.title.toLowerCase().includes(searchTerm) ||
        recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm))
      );
    }
    if (activeFilters.length > 0 || activeCuisines.length > 0) {
      filtered = filtered.filter(recipe => {
        const matchesFilters = activeFilters.length === 0 || activeFilters.some(f => recipe.tags.includes(f));
        const matchesCuisines = activeCuisines.length === 0 || activeCuisines.includes(recipe.cuisine);
        return matchesFilters && matchesCuisines;
      });
    }
    return filtered;
  }

  function formatCuisine(c) { return c.charAt(0).toUpperCase() + c.slice(1); }
  function formatTag(t) { return t.replace(/(^|\s)\w/g, s => s.toUpperCase()); }
});
