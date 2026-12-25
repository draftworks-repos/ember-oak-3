import type {
  DietType,
  GalleryCategory,
  GalleryItem,
  MenuCategory,
  MenuItem,
  RecipeDifficulty,
  RecipeItem,
  SpiceLevel,
} from '../data/catalog';

export type MenuSortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';
export type RecipeTimeBucket = 'all' | 'under-30' | '30-45' | 'over-45';

export interface MenuFilterState {
  search: string;
  categories: MenuCategory[];
  diet: 'all' | DietType;
  spiceLevels: SpiceLevel[];
  maxPrice: number;
  sort: MenuSortOption;
}

export interface RecipeFilterState {
  search: string;
  diet: 'all' | DietType;
  timeBucket: RecipeTimeBucket;
  difficulties: RecipeDifficulty[];
}

export const MENU_PRICE_MIN = 150;
export const MENU_PRICE_MAX = 1000;

export const DEFAULT_MENU_FILTERS: MenuFilterState = {
  search: '',
  categories: [],
  diet: 'all',
  spiceLevels: [],
  maxPrice: MENU_PRICE_MAX,
  sort: 'featured',
};

export const DEFAULT_RECIPE_FILTERS: RecipeFilterState = {
  search: '',
  diet: 'all',
  timeBucket: 'all',
  difficulties: [],
};

export function toggleArrayValue<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

export function filterAndSortMenu(items: MenuItem[], state: MenuFilterState): MenuItem[] {
  const query = state.search.trim().toLowerCase();

  const filtered = items.filter((item) => {
    if (query) {
      const hay = `${item.name} ${item.description} ${item.category} ${item.spice}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    if (state.categories.length > 0 && !state.categories.includes(item.category)) {
      return false;
    }
    if (state.diet !== 'all' && item.diet !== state.diet) {
      return false;
    }
    if (state.spiceLevels.length > 0 && !state.spiceLevels.includes(item.spice)) {
      return false;
    }
    if (item.price > state.maxPrice) {
      return false;
    }
    return true;
  });

  const sorted = [...filtered];
  switch (state.sort) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => Number(Boolean(b.signature)) - Number(Boolean(a.signature)));
      break;
  }

  return sorted;
}

export function countActiveMenuFilters(state: MenuFilterState): number {
  let count = 0;
  if (state.categories.length > 0) count += state.categories.length;
  if (state.diet !== 'all') count += 1;
  if (state.spiceLevels.length > 0) count += state.spiceLevels.length;
  if (state.maxPrice < MENU_PRICE_MAX) count += 1;
  if (state.sort !== 'featured') count += 1;
  return count;
}

export function filterRecipes(items: RecipeItem[], state: RecipeFilterState): RecipeItem[] {
  const query = state.search.trim().toLowerCase();

  return items.filter((recipe) => {
    if (query) {
      const hay = `${recipe.title} ${recipe.shortTitle} ${recipe.excerpt} ${recipe.description} ${recipe.ingredients.join(' ')}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    if (state.diet !== 'all' && recipe.diet !== state.diet) {
      return false;
    }
    if (state.difficulties.length > 0 && !state.difficulties.includes(recipe.difficulty)) {
      return false;
    }
    if (state.timeBucket === 'under-30' && recipe.cookTimeMinutes >= 30) {
      return false;
    }
    if (
      state.timeBucket === '30-45' &&
      (recipe.cookTimeMinutes < 30 || recipe.cookTimeMinutes > 45)
    ) {
      return false;
    }
    if (state.timeBucket === 'over-45' && recipe.cookTimeMinutes <= 45) {
      return false;
    }
    return true;
  });
}

export function countActiveRecipeFilters(state: RecipeFilterState): number {
  let count = 0;
  if (state.diet !== 'all') count += 1;
  if (state.timeBucket !== 'all') count += 1;
  if (state.difficulties.length > 0) count += state.difficulties.length;
  return count;
}

export function filterGallery(
  items: GalleryItem[],
  category: 'All' | GalleryCategory
): GalleryItem[] {
  if (category === 'All') return items;
  return items.filter((item) => item.category === category);
}
