import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/config';
import { useOverlay } from '../context/OverlayContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'About', to: '/about' },
  { label: 'Recipes', to: '/recipes' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isHome = location.pathname === '/';
  const solidBg = !isHome || scrolled;

  useOverlay('mobile-nav', drawerOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          solidBg
            ? 'bg-[#0D0B09]/95 backdrop-blur-sm border-b border-[#F4F0EA]/12'
            : 'bg-gradient-to-b from-[#0D0B09]/70 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 sm:h-20 max-w-[1380px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <Link
            to="/"
            className="font-script text-[1.75rem] sm:text-[2.1rem] text-[#EBDCC0] leading-none whitespace-nowrap shrink-0 hover:text-[#F4F0EA] transition-colors"
          >
            {SITE_CONFIG.brand}
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `font-heading text-[0.8125rem] tracking-[0.03em] whitespace-nowrap shrink-0 transition-colors py-1 border-b ${
                    isActive
                      ? 'text-[#EBDCC0] border-[#EBDCC0]'
                      : 'text-[#F4F0EA]/90 border-transparent hover:text-[#EBDCC0]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center shrink-0">
            <Link to="/book" className="editorial-link text-[0.8125rem]">
              <span>Book Now</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center text-[#F4F0EA] hover:text-[#EBDCC0] transition-colors"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 h-full w-full bg-black/70 backdrop-blur-[2px]"
          />
          <div className="relative ml-auto flex h-full w-[min(86vw,340px)] flex-col bg-[#0D0B09] border-l border-[#F4F0EA]/15 shadow-xl">
            <div className="flex h-16 items-center justify-between px-6 border-b border-[#F4F0EA]/12">
              <span className="font-script text-[1.75rem] text-[#EBDCC0]">
                {SITE_CONFIG.brand}
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center text-[#F4F0EA] hover:text-[#EBDCC0]"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile links" className="flex-1 overflow-y-auto px-6 py-6">
              <ul className="divide-y divide-[#F4F0EA]/10">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setDrawerOpen(false)}
                      className={({ isActive }) =>
                        `flex min-h-[52px] items-center justify-between font-heading text-base tracking-[0.02em] transition-colors ${
                          isActive
                            ? 'text-[#EBDCC0]'
                            : 'text-[#F4F0EA] hover:text-[#EBDCC0]'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  to="/book"
                  onClick={() => setDrawerOpen(false)}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#EBDCC0] px-6 font-heading text-sm font-medium text-[#0D0B09] hover:bg-[#F4F0EA] transition-colors"
                >
                  <span>Book a Table</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>

            <div className="px-6 py-5 border-t border-[#F4F0EA]/10 text-xs text-[#A9A098] space-y-1">
              <p>Mon - Sat: 11 AM - 11 PM</p>
              <p>{SITE_CONFIG.email}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
