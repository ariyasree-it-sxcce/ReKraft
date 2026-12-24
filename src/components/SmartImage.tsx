import { useState } from 'react';
import { Layers } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackGradient?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackGradient = 'from-[#dce7d8] via-[#eaf0e6] to-[#e7dfd1]',
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br ${fallbackGradient} text-forest/65 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="w-6 h-6 mb-1.5 opacity-60" />
        <span className="text-[11px] font-medium px-3 text-center line-clamp-2 opacity-75">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-sage-soft/70 ${className}`}>
      {!loaded && (
        <div
          className={`absolute inset-0 bg-gradient-to-br ${fallbackGradient} animate-pulse`}
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-opacity duration-500 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
