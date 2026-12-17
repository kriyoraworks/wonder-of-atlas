import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { COUNTRIES, CountryId } from '../data/countries';

export type SectionAnchor = 'places' | 'food' | 'culture' | 'etiquette';

interface HomeNavbarProps {
  variant: 'home';
  onSelectCountry: (id: CountryId) => void;
}

interface CountryNavbarProps {
  variant: 'country';
  activeCountryId: CountryId;
  activeSection: SectionAnchor;
  onBackToAtlas: () => void;
  onSelectCountry: (id: CountryId) => void;
  onNavigateSection: (section: SectionAnchor) => void;
}

export type NavbarProps = HomeNavbarProps | CountryNavbarProps;

const SECTION_TABS: { id: SectionAnchor; label: string }[] = [
  { id: 'places', label: 'Places' },
  { id: 'food', label: 'Food' },
  { id: 'culture', label: 'Culture' },
  { id: 'etiquette', label: 'Etiquette' },
];

export const Navbar: React.FC<NavbarProps> = (props) => {
  if (props.variant === 'home') {
    return (
      <header className="relative z-30 mx-auto flex w-full max-w-[1320px] items-center justify-between gap-8 px-5 py-5 sm:px-8 lg:px-12">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-serif text-base font-semibold tracking-[0.24em] text-[#F5F2EB] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm"
        >
          WONDER OF ATLAS
        </a>

        <nav
          aria-label="Primary destinations"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#F5F2EB]/75"
        >
          {COUNTRIES.map((country) => (
            <button
              key={country.id}
              type="button"
              onClick={() => props.onSelectCountry(country.id)}
              className="group relative py-1.5 text-sm text-[#F5F2EB]/80 transition-colors duration-200 hover:text-[#F5F2EB] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm"
            >
              <span>{country.name}</span>
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#D4AF37] transition-transform duration-200 group-hover:scale-x-100" />
            </button>
          ))}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => props.onSelectCountry('switzerland')}
            className="glass-surface rounded-lg px-4 py-2 text-xs font-medium tracking-[0.12em] text-[#F5F2EB] transition-all duration-200 hover:border-[#D4AF37]/60 hover:text-[#D4AF37] whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            Begin Journey
          </button>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0A0A0F]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1320px] flex-col lg:flex-row lg:items-center lg:justify-between gap-1 lg:gap-8 px-4 py-2 lg:px-10 lg:py-0 lg:h-16">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={props.onBackToAtlas}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#F5F2EB]/85 transition-colors duration-200 hover:text-[#D4AF37] whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm"
          >
            <ArrowLeft className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
            <span>Back to Atlas</span>
          </button>

          <div className="flex items-center gap-1 lg:hidden">
            <label htmlFor="mobile-country-select" className="sr-only">
              Switch destination
            </label>
            <select
              id="mobile-country-select"
              value={props.activeCountryId}
              onChange={(e) => props.onSelectCountry(e.target.value as CountryId)}
              className="glass-surface-subtle rounded-lg bg-[#12121A] px-3 py-1.5 text-xs font-medium text-[#F5F2EB] min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              {COUNTRIES.map((country) => (
                <option key={country.id} value={country.id} className="bg-[#0A0A0F] text-[#F5F2EB]">
                  {country.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <nav
          aria-label="Country sections"
          className="flex items-center justify-between sm:justify-center gap-4 sm:gap-7 border-t border-white/8 pt-1 lg:border-t-0 lg:pt-0"
        >
          {SECTION_TABS.map((tab) => {
            const isActive = props.activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => props.onNavigateSection(tab.id)}
                className={`relative py-2 text-xs sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm ${
                  isActive ? 'text-[#D4AF37]' : 'text-[#F5F2EB]/65 hover:text-[#F5F2EB]'
                }`}
              >
                {tab.label}
                <span
                  className={`absolute inset-x-0 bottom-0 h-px bg-[#D4AF37] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div
          role="navigation"
          aria-label="Quick switch nation"
          className="hidden lg:flex items-center gap-1 rounded-lg bg-white/[0.04] p-1 border border-white/10 shrink-0"
        >
          {COUNTRIES.map((country) => {
            const isCurrent = country.id === props.activeCountryId;
            return (
              <button
                key={country.id}
                type="button"
                onClick={() => props.onSelectCountry(country.id)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  isCurrent
                    ? 'bg-[#D4AF37] text-[#0A0A0F]'
                    : 'text-[#F5F2EB]/70 hover:text-[#F5F2EB] hover:bg-white/[0.06]'
                }`}
              >
                {country.name}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
