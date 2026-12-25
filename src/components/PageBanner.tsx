import { AssetImage } from './AssetImage';
import type { AssetName } from '../data/assets';

interface PageBannerProps {
  asset: AssetName;
  alt: string;
  title: string;
  scriptSubline?: string;
  description?: string;
}

export function PageBanner({
  asset,
  alt,
  title,
  scriptSubline,
  description,
}: PageBannerProps) {
  return (
    <section className="relative min-h-[290px] sm:min-h-[340px] flex items-end overflow-hidden border-b border-[#F4F0EA]/10">
      <AssetImage
        name={asset}
        alt={alt}
        eager
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0D0B09] via-[#0D0B09]/70 to-[#0D0B09]/55"
      />
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 pt-28 pb-10 sm:pb-14">
        <h1 className="font-heading text-[clamp(2.25rem,5vw,3.75rem)] font-light tracking-[0.02em] text-[#F4F0EA] leading-[1.08]">
          {title}
        </h1>
        {scriptSubline && (
          <p className="mt-2 font-script text-[1.65rem] sm:text-[2rem] text-[#EBDCC0] leading-tight">
            {scriptSubline}
          </p>
        )}
        {description && (
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#F4F0EA]/85 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
