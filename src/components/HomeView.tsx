import React, { useState } from 'react';
import { COUNTRIES, CountryId, HOME_BACKDROP_IMAGE } from '../data/countries';
import { CountryCard } from './CountryCard';
import { Navbar } from './Navbar';

interface HomeViewProps {
  onSelectCountry: (id: CountryId) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onSelectCountry }) => {
  const [backdropError, setBackdropError] = useState(false);

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-x-hidden bg-[#0A0A0F]">
      {/* Full-bleed atmospheric background with dark gradient scrim */}
      <div className="pointer-events-none fixed inset-0 z-0">
        {!backdropError ? (
          <img
            src={HOME_BACKDROP_IMAGE}
            alt="Scenic mountain valley highway winding beside a glacial river beneath snow-capped alpine peaks"
            referrerPolicy="no-referrer"
            onError={() => setBackdropError(true)}
            className="h-full w-full object-cover opacity-55 editorial-image-grade"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#141722] via-[#0A0A0F] to-[#17120E]" />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,10,15,0.8) 0%, rgba(10,10,15,0.52) 40%, rgba(10,10,15,0.9) 80%, #0A0A0F 100%)',
          }}
        />
      </div>

      <Navbar variant="home" onSelectCountry={onSelectCountry} />

      <main className="relative z-20 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-5 pb-14 pt-6 sm:px-8 sm:pt-10 lg:px-12 lg:pb-16">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
          <p className="mb-4 text-xs font-medium tracking-[0.22em] text-[#D4AF37]">
            Volume IV · Curated Cultural Monograph
          </p>
          <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-[#F5F2EB] text-balance sm:text-5xl lg:text-6xl">
            Explore the Soul of Four Nations
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#F5F2EB]/80 sm:text-base">
            An intimate passage across Zermatt’s alpine crests, Fuji’s sakura pagodas, India’s marble and tea hills, and Seoul’s palace ponds.
          </p>
        </div>

        <section aria-label="Featured Nations" className="w-full">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {COUNTRIES.map((country, idx) => (
              <CountryCard
                key={country.id}
                country={country}
                index={idx}
                onSelect={onSelectCountry}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="relative z-20 mx-auto flex w-full max-w-[1320px] flex-col items-center justify-between gap-2 border-t border-white/10 px-5 py-5 text-xs text-[#F5F2EB]/50 sm:flex-row sm:px-8 lg:px-12">
        <span>Wonder of Atlas — Editorial Travel Archive</span>
        <span>Switzerland · Japan · India · South Korea</span>
      </footer>
    </div>
  );
};
