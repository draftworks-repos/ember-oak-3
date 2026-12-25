import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Check, ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { useOverlay } from '../context/OverlayContext';

interface MultiSelectDropdownProps<T extends string> {
  label: string;
  options: readonly T[];
  selected: T[];
  onToggle: (value: T) => void;
}

export function MultiSelectDropdown<T extends string>({
  label,
  options,
  selected,
  onToggle,
}: MultiSelectDropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const countText = selected.length > 0 ? ` (${selected.length})` : '';

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className={`inline-flex min-h-[44px] items-center gap-2 border px-4 py-2 font-heading text-xs tracking-[0.04em] transition-colors whitespace-nowrap ${
          selected.length > 0 || open
            ? 'border-[#EBDCC0] bg-[#171411] text-[#EBDCC0]'
            : 'border-[#F4F0EA]/20 bg-[#171411] text-[#F4F0EA] hover:border-[#EBDCC0]/60'
        }`}
      >
        <span>
          {label}
          {countText}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-multiselectable="true"
          aria-label={label}
          className="absolute left-0 top-full z-30 mt-2 min-w-[220px] border border-[#EBDCC0]/25 bg-[#171411] py-2 shadow-xl"
        >
          {options.map((opt) => {
            const checked = selected.includes(opt);
            return (
              <label
                key={opt}
                className="flex min-h-[42px] items-center gap-3 px-4 py-2 text-sm text-[#F4F0EA] hover:bg-[#F4F0EA]/5 transition-colors"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggle(opt)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                    checked
                      ? 'border-[#EBDCC0] bg-[#EBDCC0] text-[#0D0B09]'
                      : 'border-[#A9A098]'
                  }`}
                >
                  {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                </span>
                <span>{opt}</span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface MobileFilterButtonProps {
  activeCount: number;
  onClick: () => void;
}

export function MobileFilterButton({ activeCount, onClick }: MobileFilterButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="lg:hidden inline-flex min-h-[44px] items-center justify-center gap-2.5 border border-[#EBDCC0]/40 bg-[#171411] px-5 py-2.5 font-heading text-xs uppercase tracking-[0.08em] text-[#F4F0EA] hover:border-[#EBDCC0] hover:text-[#EBDCC0] transition-colors whitespace-nowrap"
    >
      <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
      <span>Filters</span>
      {activeCount > 0 && (
        <span className="inline-flex h-5 min-w-[20px] items-center justify-center bg-[#EBDCC0] px-1.5 font-heading text-[11px] font-semibold text-[#0D0B09] tabular-nums">
          {activeCount}
        </span>
      )}
    </button>
  );
}

interface MobileFilterDrawerProps {
  id: string;
  open: boolean;
  onClose: () => void;
  onClearAll: () => void;
  resultCount: number;
  title?: string;
  children: ReactNode;
}

export function MobileFilterDrawer({
  id,
  open,
  onClose,
  onClearAll,
  resultCount,
  title = 'Filters',
  children,
}: MobileFilterDrawerProps) {
  useOverlay(id, open);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <button
        type="button"
        aria-label="Close filters"
        onClick={onClose}
        className="absolute inset-0 h-full w-full bg-black/75 backdrop-blur-[2px]"
      />

      <div className="relative flex max-h-[85vh] w-full flex-col bg-[#0D0B09] border-t border-[#EBDCC0]/25 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#F4F0EA]/12 px-5 py-4">
          <h2 className="font-heading text-base font-medium text-[#F4F0EA]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters drawer"
            className="inline-flex h-11 w-11 items-center justify-center text-[#F4F0EA] hover:text-[#EBDCC0]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          {children}
        </div>

        <div className="sticky bottom-0 flex items-center gap-3 border-t border-[#F4F0EA]/12 bg-[#0D0B09] px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex min-h-[48px] flex-1 items-center justify-center border border-[#F4F0EA]/25 px-4 font-heading text-xs uppercase tracking-[0.06em] text-[#F4F0EA] hover:border-[#EBDCC0] hover:text-[#EBDCC0] transition-colors"
          >
            Clear all
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[48px] flex-[1.6] items-center justify-center bg-[#EBDCC0] px-4 font-heading text-xs font-semibold uppercase tracking-[0.06em] text-[#0D0B09] hover:bg-[#F4F0EA] transition-colors"
          >
            Show {resultCount} {resultCount === 1 ? 'result' : 'results'}
          </button>
        </div>
      </div>
    </div>
  );
}

export interface ActiveChip {
  id: string;
  label: string;
  onRemove: () => void;
}

export function ActiveFilterChips({
  chips,
  onClearAll,
}: {
  chips: ActiveChip[];
  onClearAll: () => void;
}) {
  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <button
          key={chip.id}
          type="button"
          onClick={chip.onRemove}
          className="inline-flex min-h-[36px] items-center gap-2 border border-[#EBDCC0]/35 bg-[#171411] px-3 py-1.5 text-xs text-[#EBDCC0] hover:bg-[#EBDCC0] hover:text-[#0D0B09] transition-colors"
          aria-label={`Remove filter ${chip.label}`}
        >
          <span>{chip.label}</span>
          <X className="h-3 w-3" aria-hidden="true" />
        </button>
      ))}
      <button
        type="button"
        onClick={onClearAll}
        className="inline-flex min-h-[36px] items-center px-2 text-xs text-[#A9A098] underline underline-offset-4 hover:text-[#F4F0EA] transition-colors"
      >
        Clear all
      </button>
    </div>
  );
}
