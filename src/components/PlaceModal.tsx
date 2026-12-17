import React, { useEffect, useState } from 'react';
import { Compass, X } from 'lucide-react';
import { IconicPlace } from '../data/countries';

interface PlaceModalProps {
  place: IconicPlace | null;
  countryName: string;
  onClose: () => void;
}

export const PlaceModal: React.FC<PlaceModalProps> = ({
  place,
  countryName,
  onClose,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [place]);

  useEffect(() => {
    if (!place) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [place, onClose]);

  if (!place) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="place-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0F]/85 p-4 sm:p-6 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="glass-surface relative w-full max-w-2xl overflow-hidden rounded-2xl bg-[#111118]/95 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close field note"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0A0A0F]/75 text-[#F5F2EB] transition-colors duration-200 hover:border-[#D4AF37]/60 hover:text-[#D4AF37] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#12121A]">
          {!imgError ? (
            <img
              src={place.image}
              alt={place.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover editorial-image-grade"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#191924] to-[#0A0A0F]">
              <Compass className="h-8 w-8 text-[#D4AF37]/60" aria-hidden="true" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#111118]/75 via-transparent to-transparent" />
        </div>

        <div className="space-y-5 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tracking-[0.12em] text-[#D4AF37]">
            <span>{countryName}</span>
            <span aria-hidden="true" className="text-[#F5F2EB]/30">
              ·
            </span>
            <span>{place.region}</span>
            <span aria-hidden="true" className="text-[#F5F2EB]/30">
              ·
            </span>
            <span className="tabular-nums">{place.bestHour}</span>
          </div>

          <h3
            id="place-modal-title"
            className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#F5F2EB]"
          >
            {place.name}
          </h3>

          <p className="text-base leading-relaxed text-[#F5F2EB]/85">
            {place.extendedNote}
          </p>

          <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#F5F2EB]/60">
            <span className="tabular-nums">{place.elevationOrEra}</span>
            <button
              type="button"
              onClick={onClose}
              className="text-xs font-medium tracking-[0.1em] text-[#D4AF37] hover:underline cursor-pointer min-h-[40px] px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm"
            >
              Close Note
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
