import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, Clock, Users } from 'lucide-react';
import { AssetImage } from '../components/AssetImage';
import { DietMark } from '../components/DietMark';
import { RECIPES } from '../data/catalog';

export function RecipeDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const recipe = RECIPES.find((r) => r.slug === slug);
  const [checkedIngredients, setCheckedIngredients] = useState<string[]>([]);

  if (!recipe) {
    return (
      <div className="bg-[#0D0B09] text-[#F4F0EA] min-h-[70vh] flex items-center justify-center px-5 pt-28 pb-20">
        <div className="max-w-md text-center border border-[#F4F0EA]/12 bg-[#171411] p-10">
          <h1 className="font-heading text-2xl font-light text-[#F4F0EA]">
            Recipe Not Found
          </h1>
          <p className="mt-3 text-sm text-[#A9A098]">
            We could not find that recipe. Browse all six kitchen recipes instead.
          </p>
          <Link
            to="/recipes"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center bg-[#EBDCC0] px-6 font-heading text-xs font-semibold uppercase tracking-[0.06em] text-[#0D0B09]"
          >
            Back to Recipes
          </Link>
        </div>
      </div>
    );
  }

  const related = RECIPES.filter((r) => r.slug !== recipe.slug).slice(0, 3);

  const toggleIngredient = (item: string) => {
    setCheckedIngredients((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  return (
    <div className="bg-[#0D0B09] text-[#F4F0EA] min-h-screen pt-24 sm:pt-28 pb-20">
      <article className="mx-auto max-w-[1180px] px-5 sm:px-8 lg:px-12">
        <Link
          to="/recipes"
          className="inline-flex min-h-[44px] items-center gap-2 font-heading text-xs uppercase tracking-[0.08em] text-[#A9A098] hover:text-[#EBDCC0] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Recipes</span>
        </Link>

        {/* Top split header */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#A9A098]">
              <DietMark diet={recipe.diet} />
              <span aria-hidden="true">·</span>
              <span>{recipe.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {recipe.cookTimeLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                Serves {recipe.servings}
              </span>
            </div>

            <h1 className="mt-4 font-heading text-[clamp(2rem,4vw,3.1rem)] font-light leading-[1.1] text-[#F4F0EA]">
              {recipe.title}
            </h1>
            <p className="mt-2 font-script text-[1.75rem] text-[#EBDCC0]">
              {recipe.shortTitle}
            </p>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#A9A098] max-w-[56ch]">
              {recipe.description}
            </p>

            <dl className="mt-8 grid grid-cols-3 border-y border-[#F4F0EA]/12 py-5 gap-4 text-center sm:text-left tabular-nums">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.08em] text-[#A9A098]">
                  Prep Time
                </dt>
                <dd className="mt-1 font-heading text-sm sm:text-base text-[#F4F0EA]">
                  {recipe.prepTime}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.08em] text-[#A9A098]">
                  Total Time
                </dt>
                <dd className="mt-1 font-heading text-sm sm:text-base text-[#F4F0EA]">
                  {recipe.cookTimeLabel}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.08em] text-[#A9A098]">
                  Servings
                </dt>
                <dd className="mt-1 font-heading text-sm sm:text-base text-[#F4F0EA]">
                  {recipe.servings} guests
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] lg:h-full w-full overflow-hidden bg-[#171411]">
              <AssetImage
                name={recipe.asset}
                alt={recipe.title}
                eager
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Ingredients + Steps */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="border border-[#F4F0EA]/12 bg-[#171411] p-6 sm:p-8">
              <h2 className="font-heading text-xl font-light text-[#F4F0EA]">
                Ingredients
              </h2>
              <p className="mt-1 text-xs text-[#A9A098]">
                Tap any ingredient to check it off while you cook.
              </p>
              <ul className="mt-6 divide-y divide-[#F4F0EA]/10">
                {recipe.ingredients.map((item) => {
                  const checked = checkedIngredients.includes(item);
                  return (
                    <li key={item}>
                      <label className="flex min-h-[44px] items-start gap-3 py-3 text-sm leading-relaxed">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleIngredient(item)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border transition-colors ${
                            checked
                              ? 'border-[#EBDCC0] bg-[#EBDCC0] text-[#0D0B09]'
                              : 'border-[#A9A098]'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                        </span>
                        <span
                          className={
                            checked ? 'line-through text-[#A9A098]/70' : 'text-[#F4F0EA]'
                          }
                        >
                          {item}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-heading text-2xl font-light text-[#F4F0EA]">
              Method
            </h2>
            <ol className="mt-6 divide-y divide-[#F4F0EA]/10 border-t border-b border-[#F4F0EA]/10">
              {recipe.steps.map((step, index) => (
                <li key={step} className="flex gap-5 py-6">
                  <span className="font-heading text-lg font-light text-[#EBDCC0] tabular-nums shrink-0 w-8">
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  <p className="text-sm sm:text-[0.9375rem] leading-[1.7] text-[#F4F0EA]/90">
                    {step}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-8 border border-[#EBDCC0]/25 bg-[#171411] p-6">
              <p className="font-script text-[1.5rem] text-[#EBDCC0] leading-none">
                Chef&apos;s Note
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#A9A098]">
                {recipe.chefNote}
              </p>
            </div>
          </div>
        </div>

        {/* Related Recipes */}
        <section className="mt-20 border-t border-[#F4F0EA]/12 pt-14">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-heading text-2xl font-light text-[#F4F0EA]">
              More From Our Kitchen
            </h2>
            <Link to="/recipes" className="editorial-link text-xs sm:text-sm">
              <span>All Recipes</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/recipes/${item.slug}`}
                className="group bg-[#171411] border border-[#F4F0EA]/10 hover:border-[#EBDCC0]/40 transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <AssetImage
                    name={item.asset}
                    alt={item.title}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs text-[#A9A098]">
                    {item.difficulty} · {item.cookTimeLabel}
                  </p>
                  <h3 className="mt-1.5 font-heading text-base text-[#F4F0EA] group-hover:text-[#EBDCC0] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
