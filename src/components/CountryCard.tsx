import React, { useState } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { CountryData, CountryId } from '../data/countries';

interface CountryCardProps {
  country: CountryData;
  index: number;
  onSelect: (id: CountryId) => void;
}

export const CountryCard: React.FC<CountryCardProps> = ({ country, index, onSelect }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(country.id)}
      className="glass-surface group relative flex flex-col overflow-hidden rounded-xl text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#D4AF37]/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#12121A]">
        {!imageError ? (
          <img
            src={country.heroImage}
            alt={country.heroAlt}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover editorial-image-grade transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#191924] to-[#0A0A0F] p-4 text-center">
            <Compass className="h-6 w-6 text-[#D4AF37]/70" aria-hidden="true" />
            <span className="font-serif text-lg text-[#F5F2EB]/80">{country.name}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F]/85 via-[#0A0A0F]/20 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.12em] text-[#F5F2EB]/55 tabular-nums">
            <span>0{index + 1}</span>
            <span className="truncate">{country.coordinates}</span>
          </div>
          <h2 className="font-serif text-2xl font-medium tracking-tight text-[#F5F2EB] transition-colors duration-200 group-hover:text-[#D4AF37]">
            {country.name}
          </h2>
          <p className="text-sm leading-relaxed text-[#F5F2EB]/72">
            {country.tagline}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-3">
          <span className="text-xs font-medium tracking-[0.08em] text-[#D4AF37] whitespace-nowrap">
            Explore
          </span>
          <ArrowRight
            className="h-4 w-4 text-[#D4AF37] transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </div>
    </button>
  );
};
