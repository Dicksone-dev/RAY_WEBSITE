import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  darkFallback?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  darkFallback = true,
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 p-6 text-center ${
          darkFallback
            ? 'bg-dark-surface-container text-champagne-gold'
            : 'bg-light-surface-container text-light-on-surface-variant'
        } ${className}`}
      >
        <ImageIcon
          className={`w-8 h-8 ${darkFallback ? 'text-metallic-gold' : 'text-light-outline'}`}
          aria-hidden="true"
        />
        <span className="text-xs uppercase tracking-widest font-semibold">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
