import { useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Armchair,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Leaf,
  Search,
  ShoppingBag,
} from 'lucide-react';
import { AssetImage } from '../components/AssetImage';
import { Reveal } from '../components/Reveal';
import { SITE_CONFIG } from '../data/config';
import {
  GUEST_FAVOURITES,
  HOME_FEATURES,
  RECIPES,
  SIGNATURE_ITEMS,
} from '../data/catalog';

const FEATURE_ICONS = {
  leaf: Leaf,
  armchair: Armchair,
  clock: Clock,
  'shopping-bag': ShoppingBag,
};

export function HomePage() {
  const navigate = useNavigate();
  const [recipeQuery, setRecipeQuery] = useState('');
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const featuredRecipes = RECIPES.filter((r) => r.featuredOnHome).slice(0, 3);

  const handleRecipeSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = recipeQuery.trim();
    navigate(q ? `/recipes?q=${encodeURIComponent(q)}` : '/recipes');
  };

  const scrollCarousel = (direction: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.75));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#0D0B09] text-[#F4F0EA]">
      {/* 1. Full-screen Hero */}
      <section className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden">
        <AssetImage
          name="hero_main"
          alt="Warm dimly lit interior of Ember & Oak restaurant"
          eager
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0D0B09]/82 via-[#0D0B09]/55 to-[#0D0B09]/82"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0D0B09]/88 via-[#0D0B09]/15 to-[#0D0B09]/45"
        />

        {/* Two thin decorative arcs matching the editorial screenshot */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <circle
            cx="930"
            cy="430"
            r="430"
            fill="none"
            stroke="rgba(244,240,234,0.28)"
            strokeWidth="1"
          />
          <circle
            cx="1090"
            cy="355"
            r="410"
            fill="none"
            stroke="rgba(244,240,234,0.22)"
            strokeWidth="1"
          />
        </svg>

        {/* Top spacer for transparent fixed header */}
        <div className="h-20 sm:h-24" aria-hidden="true" />

        {/* Center hero typography */}
        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6">
            <div className="lg:col-span-7">
              <h1 className="font-heading text-[clamp(3.25rem,8.8vw,7.4rem)] font-light uppercase tracking-[0.02em] leading-[0.94] text-[#F4F0EA]">
                EMBER
                <br />
                &amp; OAK
              </h1>
            </div>

            <div className="lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:text-right">
              <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#F4F0EA]/90">
                {SITE_CONFIG.shortDescription}
              </p>
              <div className="mt-7">
                <Link to="/menu" className="editorial-link text-sm sm:text-[0.9375rem]">
                  <span>Explore Menu</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom-left tagline */}
        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 pb-10 sm:pb-12">
          <p className="max-w-xs font-heading text-[0.7rem] sm:text-xs font-normal uppercase tracking-[0.08em] leading-relaxed text-[#F4F0EA]/85">
            {SITE_CONFIG.tagline}
          </p>
        </div>
      </section>

      {/* 2. Story + Hours beside about_dining */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <Reveal className="lg:col-span-6 flex flex-col justify-center">
            <h2 className="font-heading text-[clamp(1.9rem,3.4vw,2.75rem)] font-light leading-[1.15] text-[#F4F0EA]">
              {SITE_CONFIG.brand} Brings Bold Flavor To Every Table.
            </h2>
            <p className="mt-2.5 font-script text-[1.6rem] sm:text-[1.85rem] text-[#EBDCC0] leading-tight">
              A Taste Worth Remembering.
            </p>

            <div className="mt-6 space-y-4 text-sm sm:text-[0.9375rem] leading-[1.7] text-[#A9A098] max-w-[54ch]">
              <p>
                {SITE_CONFIG.brand} is simply dedicated to crafting dishes that blend
                traditional recipes with modern culinary techniques. Every plate is
                prepared using fresh, locally sourced ingredients since day one.
              </p>
              <p>
                {SITE_CONFIG.brand} has been the neighborhood&apos;s favorite dining
                destination, offering a warm atmosphere and dishes that keep guests
                coming back for more.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#F4F0EA]/12">
              <h3 className="font-heading text-lg sm:text-xl font-light text-[#F4F0EA]">
                {SITE_CONFIG.brand} Hours
              </h3>
              <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm tabular-nums">
                {SITE_CONFIG.hours.map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-4 border-b border-[#F4F0EA]/8 pb-2">
                    <dt className="font-heading text-xs sm:text-[0.8125rem] font-medium text-[#F4F0EA]">
                      {row.label}
                    </dt>
                    <dd className="text-xs sm:text-[0.8125rem] text-[#A9A098] whitespace-nowrap">
                      {row.time}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8">
              <Link to="/contact" className="editorial-link">
                <span>Contact us</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] sm:min-h-[440px] lg:min-h-[540px] overflow-hidden bg-[#171411]">
              <AssetImage
                name="about_dining"
                alt="Guests enjoying a warm wood-fired meal at Ember & Oak"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Four-Feature Strip */}
      <section className="border-y border-[#F4F0EA]/12 bg-[#171411]/60">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-12 sm:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {HOME_FEATURES.map((feat, idx) => {
              const Icon = FEATURE_ICONS[feat.icon];
              return (
                <Reveal key={feat.id} delayMs={idx * 80}>
                  <div className="flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#EBDCC0]/30 text-[#EBDCC0]"
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="font-heading text-sm font-medium text-[#F4F0EA]">
                        {feat.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-[0.8125rem] leading-relaxed text-[#A9A098]">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Signatures Grid (8 dishes, 4 cols desktop, 2 cols mobile, cream name bars) */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <Reveal className="text-center">
          <h2 className="font-heading text-[clamp(1.9rem,3.4vw,2.75rem)] font-light text-[#F4F0EA]">
            {SITE_CONFIG.brand} Signatures
          </h2>
          <p className="mt-2 font-script text-[1.6rem] sm:text-[1.85rem] text-[#EBDCC0]">
            Dishes Crafted With Care.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {SIGNATURE_ITEMS.map((dish, idx) => (
            <Reveal key={dish.id} delayMs={(idx % 4) * 80}>
              <Link
                to={`/menu?search=${encodeURIComponent(dish.name)}`}
                className="group flex h-full flex-col overflow-hidden bg-[#171411] focus-visible:outline-offset-4"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#171411]">
                  <AssetImage
                    name={dish.asset}
                    alt={dish.name}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 items-center justify-center bg-[#EBDCC0] px-2.5 py-3 text-center transition-colors group-hover:bg-[#F4F0EA]">
                  <span className="font-heading text-[0.72rem] sm:text-xs font-medium leading-snug text-[#0D0B09]">
                    {dish.name}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. Recipes Preview (search, Burger/Pizza/Pasta list, 3-photo collage) */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-[#F4F0EA]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          <Reveal className="lg:col-span-4 flex flex-col">
            <h2 className="font-heading text-[clamp(1.9rem,3.2vw,2.6rem)] font-light text-[#F4F0EA]">
              Recipes
            </h2>
            <p className="mt-1.5 font-script text-[1.55rem] sm:text-[1.75rem] text-[#EBDCC0]">
              {SITE_CONFIG.brand}&apos;s Kitchen Favorites.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#A9A098]">
              {SITE_CONFIG.brand} shares a few of our kitchen&apos;s most-loved recipes,
              crafted with the same care.
            </p>

            <div className="mt-8 divide-y divide-[#F4F0EA]/15 border-t border-b border-[#F4F0EA]/15">
              {featuredRecipes.map((rec) => (
                <Link
                  key={rec.id}
                  to={`/recipes/${rec.slug}`}
                  className="group block py-5 transition-colors"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-script text-[1.95rem] leading-none text-[#F4F0EA] group-hover:text-[#EBDCC0] transition-colors">
                      {rec.shortTitle}
                    </h3>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#A9A098] group-hover:text-[#EBDCC0] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-xs sm:text-[0.8125rem] leading-relaxed text-[#A9A098]">
                    {rec.excerpt}
                  </p>
                </Link>
              ))}
            </div>

            <div className="mt-7">
              <Link to="/recipes" className="editorial-link">
                <span>View More</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-8 flex flex-col gap-6">
            {/* Search Recipes input aligned top-right like screenshot */}
            <form
              onSubmit={handleRecipeSearch}
              className="flex w-full sm:w-80 sm:ml-auto items-center gap-2.5 border-b border-[#F4F0EA]/35 pb-2 focus-within:border-[#EBDCC0]"
            >
              <Search className="h-4 w-4 text-[#A9A098] shrink-0" aria-hidden="true" />
              <label htmlFor="home-recipe-search" className="sr-only">
                Search recipes
              </label>
              <input
                id="home-recipe-search"
                type="search"
                value={recipeQuery}
                onChange={(e) => setRecipeQuery(e.target.value)}
                placeholder="Search Recipes..."
                className="min-w-0 flex-1 bg-transparent text-sm text-[#F4F0EA] placeholder:text-[#A9A098] focus:outline-none"
              />
              <button
                type="submit"
                className="font-heading text-xs uppercase tracking-[0.06em] text-[#EBDCC0] hover:text-[#F4F0EA] min-h-[32px] px-1"
              >
                Go
              </button>
            </form>

            {/* 3-photo collage */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-7 aspect-[4/4.3] sm:aspect-auto sm:h-full overflow-hidden bg-[#171411]">
                <AssetImage
                  name="recipe_table_main"
                  alt="Evening dinner table spread with signature kitchen dishes"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-4">
                <div className="aspect-[4/3] overflow-hidden bg-[#171411]">
                  <AssetImage
                    name="recipe_table_side_1"
                    alt="Freshly plated sharing bowls and chilled drink"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden bg-[#171411]">
                  <AssetImage
                    name="recipe_table_side_2"
                    alt="Table service with house specials and warm bread"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Experience section beside experience_interior */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <Reveal className="lg:col-span-5">
            <div className="relative h-full min-h-[360px] sm:min-h-[460px] overflow-hidden bg-[#171411]">
              <AssetImage
                name="experience_interior"
                alt="Timber beams and warm dining hall tables at Ember & Oak"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-7 flex flex-col justify-center">
            <h2 className="font-heading text-[clamp(1.9rem,3.4vw,2.75rem)] font-light leading-[1.15] text-[#F4F0EA]">
              {SITE_CONFIG.brand} Delivers An Unforgettable Dining Experience.
            </h2>
            <p className="mt-2.5 font-script text-[1.6rem] sm:text-[1.85rem] text-[#EBDCC0]">
              Where Every Detail Matters.
            </p>
            <div className="mt-6 space-y-4 text-sm sm:text-[0.9375rem] leading-[1.7] text-[#A9A098] max-w-[58ch]">
              <p>
                {SITE_CONFIG.brand} has been serving guests with warmth and hospitality
                since we first opened our doors, blending comfort with culinary
                excellence.
              </p>
              <p>
                Our chefs bring years of open-fire experience to every dish, ensuring
                consistent quality and bold flavor in every bite.
              </p>
              <p>
                We invite you to gather, celebrate, and enjoy meals crafted with genuine
                care and passion.
              </p>
              <p>
                We look forward to welcoming you for an experience worth savoring, time
                and time again.
              </p>
            </div>
            <div className="mt-8">
              <Link to="/contact" className="editorial-link">
                <span>Contact us</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Guest Favourites Carousel ("Ember & Oak Is") */}
      <section className="border-t border-[#F4F0EA]/10 py-20 sm:py-28 overflow-x-clip">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between gap-6">
            <Reveal>
              <h2 className="font-heading text-[clamp(1.9rem,3.4vw,2.75rem)] font-light text-[#F4F0EA]">
                {SITE_CONFIG.brand} Is
              </h2>
              <p className="mt-1.5 font-script text-[1.6rem] sm:text-[1.85rem] text-[#EBDCC0]">
                Loved By Our Guests.
              </p>
            </Reveal>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Previous guest favourites"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F0EA]/35 text-[#F4F0EA] hover:border-[#EBDCC0] hover:bg-[#EBDCC0] hover:text-[#0D0B09] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Next guest favourites"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F0EA]/35 text-[#F4F0EA] hover:border-[#EBDCC0] hover:bg-[#EBDCC0] hover:text-[#0D0B09] transition-colors"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="mt-10 flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory no-scrollbar"
          >
            {GUEST_FAVOURITES.map((dish) => (
              <Link
                key={dish.id}
                to={`/menu?search=${encodeURIComponent(dish.name)}`}
                className="group snap-start shrink-0 w-[82vw] sm:w-[44vw] lg:w-[27%] flex flex-col"
              >
                <div className="aspect-[4/4.6] w-full overflow-hidden bg-[#171411]">
                  <AssetImage
                    name={dish.asset}
                    alt={dish.name}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-4 font-heading text-sm sm:text-[0.9375rem] font-medium text-[#F4F0EA] group-hover:text-[#EBDCC0] transition-colors">
                  {dish.name}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[0.8125rem] leading-relaxed text-[#A9A098]">
                  {dish.favouriteDescription ?? dish.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
