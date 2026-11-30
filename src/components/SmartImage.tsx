import React, { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackIcon?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackIcon = 'pets',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-primary-fixed/60 via-surface-container to-secondary-fixed/50 text-primary select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-4xl opacity-80">{fallbackIcon}</span>
        {fallbackLabel && (
          <span className="mt-1.5 text-xs font-semibold text-on-surface-variant px-2 text-center">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
