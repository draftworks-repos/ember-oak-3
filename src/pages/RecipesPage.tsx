import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Clock, Search, Users } from 'lucide-react';
import { AssetImage } from '../components/AssetImage';
import { DietMark } from '../components/DietMark';
import { PageBanner } from '../components/PageBanner';
import { Reveal } from '../components/Reveal';
import {
  ActiveFilterChips,
  MobileFilterButton,
  MobileFilterDrawer,
  MultiSelectDropdown,
  type ActiveChip,
} from '../components/FilterControls';
import {
  RECIPE_DIFFICULTIES,
  RECIPES,
  type DietType,
  type RecipeDifficulty,
} from '../data/catalog';
import {
  DEFAULT_RECIPE_FILTERS,
  countActiveRecipeFilters,
  filterRecipes,
  toggleArrayValue,
  type RecipeFilterState,
  type RecipeTimeBucket,
} from '../utils/filters';

const TIME_OPTIONS: { value: RecipeTimeBucket; label: string }[] = [
  { value: 'all', label: 'Any Time' },
  { value: 'under-30', label: 'Under 30 mins' },
  { value: '30-45', label: '30 – 45 mins' },
  { value: 'over-45', label: 'Over 45 mins' },
];

export function RecipesPage() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState<RecipeFilterState>({
    ...DEFAULT_RECIPE_FILTERS,
    search: searchParams.get('q') ?? '',
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) {
      setFilters((prev) => ({ ...prev, search: q }));
    }
  }, [searchParams]);

  const filteredRecipes = useMemo(() => filterRecipes(RECIPES, filters), [filters]);
  const activeCount = useMemo(() => countActiveRecipeFilters(filters), [filters]);

  const clearAll = () => setFilters(DEFAULT_RECIPE_FILTERS);

  const chips: ActiveChip[] = [];
  if (filters.search.trim()) {
    chips.push({
      id: 'search',
      label: `Search: ${filters.search.trim()}`,
      onRemove: () => setFilters((prev) => ({ ...prev, search: '' })),
    });
  }
  if (filters.diet !== 'all') {
    chips.push({
      id: 'diet',
      label: filters.diet === 'veg' ? 'Veg only' : 'Non-Veg only',
      onRemove: () => setFilters((prev) => ({ ...prev, diet: 'all' })),
    });
  }
  if (filters.timeBucket !== 'all') {
    const label = TIME_OPTIONS.find((t) => t.value === filters.timeBucket)?.label ?? '';
    chips.push({
      id: 'time',
      label,
      onRemove: () => setFilters((prev) => ({ ...prev, timeBucket: 'all' })),
    });
  }
  for (const diff of filters.difficulties) {
    chips.push({
      id: `diff-${diff}`,
      label: `Difficulty: ${diff}`,
      onRemove: () =>
        setFilters((prev) => ({
          ...prev,
          difficulties: prev.difficulties.filter((d) => d !== diff),
        })),
    });
  }

  return (
    <div className="bg-[#0D0B09] text-[#F4F0EA] min-h-screen">
      <PageBanner
        asset="banner_recipes"
        alt="Fresh kitchen produce, herbs, and ingredients for recipes"
        title="Kitchen Recipes"
        scriptSubline="From Our Kitchen to Yours."
        description="Step-by-step versions of six favorites prepared daily at Ember & Oak, written for home cooks."
      />

      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="flex flex-col gap-4 border-b border-[#F4F0EA]/12 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A9A098]"
                aria-hidden="true"
              />
              <label htmlFor="recipes-search" className="sr-only">
                Search recipes
              </label>
              <input
                id="recipes-search"
                type="search"
                value={filters.search}
                onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
                placeholder="Search recipes or ingredients..."
                className="min-h-[44px] w-full border border-[#F4F0EA]/20 bg-[#171411] pl-10 pr-4 text-sm text-[#F4F0EA] placeholder:text-[#A9A098] focus:border-[#EBDCC0] focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4">
              <MobileFilterButton
                activeCount={activeCount}
                onClick={() => setDrawerOpen(true)}
              />
              <p className="text-xs sm:text-sm text-[#A9A098] tabular-nums whitespace-nowrap">
                {filteredRecipes.length} {filteredRecipes.length === 1 ? 'recipe' : 'recipes'}
              </p>
            </div>
          </div>

          {/* Desktop Filters */}
          <div className="hidden lg:flex flex-wrap items-center gap-3 pt-1">
            <div className="inline-flex border border-[#F4F0EA]/20 bg-[#171411]">
              {(
                [
                  { value: 'all', label: 'All Diets' },
                  { value: 'veg', label: 'Veg' },
                  { value: 'non-veg', label: 'Non-Veg' },
                ] as { value: 'all' | DietType; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, diet: opt.value }))}
                  className={`min-h-[42px] px-4 font-heading text-xs transition-colors whitespace-nowrap ${
                    filters.diet === opt.value
                      ? 'bg-[#EBDCC0] text-[#0D0B09] font-medium'
                      : 'text-[#F4F0EA] hover:text-[#EBDCC0]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="desktop-recipe-time" className="text-xs text-[#A9A098]">
                Cook time
              </label>
              <select
                id="desktop-recipe-time"
                value={filters.timeBucket}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    timeBucket: e.target.value as RecipeTimeBucket,
                  }))
                }
                className="min-h-[44px] border border-[#F4F0EA]/20 bg-[#171411] px-3 pr-7 font-heading text-xs text-[#F4F0EA] focus:border-[#EBDCC0] focus:outline-none"
              >
                {TIME_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <MultiSelectDropdown<RecipeDifficulty>
              label="Difficulty"
              options={RECIPE_DIFFICULTIES}
              selected={filters.difficulties}
              onToggle={(val) =>
                setFilters((prev) => ({
                  ...prev,
                  difficulties: toggleArrayValue(prev.difficulties, val),
                }))
              }
            />
          </div>

          <ActiveFilterChips chips={chips} onClearAll={clearAll} />
        </div>

        {filteredRecipes.length === 0 ? (
          <div className="my-16 border border-[#F4F0EA]/12 bg-[#171411] px-6 py-16 text-center">
            <h2 className="font-heading text-xl font-light text-[#F4F0EA]">
              No recipes match your filters
            </h2>
            <p className="mt-2 text-sm text-[#A9A098]">
              Clear a filter or broaden your search to see all six kitchen recipes.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center bg-[#EBDCC0] px-6 font-heading text-xs font-semibold uppercase tracking-[0.06em] text-[#0D0B09] hover:bg-[#F4F0EA] transition-colors"
            >
              Show all recipes
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredRecipes.map((rec, idx) => (
              <Reveal key={rec.id} delayMs={(idx % 3) * 80} className="h-full">
                <Link
                  to={`/recipes/${rec.slug}`}
                  className="group flex h-full flex-col bg-[#171411] border border-[#F4F0EA]/10 hover:border-[#EBDCC0]/45 transition-colors"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#0D0B09]">
                    <AssetImage
                      name={rec.asset}
                      alt={rec.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#A9A098]">
                      <span>{rec.difficulty}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {rec.cookTimeLabel}
                      </span>
                      <div className="ml-auto">
                        <DietMark diet={rec.diet} />
                      </div>
                    </div>

                    <h2 className="mt-3 font-heading text-lg font-medium text-[#F4F0EA] group-hover:text-[#EBDCC0] transition-colors">
                      {rec.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A9A098]">
                      {rec.excerpt}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#F4F0EA]/10 pt-4 text-xs text-[#A9A098]">
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        Serves {rec.servings}
                      </span>
                      <span className="inline-flex items-center gap-1 font-heading text-xs text-[#EBDCC0]">
                        <span>View Recipe</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <MobileFilterDrawer
        id="recipes-filters-drawer"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onClearAll={clearAll}
        resultCount={filteredRecipes.length}
        title="Filter Recipes"
      >
        <div>
          <h3 className="font-heading text-xs uppercase tracking-[0.08em] text-[#EBDCC0] mb-3">
            Diet
          </h3>
          <div className="grid grid-cols-3 border border-[#F4F0EA]/20 bg-[#171411]">
            {(
              [
                { value: 'all', label: 'All' },
                { value: 'veg', label: 'Veg' },
                { value: 'non-veg', label: 'Non-Veg' },
              ] as { value: 'all' | DietType; label: string }[]
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, diet: opt.value }))}
                className={`min-h-[44px] font-heading text-xs transition-colors ${
                  filters.diet === opt.value
                    ? 'bg-[#EBDCC0] text-[#0D0B09] font-semibold'
                    : 'text-[#F4F0EA]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="mobile-recipe-time"
            className="block font-heading text-xs uppercase tracking-[0.08em] text-[#EBDCC0] mb-3"
          >
            Cooking Time
          </label>
          <select
            id="mobile-recipe-time"
            value={filters.timeBucket}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                timeBucket: e.target.value as RecipeTimeBucket,
              }))
            }
            className="min-h-[46px] w-full border border-[#F4F0EA]/20 bg-[#171411] px-4 font-heading text-sm text-[#F4F0EA]"
          >
            {TIME_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <h3 className="font-heading text-xs uppercase tracking-[0.08em] text-[#EBDCC0] mb-3">
            Difficulty
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {RECIPE_DIFFICULTIES.map((diff) => {
              const active = filters.difficulties.includes(diff);
              return (
                <button
                  key={diff}
                  type="button"
                  onClick={() =>
                    setFilters((prev) => ({
                      ...prev,
                      difficulties: toggleArrayValue(prev.difficulties, diff),
                    }))
                  }
                  className={`min-h-[44px] border font-heading text-xs transition-colors ${
                    active
                      ? 'border-[#EBDCC0] bg-[#EBDCC0] text-[#0D0B09] font-semibold'
                      : 'border-[#F4F0EA]/20 bg-[#171411] text-[#F4F0EA]'
                  }`}
                >
                  {diff}
                </button>
              );
            })}
          </div>
        </div>
      </MobileFilterDrawer>
    </div>
  );
}
