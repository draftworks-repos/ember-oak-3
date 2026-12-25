import { useState, type ReactNode } from 'react';
import { getAssetUrl, type AssetName } from '../data/assets';

interface AssetImageProps {
  name: AssetName;
  alt: string;
  className?: string;
  eager?: boolean;
  children?: ReactNode;
}

export function AssetImage({
  name,
  alt,
  className = 'h-full w-full object-cover',
  eager = false,
}: AssetImageProps) {
  const src = getAssetUrl(name);
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={`${alt} (image unavailable: ${name})`}
        className={`flex flex-col items-center justify-center bg-[#171411] border border-[#EBDCC0]/15 text-center px-4 py-6 ${className}`}
      >
        <span className="font-heading text-xs uppercase tracking-[0.14em] text-[#EBDCC0]/70">
          Image Pending
        </span>
        <span className="mt-1.5 font-mono text-xs text-[#A9A098] break-all">
          {name}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
