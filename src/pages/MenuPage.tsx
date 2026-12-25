import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Search } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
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
  MENU_CATEGORIES,
  MENU_ITEMS,
  SPICE_LEVELS,
  type DietType,
  type MenuCategory,
  type SpiceLevel,
} from '../data/catalog';
import { buildDishWhatsAppUrl, formatPrice } from '../data/config';
import {
  DEFAULT_MENU_FILTERS,
  MENU_PRICE_MAX,
  MENU_PRICE_MIN,
  countActiveMenuFilters,
  filterAndSortMenu,
  toggleArrayValue,
  type MenuFilterState,
  type MenuSortOption,
} from '../utils/filters';

export function MenuPage() {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') ?? '';

  const [filters, setFilters] = useState<MenuFilterState>({
    ...DEFAULT_MENU_FILTERS,
    search: initialSearch,
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const q = searchParams.get('search');
    if (q !== null) {
      setFilters((prev) => ({ ...prev, search: q }));
    }
  }, [searchParams]);

  const filteredItems = useMemo(() => filterAndSortMenu(MENU_ITEMS, filters), [filters]);
  const activeCount = useMemo(() => countActiveMenuFilters(filters), [filters]);

  const clearAll = () => {
    setFilters(DEFAULT_MENU_FILTERS);
  };

  const chips: ActiveChip[] = [];
  if (filters.search.trim()) {
    chips.push({
      id: 'search',
      label: `Search: ${filters.search.trim()}`,
      onRemove: () => setFilters((prev) => ({ ...prev, search: '' })),
    });
  }
  for (const cat of filters.categories) {
    chips.push({
      id: `cat-${cat}`,
      label: cat,
      onRemove: () =>
        setFilters((prev) => ({ ...prev, categories: prev.categories.filter((c) => c !== cat) })),
    });
  }
  if (filters.diet !== 'all') {
    chips.push({
      id: 'diet',
      label: filters.diet === 'veg' ? 'Veg only' : 'Non-Veg only',
      onRemove: () => setFilters((prev) => ({ ...prev, diet: 'all' })),
    });
  }
  for (const spice of filters.spiceLevels) {
    chips.push({
      id: `spice-${spice}`,
      label: `Spice: ${spice}`,
      onRemove: () =>
        setFilters((prev) => ({
          ...prev,
          spiceLevels: prev.spiceLevels.filter((s) => s !== spice),
        })),
    });
  }
  if (filters.maxPrice < MENU_PRICE_MAX) {
    chips.push({
      id: 'price',
      label: `Up to ${formatPrice(filters.maxPrice)}`,
      onRemove: () => setFilters((prev) => ({ ...prev, maxPrice: MENU_PRICE_MAX })),
    });
  }
  if (filters.sort !== 'featured') {
    const sortLabels: Record<MenuSortOption, string> = {
      featured: 'Featured',
      'price-asc': 'Price: Low to High',
      'price-desc': 'Price: High to Low',
      'name-asc': 'Name: A–Z',
    };
    chips.push({
      id: 'sort',
      label: sortLabels[filters.sort],
      onRemove: () => setFilters((prev) => ({ ...prev, sort: 'featured' })),
    });
  }

  return (
    <div className="bg-[#0D0B09] text-[#F4F0EA] min-h-screen">
      <PageBanner
        asset="banner_menu"
        alt="Freshly cooked dishes and spices prepared at Ember & Oak"
        title="Our Menu"
        scriptSubline="Bold Flavors, Crafted Daily."
        description="Explore wood-fired mains, smoky starters, sourdough pizzas, crisp salads, desserts, and house drinks. Order any dish directly on WhatsApp."
      />

      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        {/* Search & Filter Toolbar */}
        <div className="flex flex-col gap-4 border-b border-[#F4F0EA]/12 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A9A098]"
                aria-hidden="true"
              />
              <label htmlFor="menu-search" className="sr-only">
                Search menu dishes
              </label>
              <input
                id="menu-search"
                type="search"
                value={filters.search}
                onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
                placeholder="Search dishes, ingredients, or categories..."
                className="min-h-[44px] w-full border border-[#F4F0EA]/20 bg-[#171411] pl-10 pr-4 text-sm text-[#F4F0EA] placeholder:text-[#A9A098] focus:border-[#EBDCC0] focus:outline-none"
              />
            </div>

            {/* Mobile & tablet: ONLY one Filters button with active count badge */}
            <div className="flex items-center justify-between sm:justify-end gap-4">
              <MobileFilterButton
                activeCount={activeCount}
                onClick={() => setDrawerOpen(true)}
              />
              <p className="text-xs sm:text-sm text-[#A9A098] tabular-nums whitespace-nowrap">
                {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
              </p>
            </div>
          </div>

          {/* Desktop (1024px+): all filters visible in one bar */}
          <div className="hidden lg:flex flex-wrap items-center gap-3 pt-1">
            <MultiSelectDropdown<MenuCategory>
              label="Category"
              options={MENU_CATEGORIES}
              selected={filters.categories}
              onToggle={(val) =>
                setFilters((prev) => ({
                  ...prev,
                  categories: toggleArrayValue(prev.categories, val),
                }))
              }
            />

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
                  className={`min-h-[42px] px-4 font-heading text-xs tracking-[0.03em] transition-colors whitespace-nowrap ${
                    filters.diet === opt.value
                      ? 'bg-[#EBDCC0] text-[#0D0B09] font-medium'
                      : 'text-[#F4F0EA] hover:text-[#EBDCC0]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <MultiSelectDropdown<SpiceLevel>
              label="Spice Level"
              options={SPICE_LEVELS}
              selected={filters.spiceLevels}
              onToggle={(val) =>
                setFilters((prev) => ({
                  ...prev,
                  spiceLevels: toggleArrayValue(prev.spiceLevels, val),
                }))
              }
            />

            <div className="flex min-h-[44px] items-center gap-3 border border-[#F4F0EA]/20 bg-[#171411] px-4 py-2">
              <label
                htmlFor="desktop-price-range"
                className="font-heading text-xs text-[#A9A098] whitespace-nowrap"
              >
                Max price:
              </label>
              <input
                id="desktop-price-range"
                type="range"
                min={MENU_PRICE_MIN}
                max={MENU_PRICE_MAX}
                step={20}
                value={filters.maxPrice}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))
                }
                className="w-24 accent-[#EBDCC0]"
              />
              <span className="font-heading text-xs text-[#F4F0EA] tabular-nums min-w-[44px]">
                {formatPrice(filters.maxPrice)}
              </span>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <label htmlFor="desktop-menu-sort" className="text-xs text-[#A9A098]">
                Sort
              </label>
              <select
                id="desktop-menu-sort"
                value={filters.sort}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    sort: e.target.value as MenuSortOption,
                  }))
                }
                className="min-h-[44px] border border-[#F4F0EA]/20 bg-[#171411] px-3 pr-7 font-heading text-xs text-[#F4F0EA] focus:border-[#EBDCC0] focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A–Z</option>
              </select>
            </div>
          </div>

          <ActiveFilterChips chips={chips} onClearAll={clearAll} />
        </div>

        {/* Dishes Grid */}
        {filteredItems.length === 0 ? (
          <div className="my-16 border border-[#F4F0EA]/12 bg-[#171411] px-6 py-16 text-center">
            <h2 className="font-heading text-xl font-light text-[#F4F0EA]">
              No dishes match your filters
            </h2>
            <p className="mt-2 text-sm text-[#A9A098] max-w-md mx-auto">
              Try adjusting your search term, spice level, or maximum price to explore
              our full selection.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center bg-[#EBDCC0] px-6 font-heading text-xs font-semibold uppercase tracking-[0.06em] text-[#0D0B09] hover:bg-[#F4F0EA] transition-colors"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredItems.map((dish, idx) => (
              <Reveal key={dish.id} delayMs={(idx % 3) * 80} className="h-full">
                <article className="flex h-full flex-col bg-[#171411] border border-[#F4F0EA]/10">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D0B09]">
                    <AssetImage
                      name={dish.asset}
                      alt={dish.name}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#A9A098]">
                      <span>{dish.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{dish.spice}</span>
                      <div className="ml-auto">
                        <DietMark diet={dish.diet} />
                      </div>
                    </div>

                    <div className="mt-3 flex items-baseline justify-between gap-4">
                      <h2 className="font-heading text-base sm:text-lg font-medium text-[#F4F0EA] leading-snug">
                        {dish.name}
                      </h2>
                      <span className="font-heading text-base font-medium text-[#EBDCC0] tabular-nums whitespace-nowrap">
                        {formatPrice(dish.price)}
                      </span>
                    </div>

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#A9A098]">
                      {dish.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#F4F0EA]/10">
                      <a
                        href={buildDishWhatsAppUrl(dish.name, dish.price)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#EBDCC0]/60 bg-transparent px-4 font-heading text-xs font-medium uppercase tracking-[0.06em] text-[#EBDCC0] hover:bg-[#EBDCC0] hover:text-[#0D0B09] transition-colors"
                      >
                        <FaWhatsapp className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Order on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* Mobile & Tablet Filter Bottom Drawer */}
      <MobileFilterDrawer
        id="menu-filters-drawer"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onClearAll={clearAll}
        resultCount={filteredItems.length}
        title="Filter Menu"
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
          <h3 className="font-heading text-xs uppercase tracking-[0.08em] text-[#EBDCC0] mb-3">
            Category
          </h3>
          <div className="grid grid-cols-1 gap-1.5">
            {MENU_CATEGORIES.map((cat) => {
              const checked = filters.categories.includes(cat);
              return (
                <label
                  key={cat}
                  className="flex min-h-[44px] items-center justify-between border border-[#F4F0EA]/12 bg-[#171411] px-4 text-sm text-[#F4F0EA]"
                >
                  <span>{cat}</span>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      setFilters((prev) => ({
                        ...prev,
                        categories: toggleArrayValue(prev.categories, cat),
                      }))
                    }
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`flex h-4 w-4 items-center justify-center border ${
                      checked
                        ? 'border-[#EBDCC0] bg-[#EBDCC0] text-[#0D0B09]'
                        : 'border-[#A9A098]'
                    }`}
                  >
                    {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="font-heading text-xs uppercase tracking-[0.08em] text-[#EBDCC0] mb-3">
            Spice Level
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {SPICE_LEVELS.map((spice) => {
              const active = filters.spiceLevels.includes(spice);
              return (
                <button
                  key={spice}
                  type="button"
                  onClick={() =>
                    setFilters((prev) => ({
                      ...prev,
                      spiceLevels: toggleArrayValue(prev.spiceLevels, spice),
                    }))
                  }
                  className={`min-h-[44px] border font-heading text-xs transition-colors ${
                    active
                      ? 'border-[#EBDCC0] bg-[#EBDCC0] text-[#0D0B09] font-semibold'
                      : 'border-[#F4F0EA]/20 bg-[#171411] text-[#F4F0EA]'
                  }`}
                >
                  {spice}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-heading text-xs uppercase tracking-[0.08em] text-[#EBDCC0]">
              Maximum Price
            </h3>
            <span className="font-heading text-sm text-[#F4F0EA] tabular-nums">
              {formatPrice(filters.maxPrice)}
            </span>
          </div>
          <input
            type="range"
            aria-label="Maximum dish price"
            min={MENU_PRICE_MIN}
            max={MENU_PRICE_MAX}
            step={20}
            value={filters.maxPrice}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))
            }
            className="w-full h-11 accent-[#EBDCC0]"
          />
          <div className="flex justify-between text-xs text-[#A9A098] tabular-nums">
            <span>{formatPrice(MENU_PRICE_MIN)}</span>
            <span>{formatPrice(MENU_PRICE_MAX)}</span>
          </div>
        </div>

        <div>
          <label
            htmlFor="mobile-menu-sort"
            className="block font-heading text-xs uppercase tracking-[0.08em] text-[#EBDCC0] mb-3"
          >
            Sort By
          </label>
          <select
            id="mobile-menu-sort"
            value={filters.sort}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                sort: e.target.value as MenuSortOption,
              }))
            }
            className="min-h-[46px] w-full border border-[#F4F0EA]/20 bg-[#171411] px-4 font-heading text-sm text-[#F4F0EA]"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A–Z</option>
          </select>
        </div>
      </MobileFilterDrawer>
    </div>
  );
}
