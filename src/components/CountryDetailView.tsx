import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import { COUNTRIES, CountryData, CountryId, IconicPlace } from '../data/countries';
import { DishCard } from './DishCard';
import { InfoBadge } from './InfoBadge';
import { Navbar, SectionAnchor } from './Navbar';
import { PlaceCard } from './PlaceCard';
import { PlaceModal } from './PlaceModal';

interface CountryDetailViewProps {
  country: CountryData;
  onBackToAtlas: () => void;
  onSelectCountry: (id: CountryId) => void;
}

export const CountryDetailView: React.FC<CountryDetailViewProps> = ({
  country,
  onBackToAtlas,
  onSelectCountry,
}) => {
  const [activeSection, setActiveSection] = useState<SectionAnchor>('places');
  const [selectedPlace, setSelectedPlace] = useState<IconicPlace | null>(null);
  const [heroImgError, setHeroImgError] = useState(false);
  const [cultureImgError, setCultureImgError] = useState(false);

  useEffect(() => {
    setHeroImgError(false);
    setCultureImgError(false);
    setSelectedPlace(null);
    setActiveSection('places');
  }, [country.id]);

  useEffect(() => {
    const sections: SectionAnchor[] = ['places', 'food', 'culture', 'etiquette'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as SectionAnchor);
          }
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: 0.05,
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [country.id]);

  const handleNavigateSection = (section: SectionAnchor) => {
    setActiveSection(section);
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentIdx = COUNTRIES.findIndex((c) => c.id === country.id);
  const nextCountry = COUNTRIES[(currentIdx + 1) % COUNTRIES.length];

  const placesGridCols =
    country.places.length >= 3 ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1 md:grid-cols-2';

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-[#F5F2EB]">
      <Navbar
        variant="country"
        activeCountryId={country.id}
        activeSection={activeSection}
        onBackToAtlas={onBackToAtlas}
        onSelectCountry={onSelectCountry}
        onNavigateSection={handleNavigateSection}
      />

      {/* Full-width Hero Banner */}
      <section className="relative flex min-h-[540px] w-full flex-col justify-end overflow-hidden sm:min-h-[600px] lg:min-h-[650px]">
        <div className="absolute inset-0 bg-[#111118]">
          {!heroImgError ? (
            <img
              src={country.heroImage}
              alt={country.heroAlt}
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="h-full w-full object-cover editorial-image-grade"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#191924] to-[#0A0A0F]">
              <Compass className="h-12 w-12 text-[#D4AF37]/40" aria-hidden="true" />
            </div>
          )}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(10,10,15,0.34) 0%, rgba(10,10,15,0.52) 48%, rgba(10,10,15,0.92) 86%, #0A0A0F 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 pb-10 pt-20 sm:px-8 sm:pb-14 lg:px-12">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF37]">
              {country.nativeTitle} · {country.coordinates}
            </p>
            <h1 className="font-serif text-5xl font-medium leading-[1.04] tracking-tight text-[#F5F2EB] text-balance sm:text-6xl lg:text-7xl">
              {country.name}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#F5F2EB]/84 sm:text-lg">
              {country.heroSubtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mt-10">
            <InfoBadge variant="hero" label="Capital" value={country.badges.capital} />
            <InfoBadge variant="hero" label="Language" value={country.badges.language} />
            <InfoBadge variant="hero" label="Best Time to Visit" value={country.badges.bestTime} />
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1320px] space-y-20 px-5 py-14 sm:space-y-24 sm:px-8 sm:py-20 lg:px-12">
        {/* Section 1: Iconic Places */}
        <section id="places" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
            <div className="space-y-2">
              <span className="block text-xs font-medium tracking-[0.18em] text-[#D4AF37]">
                01. Iconic Places
              </span>
              <h2 className="font-serif text-3xl font-medium tracking-tight text-[#F5F2EB] sm:text-4xl">
                Landmarks & Sacred Horizons
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#F5F2EB]/68">
              {country.placesIntro}
            </p>
          </div>

          <div className={`grid gap-6 ${placesGridCols}`}>
            {country.places.map((place) => (
              <PlaceCard key={place.id} place={place} onInspect={setSelectedPlace} />
            ))}
          </div>
        </section>

        {/* Section 2: Culinary Heritage */}
        <section id="food" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
            <div className="space-y-2">
              <span className="block text-xs font-medium tracking-[0.18em] text-[#D4AF37]">
                02. Culinary Heritage
              </span>
              <h2 className="font-serif text-3xl font-medium tracking-tight text-[#F5F2EB] sm:text-4xl">
                Signature Table & Flavors
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#F5F2EB]/68">
              {country.foodIntro}
            </p>
          </div>

          <DishCard dish={country.dish} />
        </section>

        {/* Section 3: Culture & Traditions */}
        <section id="culture" className="scroll-mt-24 space-y-8">
          <div className="space-y-2 border-b border-white/10 pb-6">
            <span className="block text-xs font-medium tracking-[0.18em] text-[#D4AF37]">
              03. Culture & Traditions
            </span>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-[#F5F2EB] sm:text-4xl">
              {country.culture.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col lg:col-span-7">
              <div className="glass-surface relative flex-1 overflow-hidden rounded-xl bg-[#12121A] min-h-[340px] sm:min-h-[420px] lg:min-h-[480px]">
                {!cultureImgError ? (
                  <img
                    src={country.culture.image}
                    alt={country.culture.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setCultureImgError(true)}
                    className={`h-full w-full object-cover editorial-image-grade ${
                      country.culture.imageObjectPosition === 'top'
                        ? 'object-top'
                        : 'object-center'
                    }`}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#191924] to-[#0A0A0F]">
                    <Compass className="h-8 w-8 text-[#D4AF37]/60" aria-hidden="true" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F]/45 via-transparent to-transparent" />
              </div>
              <p className="mt-3 font-serif text-sm italic text-[#F5F2EB]/60">
                {country.culture.figureCaption}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-7 lg:col-span-5">
              <p className="text-base leading-[1.8] text-[#F5F2EB]/85 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:leading-none first-letter:text-[#D4AF37]">
                {country.culture.leadParagraph}
              </p>

              <div className="space-y-6 border-t border-white/10 pt-6">
                <div className="space-y-1.5">
                  <h3 className="font-serif text-xl font-medium text-[#F5F2EB]">
                    {country.culture.festivalsTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#F5F2EB]/72">
                    {country.culture.festivalsBody}
                  </p>
                </div>

                <div className="space-y-1.5 border-t border-white/10 pt-5">
                  <h3 className="font-serif text-xl font-medium text-[#F5F2EB]">
                    {country.culture.attireTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#F5F2EB]/72">
                    {country.culture.attireBody}
                  </p>
                </div>

                <div className="space-y-1.5 border-t border-white/10 pt-5">
                  <h3 className="font-serif text-xl font-medium text-[#F5F2EB]">
                    {country.culture.customsTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#F5F2EB]/72">
                    {country.culture.customsBody}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Travel Etiquette & Quick Facts */}
        <section id="etiquette" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
            <div className="space-y-2">
              <span className="block text-xs font-medium tracking-[0.18em] text-[#D4AF37]">
                04. Travel Etiquette & Quick Facts
              </span>
              <h2 className="font-serif text-3xl font-medium tracking-tight text-[#F5F2EB] sm:text-4xl">
                Practical Grace on the Ground
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#F5F2EB]/68">
              Essential local rhythms, currency notes, and gestures of respect for unhurried travelers.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <InfoBadge
              label={country.etiquette.currency.label}
              value={country.etiquette.currency.value}
              detail={country.etiquette.currency.detail}
            />
            <InfoBadge
              label={country.etiquette.greeting.label}
              value={country.etiquette.greeting.value}
              detail={country.etiquette.greeting.detail}
            />
            <InfoBadge
              label={country.etiquette.tip.label}
              value={country.etiquette.tip.value}
              detail={country.etiquette.tip.detail}
            />
          </div>
        </section>
      </main>

      {/* Editorial Chapter Footer */}
      <footer className="border-t border-white/10 bg-[#0A0A0F]">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <button
            type="button"
            onClick={onBackToAtlas}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#F5F2EB]/75 transition-colors duration-200 hover:text-[#D4AF37] cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm"
          >
            <ArrowLeft className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
            <span>Back to Wonder of Atlas</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectCountry(nextCountry.id)}
            className="glass-surface group inline-flex items-center gap-3 rounded-xl px-5 py-3 text-left transition-all duration-200 hover:border-[#D4AF37]/50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <div>
              <span className="block text-[11px] tracking-[0.14em] text-[#D4AF37]">
                Continue the Atlas
              </span>
              <span className="font-serif text-xl font-medium text-[#F5F2EB]">
                Next: {nextCountry.name}
              </span>
            </div>
            <ArrowRight
              className="h-4 w-4 text-[#D4AF37] transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </footer>

      <PlaceModal
        place={selectedPlace}
        countryName={country.name}
        onClose={() => setSelectedPlace(null)}
      />
    </div>
  );
};
