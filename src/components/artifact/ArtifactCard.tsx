import { Link } from 'react-router-dom';
import type { Artifact } from '@/types';
import { useState } from 'react';

interface ArtifactCardProps {
  artifact: Artifact;
  index?: number;
  variant?: 'default' | 'horizontal' | 'featured';
}

export default function ArtifactCard({ artifact, index = 0, variant = 'default' }: ArtifactCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  if (variant === 'featured') {
    return (
      <Link
        to={`/artifact/${artifact.id}`}
        className="group block relative overflow-hidden rounded-sm"
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        <div className="aspect-[3/4] overflow-hidden bg-clay-100">
          <img
            src={artifact.images[0]}
            alt={artifact.name}
            className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            loading="lazy"
          />
          {!imageLoaded && (
            <div className="absolute inset-0 bg-clay-200 animate-pulse" />
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-ink-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
          <p className="text-xs text-clay-300 tracking-widest mb-2">{artifact.dynasty}</p>
          <h3 className="font-serif text-xl font-medium mb-2">{artifact.name}</h3>
          <p className="text-sm text-clay-200 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
            {artifact.kiln} · {artifact.glaze}
          </p>
        </div>
      </Link>
    );
  }

  if (variant === 'horizontal') {
    return (
      <Link
        to={`/artifact/${artifact.id}`}
        className="group flex gap-6 p-4 bg-clay-50/50 hover:bg-clay-100/50 transition-colors duration-300 rounded-sm border border-clay-100 hover:border-clay-200"
        style={{ animationDelay: `${index * 0.05}s` }}
      >
        <div className="w-24 h-24 flex-shrink-0 overflow-hidden bg-clay-100 rounded-sm">
          <img
            src={artifact.images[0]}
            alt={artifact.name}
            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            loading="lazy"
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-clay-500 tracking-wider mb-1">{artifact.dynasty}</p>
          <h3 className="font-serif text-base font-medium text-ink-800 mb-2 truncate group-hover:text-clay-700 transition-colors">
            {artifact.name}
          </h3>
          <p className="text-sm text-ink-500 line-clamp-2">{artifact.description.slice(0, 50)}...</p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/artifact/${artifact.id}`}
      className="group block"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <div className="aspect-square overflow-hidden bg-clay-100 mb-4 relative rounded-sm">
        <img
          src={artifact.images[0]}
          alt={artifact.name}
          className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
        />
        {!imageLoaded && (
          <div className="absolute inset-0 bg-clay-200 animate-pulse" />
        )}
        <div className="absolute inset-0 border border-transparent group-hover:border-clay-300/30 transition-colors duration-500" />
      </div>
      <div className="space-y-1">
        <p className="text-xs text-clay-500 tracking-wider">{artifact.dynasty}</p>
        <h3 className="font-serif text-base font-medium text-ink-800 group-hover:text-clay-700 transition-colors duration-300">
          {artifact.name}
        </h3>
        <p className="text-sm text-ink-500">
          {artifact.kiln}
        </p>
      </div>
    </Link>
  );
}
