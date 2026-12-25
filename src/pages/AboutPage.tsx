import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { AssetImage } from '../components/AssetImage';
import { PageBanner } from '../components/PageBanner';
import { Reveal } from '../components/Reveal';
import { SITE_CONFIG } from '../data/config';
import { ABOUT_VALUES } from '../data/catalog';

export function AboutPage() {
  return (
    <div className="bg-[#0D0B09] text-[#F4F0EA] min-h-screen">
      <PageBanner
        asset="banner_about"
        alt="Ember & Oak dining space crafted with warm wood and ambient lighting"
        title="About Us"
        scriptSubline="Rooted in Fire & Hospitality."
        description="A neighborhood kitchen built around live-fire cooking, fresh local ingredients, and unhurried evenings together."
      />

      {/* Story Section */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <Reveal className="lg:col-span-6 flex flex-col justify-center">
            <h2 className="font-heading text-[clamp(1.8rem,3.2vw,2.6rem)] font-light leading-[1.15] text-[#F4F0EA]">
              Our Story Begins Around the Hearth
            </h2>
            <p className="mt-2 font-script text-[1.6rem] text-[#EBDCC0]">
              Simple Craft, Bold Character.
            </p>
            <div className="mt-6 space-y-4 text-sm sm:text-[0.9375rem] leading-[1.7] text-[#A9A098] max-w-[56ch]">
              <p>
                {SITE_CONFIG.brand} started with one simple idea: gather friends and
                families around food that smells of glowing oak embers, roasted spices,
                and freshly baked bread.
              </p>
              <p>
                Every morning begins before the doors open — simmering tomato bases,
                hand-stretching sourdough dough, whisking thick yogurt marinades, and
                inspecting seasonal produce brought in for the day&apos;s service.
              </p>
              <p>
                Whether you stop in for a quick lunch, happy-hour skewers, or a slow
                weekend dinner, our table is set with warmth and care.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-6">
              <Link to="/menu" className="editorial-link">
                <span>Explore Menu</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/book" className="editorial-link">
                <span>Book a Table</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-6">
            <div className="h-full min-h-[340px] overflow-hidden bg-[#171411]">
              <AssetImage
                name="about_dining"
                alt="Evening table service at Ember & Oak"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Chef Section */}
      <section className="border-y border-[#F4F0EA]/10 bg-[#171411]/50 py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <Reveal className="lg:col-span-5">
              <div className="aspect-[4/4.6] lg:h-full w-full overflow-hidden bg-[#0D0B09]">
                <AssetImage
                  name="about_chef"
                  alt="Head Chef plating a fresh course inside the Ember & Oak kitchen"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs uppercase tracking-[0.12em] text-[#EBDCC0]">
                The Kitchen Lead
              </p>
              <h2 className="mt-2 font-heading text-[clamp(1.8rem,3vw,2.5rem)] font-light text-[#F4F0EA]">
                Chef Arjun Mehta
              </h2>
              <p className="mt-1.5 font-script text-[1.55rem] text-[#EBDCC0]">
                Head Chef &amp; Culinary Director
              </p>
              <div className="mt-6 space-y-4 text-sm sm:text-[0.9375rem] leading-[1.7] text-[#A9A098] max-w-[58ch]">
                <p>
                  With over fifteen years spent working over live charcoal grills and
                  traditional clay ovens, Chef Arjun brings restraint and balance to
                  every menu at {SITE_CONFIG.brand}.
                </p>
                <p>
                  His philosophy pairs classic regional spices with honest wood-fired
                  technique — letting bright herbs, caramelized crusts, and slow-simmered
                  sauces speak without unnecessary fuss.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <Reveal className="lg:col-span-6 flex flex-col justify-center order-2 lg:order-1">
            <h2 className="font-heading text-[clamp(1.8rem,3.2vw,2.6rem)] font-light text-[#F4F0EA]">
              Our Team Behind Every Plate
            </h2>
            <p className="mt-2 font-script text-[1.6rem] text-[#EBDCC0]">
              People Who Make It Home.
            </p>
            <div className="mt-6 space-y-4 text-sm sm:text-[0.9375rem] leading-[1.7] text-[#A9A098] max-w-[56ch]">
              <p>
                Great dining takes calm teamwork between the grill station, the pastry
                bench, the bar, and the floor. Our cooks, bakers, and hosts work side by
                side every shift so each guest feels genuinely looked after.
              </p>
              <p>
                From remembering your favorite table to packing takeaway orders neatly so
                everything arrives warm, hospitality starts with pride in small details.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-6 order-1 lg:order-2">
            <div className="aspect-[4/3] lg:h-full w-full overflow-hidden bg-[#171411]">
              <AssetImage
                name="about_team"
                alt="The Ember & Oak culinary and service team together"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values Grid */}
      <section className="border-t border-[#F4F0EA]/10 py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-xl">
            <h2 className="font-heading text-[clamp(1.8rem,3.2vw,2.5rem)] font-light text-[#F4F0EA]">
              What Guides Our Kitchen
            </h2>
            <p className="mt-1.5 font-script text-[1.6rem] text-[#EBDCC0]">
              Four Promises, Every Day.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#F4F0EA]/12 pt-10">
            {ABOUT_VALUES.map((val, idx) => (
              <Reveal key={val.number} delayMs={idx * 80}>
                <div>
                  <span className="font-heading text-xs tracking-[0.14em] text-[#EBDCC0] tabular-nums">
                    {val.number}.
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-medium text-[#F4F0EA]">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A9A098]">
                    {val.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
