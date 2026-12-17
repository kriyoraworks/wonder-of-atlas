import React, { useState } from 'react';
import { ArrowUpRight, Compass } from 'lucide-react';
import { IconicPlace } from '../data/countries';

interface PlaceCardProps {
  place: IconicPlace;
  onInspect: (place: IconicPlace) => void;
}

export const PlaceCard: React.FC<PlaceCardProps> = ({ place, onInspect }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onInspect(place)}
      className="glass-surface group flex flex-col overflow-hidden rounded-xl text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37]/45 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#12121A]">
        {!imgError ? (
          <img
            src={place.image}
            alt={place.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover editorial-image-grade transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#191924] to-[#0A0A0F] p-4 text-center">
            <Compass className="h-6 w-6 text-[#D4AF37]/70" aria-hidden="true" />
            <span className="font-serif text-lg text-[#F5F2EB]/80">{place.name}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F]/65 via-transparent to-transparent" />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-6">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.12em] text-[#F5F2EB]/55">
            <span>{place.region}</span>
            <span className="tabular-nums">{place.elevationOrEra}</span>
          </div>
          <h3 className="font-serif text-2xl font-medium tracking-tight text-[#F5F2EB] transition-colors duration-200 group-hover:text-[#D4AF37]">
            {place.name}
          </h3>
          <p className="text-sm leading-relaxed text-[#F5F2EB]/75">
            {place.caption}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs font-medium text-[#D4AF37]">
          <span>Read Field Note</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </button>
  );
};
