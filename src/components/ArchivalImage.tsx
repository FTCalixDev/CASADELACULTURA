import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ArchivalImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  caption?: string;
}

export function ArchivalImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  caption,
}: ArchivalImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="w-full">
      <div
        className={`relative w-full overflow-hidden bg-[#EBE9E2] dark:bg-[#1A1A1E] border border-[#E6E5E0] dark:border-white/10 ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover transition-transform duration-700 ease-out ${className}`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F3F1EC] dark:bg-[#141417] text-[#6B6A65] dark:text-[#A1A19A]">
            <ImageIcon className="w-6 h-6 mb-2 opacity-60" />
            <span className="text-xs tracking-widest uppercase font-mono">
              Archivo Visual · San Gregorio de Polanco
            </span>
            <span className="text-xs mt-1 max-w-xs line-clamp-1">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs font-serif italic text-[#6B6A65] dark:text-[#A1A19A]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
