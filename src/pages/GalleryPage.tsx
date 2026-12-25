import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AssetImage } from '../components/AssetImage';
import { PageBanner } from '../components/PageBanner';
import { Reveal } from '../components/Reveal';
import {
  ActiveFilterChips,
  MobileFilterButton,
  MobileFilterDrawer,
  type ActiveChip,
} from '../components/FilterControls';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../data/catalog';
import { filterGallery } from '../utils/filters';
import { useOverlay } from '../context/OverlayContext';

type GalleryFilter = 'All' | GalleryCategory;
const FILTER_OPTIONS: GalleryFilter[] = ['All', ...GALLERY_CATEGORIES];

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryFilter>('All');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const visibleItems = useMemo(
    () => filterGallery(GALLERY_ITEMS, selectedCategory),
    [selectedCategory]
  );

  const activeItem =
    lightboxIndex !== null && visibleItems[lightboxIndex]
      ? visibleItems[lightboxIndex]
      : null;

  useOverlay('gallery-lightbox', activeItem !== null);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || visibleItems.length === 0) return null;
      return (prev + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || visibleItems.length === 0) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  useEffect(() => {
    if (activeItem === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem, closeLightbox, showNext, showPrev]);

  const chips: ActiveChip[] =
    selectedCategory === 'All'
      ? []
      : [
          {
            id: 'gallery-cat',
            label: selectedCategory,
            onRemove: () => setSelectedCategory('All'),
          },
        ];

  return (
    <div className="bg-[#0D0B09] text-[#F4F0EA] min-h-screen">
      <PageBanner
        asset="banner_gallery"
        alt="Ember & Oak dining moments and interior details"
        title="Gallery"
        scriptSubline="Food, Spaces & Gatherings."
        description="A closer look inside our dining room, straight from the live-fire pass, and around the table."
      />

      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="flex flex-col gap-4 border-b border-[#F4F0EA]/12 pb-6">
          <div className="flex items-center justify-between gap-4">
            {/* Desktop filter tabs */}
            <div
              role="tablist"
              aria-label="Filter gallery"
              className="hidden lg:flex items-center gap-2"
            >
              {FILTER_OPTIONS.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setLightboxIndex(null);
                    }}
                    className={`min-h-[44px] border px-5 font-heading text-xs uppercase tracking-[0.06em] transition-colors whitespace-nowrap ${
                      active
                        ? 'border-[#EBDCC0] bg-[#EBDCC0] text-[#0D0B09] font-semibold'
                        : 'border-[#F4F0EA]/20 bg-[#171411] text-[#F4F0EA] hover:border-[#EBDCC0]/60'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Mobile & tablet single Filters button */}
            <MobileFilterButton
              activeCount={selectedCategory === 'All' ? 0 : 1}
              onClick={() => setDrawerOpen(true)}
            />

            <p className="text-xs sm:text-sm text-[#A9A098] tabular-nums whitespace-nowrap">
              {visibleItems.length} {visibleItems.length === 1 ? 'photo' : 'photos'}
            </p>
          </div>

          <ActiveFilterChips
            chips={chips}
            onClearAll={() => setSelectedCategory('All')}
          />
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleItems.map((item, idx) => (
            <Reveal key={item.id} delayMs={(idx % 3) * 80}>
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open photo: ${item.title}`}
                className="group block w-full text-left overflow-hidden bg-[#171411] border border-[#F4F0EA]/10 hover:border-[#EBDCC0]/50 transition-colors"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D0B09]">
                  <AssetImage
                    name={item.asset}
                    alt={item.title}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="px-4 py-3.5 flex items-baseline justify-between gap-3">
                  <span className="font-heading text-sm text-[#F4F0EA] group-hover:text-[#EBDCC0] transition-colors truncate">
                    {item.title}
                  </span>
                  <span className="text-xs text-[#A9A098] shrink-0">
                    {item.category}
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Mobile Gallery Filter Bottom Drawer */}
      <MobileFilterDrawer
        id="gallery-filters-drawer"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onClearAll={() => setSelectedCategory('All')}
        resultCount={visibleItems.length}
        title="Filter Gallery"
      >
        <div>
          <h3 className="font-heading text-xs uppercase tracking-[0.08em] text-[#EBDCC0] mb-3">
            Category
          </h3>
          <div className="grid grid-cols-2 gap-2.5">
            {FILTER_OPTIONS.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[48px] border font-heading text-xs uppercase tracking-[0.06em] transition-colors ${
                    active
                      ? 'border-[#EBDCC0] bg-[#EBDCC0] text-[#0D0B09] font-semibold'
                      : 'border-[#F4F0EA]/20 bg-[#171411] text-[#F4F0EA]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </MobileFilterDrawer>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing photo ${lightboxIndex + 1} of ${visibleItems.length}: ${activeItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0B09]/95 p-4 sm:p-8"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            touchStartX.current = null;
            if (delta < -50) showNext();
            if (delta > 50) showPrev();
          }}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 sm:right-6 sm:top-6 z-20 inline-flex h-11 w-11 items-center justify-center border border-[#F4F0EA]/30 bg-[#171411]/90 text-[#F4F0EA] hover:border-[#EBDCC0] hover:text-[#EBDCC0] transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Previous button */}
          <button
            type="button"
            onClick={showPrev}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F0EA]/35 bg-[#171411]/85 text-[#F4F0EA] hover:bg-[#EBDCC0] hover:text-[#0D0B09] hover:border-[#EBDCC0] transition-colors"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Image container */}
          <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
            <div className="max-h-[72vh] w-full overflow-hidden bg-[#171411]">
              <AssetImage
                name={activeItem.asset}
                alt={activeItem.title}
                eager
                className="mx-auto max-h-[72vh] w-full object-contain"
              />
            </div>
            <div className="mt-4 w-full flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 text-left">
              <div>
                <h2 className="font-heading text-base sm:text-lg text-[#F4F0EA]">
                  {activeItem.title}
                </h2>
                <p className="mt-0.5 text-xs sm:text-sm text-[#A9A098]">
                  {activeItem.caption}
                </p>
              </div>
              <p className="text-xs text-[#EBDCC0] tabular-nums shrink-0">
                {lightboxIndex + 1} / {visibleItems.length} · {activeItem.category}
              </p>
            </div>
          </div>

          {/* Next button */}
          <button
            type="button"
            onClick={showNext}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F0EA]/35 bg-[#171411]/85 text-[#F4F0EA] hover:bg-[#EBDCC0] hover:text-[#0D0B09] hover:border-[#EBDCC0] transition-colors"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
