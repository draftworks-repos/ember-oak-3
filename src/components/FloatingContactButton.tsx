import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, MapPin, MessageCircle, Phone, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import {
  buildTelUrl,
  buildWhatsAppUrl,
  hasRealMapLink,
  SITE_CONFIG,
} from '../data/config';
import { useHasOpenOverlay } from '../context/OverlayContext';

export function FloatingContactButton() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const hasOpenOverlay = useHasOpenOverlay();

  useEffect(() => {
    if (hasOpenOverlay && open) {
      setOpen(false);
    }
  }, [hasOpenOverlay, open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
    };
  }, [open]);

  if (hasOpenOverlay) {
    return null;
  }

  const whatsappOrderUrl = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brand}, I would like to place an order.`
  );
  const mapReady = hasRealMapLink();

  const itemClasses =
    'flex min-h-[44px] items-center justify-end gap-3 bg-[#171411] border border-[#EBDCC0]/25 px-4 py-2.5 text-sm font-heading text-[#F4F0EA] shadow-lg hover:bg-[#EBDCC0] hover:text-[#0D0B09] hover:border-[#EBDCC0] transition-colors whitespace-nowrap';

  return (
    <div
      ref={containerRef}
      className="fixed z-30 floating-safe-pos flex flex-col items-end gap-3"
    >
      {open && (
        <div
          role="menu"
          aria-label="Quick contact actions"
          className="flex flex-col items-end gap-2.5"
        >
          <a
            role="menuitem"
            href={whatsappOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className={itemClasses}
          >
            <span>Order on WhatsApp</span>
            <FaWhatsapp className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          <a
            role="menuitem"
            href={buildTelUrl()}
            onClick={() => setOpen(false)}
            className={itemClasses}
          >
            <span>Call to Order</span>
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          <Link
            role="menuitem"
            to="/book"
            onClick={() => setOpen(false)}
            className={itemClasses}
          >
            <span>Book a Table</span>
            <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>

          {mapReady ? (
            <a
              role="menuitem"
              href={SITE_CONFIG.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className={itemClasses}
            >
              <span>Get Directions</span>
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          ) : (
            <Link
              role="menuitem"
              to="/contact"
              onClick={() => setOpen(false)}
              className={itemClasses}
            >
              <span>Get Directions</span>
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close quick contact menu' : 'Open quick contact menu'}
        aria-expanded={open}
        className="inline-flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#EBDCC0] text-[#0D0B09] border border-[#0D0B09]/20 shadow-lg hover:bg-[#F4F0EA] transition-colors"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
