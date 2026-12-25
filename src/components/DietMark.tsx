import type { DietType } from '../data/catalog';

interface DietMarkProps {
  diet: DietType;
  showLabel?: boolean;
}

export function DietMark({ diet, showLabel = true }: DietMarkProps) {
  const isVeg = diet === 'veg';
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-[#A9A098] whitespace-nowrap">
      <span
        aria-hidden="true"
        className={`inline-flex h-3.5 w-3.5 items-center justify-center border ${
          isVeg ? 'border-emerald-500' : 'border-red-400'
        }`}
      >
        <span
          className={`block h-1.5 w-1.5 rounded-full ${
            isVeg ? 'bg-emerald-500' : 'bg-red-400'
          }`}
        />
      </span>
      {showLabel ? <span>{isVeg ? 'Veg' : 'Non-Veg'}</span> : <span className="sr-only">{isVeg ? 'Vegetarian' : 'Non-Vegetarian'}</span>}
    </span>
  );
}
