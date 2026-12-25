import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS, RECIPES, GALLERY_ITEMS } from '../data/catalog';
import {
  DEFAULT_MENU_FILTERS,
  DEFAULT_RECIPE_FILTERS,
  countActiveMenuFilters,
  countActiveRecipeFilters,
  filterAndSortMenu,
  filterGallery,
  filterRecipes,
  toggleArrayValue,
} from './filters';

test('toggleArrayValue adds and removes values immutably', () => {
  const a = toggleArrayValue(['Starters'], 'Mains');
  assert.deepEqual(a, ['Starters', 'Mains']);
  const b = toggleArrayValue(a, 'Starters');
  assert.deepEqual(b, ['Mains']);
});

test('catalog contains all 18 menu dishes and 6 recipes', () => {
  assert.equal(MENU_ITEMS.length, 18);
  assert.equal(RECIPES.length, 6);
  assert.equal(MENU_ITEMS.filter((m) => m.signature).length, 8);
});

test('filterAndSortMenu filters by diet, category, spice, max price and sorts', () => {
  const vegStarters = filterAndSortMenu(MENU_ITEMS, {
    ...DEFAULT_MENU_FILTERS,
    diet: 'veg',
    categories: ['Starters'],
  });
  assert.ok(vegStarters.length >= 2);
  assert.ok(vegStarters.every((i) => i.diet === 'veg' && i.category === 'Starters'));

  const spicyOnly = filterAndSortMenu(MENU_ITEMS, {
    ...DEFAULT_MENU_FILTERS,
    spiceLevels: ['Spicy'],
    sort: 'price-asc',
  });
  assert.ok(spicyOnly.length > 0);
  for (let i = 1; i < spicyOnly.length; i++) {
    assert.ok(spicyOnly[i].price >= spicyOnly[i - 1].price);
  }

  const searchPaneer = filterAndSortMenu(MENU_ITEMS, {
    ...DEFAULT_MENU_FILTERS,
    search: 'paneer',
  });
  assert.equal(searchPaneer.length, 1);
  assert.equal(searchPaneer[0].slug, 'smoked-paneer-delight');
});

test('countActiveMenuFilters counts every non-default filter selection', () => {
  assert.equal(countActiveMenuFilters(DEFAULT_MENU_FILTERS), 0);
  assert.equal(
    countActiveMenuFilters({
      ...DEFAULT_MENU_FILTERS,
      categories: ['Starters', 'Mains'],
      diet: 'veg',
      spiceLevels: ['Medium'],
      maxPrice: 600,
      sort: 'price-asc',
    }),
    6
  );
});

test('filterRecipes handles diet, time buckets, difficulty, and search', () => {
  const easyVeg = filterRecipes(RECIPES, {
    ...DEFAULT_RECIPE_FILTERS,
    diet: 'veg',
    difficulties: ['Easy'],
  });
  assert.ok(easyVeg.length >= 2);
  assert.ok(easyVeg.every((r) => r.diet === 'veg' && r.difficulty === 'Easy'));

  const quick = filterRecipes(RECIPES, {
    ...DEFAULT_RECIPE_FILTERS,
    timeBucket: 'under-30',
  });
  assert.ok(quick.every((r) => r.cookTimeMinutes < 30));

  assert.equal(
    countActiveRecipeFilters({
      ...DEFAULT_RECIPE_FILTERS,
      diet: 'non-veg',
      timeBucket: '30-45',
      difficulties: ['Medium', 'Hard'],
    }),
    4
  );
});

test('filterGallery filters accurately by category', () => {
  const all = filterGallery(GALLERY_ITEMS, 'All');
  assert.equal(all.length, GALLERY_ITEMS.length);
  const interior = filterGallery(GALLERY_ITEMS, 'Interior');
  assert.ok(interior.length >= 3);
  assert.ok(interior.every((g) => g.category === 'Interior'));
});
