import { useState } from 'react';
import { Camera } from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

export function MediaImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  priority = false,
}: MediaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[180px] bg-gradient-to-br from-[#191920] via-[#121216] to-[#1F1215] flex flex-col items-center justify-center p-6 text-center border border-white/10"
      >
        <Camera className="w-7 h-7 text-[#D4A24C]/70 mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-[#A1A1AA] max-w-[22ch]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
